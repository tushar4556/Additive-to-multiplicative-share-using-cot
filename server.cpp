#include "message.pb.h"
#include "pb_encode.h"
#include "pb_decode.h"
#include "pb_common.h"
#include <boost/asio.hpp>
#include <openssl/ec.h>
#include <openssl/bn.h>
#include <openssl/obj_mac.h>
#include <openssl/sha.h>
#include <openssl/evp.h>
#include <openssl/rand.h>
#include <vector>
#include <cstring>
#include <iostream>
#include "payload.pb.h"

using namespace std;
using boost::asio::ip::tcp;

struct Blob { 
    vector<uint8_t> iv, tag, ct;
 };

static Blob aes_gcm_encrypt(const vector<uint8_t>& key, const vector<uint8_t>& plaintext) {
    Blob out;
    out.iv.resize(12);
    out.tag.resize(16);
    RAND_bytes(out.iv.data(), out.iv.size());

    EVP_CIPHER_CTX* ctx = EVP_CIPHER_CTX_new();
    EVP_EncryptInit_ex(ctx, EVP_aes_256_gcm(), nullptr, key.data(), out.iv.data());

    out.ct.resize(plaintext.size());
    int len;
    EVP_EncryptUpdate(ctx, out.ct.data(), &len, plaintext.data(), plaintext.size());

    EVP_EncryptFinal_ex(ctx, nullptr, &len);
    EVP_CIPHER_CTX_ctrl(ctx, EVP_CTRL_GCM_GET_TAG, out.tag.size(), out.tag.data());

    EVP_CIPHER_CTX_free(ctx);
    return out;
}

struct Keys {
    vector<uint8_t> k0;
    vector<uint8_t> k1;
};

static Keys derive_k0_k1(EC_GROUP* group, const EC_POINT* B, const EC_POINT* A, const BIGNUM* x, BN_CTX* ctx) {
    
    EC_POINT* K0_point = EC_POINT_new(group);
    EC_POINT_mul(group, K0_point, NULL, B, x, ctx);

    BIGNUM* k0_x = BN_new();
    EC_POINT_get_affine_coordinates(group, K0_point, k0_x, NULL, ctx);

    vector<uint8_t> K0(32);
    BN_bn2binpad(k0_x, K0.data(), 32);

    
    EC_POINT* K1_POINT = EC_POINT_new(group);
    EC_POINT* neg_A = EC_POINT_dup(A, group);
    EC_POINT_invert(group, neg_A, ctx);
    EC_POINT_add(group, K1_POINT, B, neg_A, ctx);
    EC_POINT_mul(group, K1_POINT, NULL,K1_POINT , x, ctx);
    
    BIGNUM* k1_x = BN_new();
    EC_POINT_get_affine_coordinates(group, K1_POINT, k1_x, NULL, ctx);

    vector<uint8_t> K1(32);
    BN_bn2binpad(k1_x, K1.data(), 32);

    return {K0, K1};
}

static void fill_blob(EncryptedBlob &dst, const Blob &src) {
    if (src.iv.size()  > sizeof(dst.iv.bytes) ||
        src.tag.size() > sizeof(dst.tag.bytes) ||
        src.ct.size()  > sizeof(dst.ct.bytes)) {
        throw runtime_error("Ciphertext too large for nanopb buffer");
    }
    dst.iv.size  = src.iv.size();
    dst.tag.size = src.tag.size();
    dst.ct.size  = src.ct.size();
    memcpy(dst.iv.bytes,  src.iv.data(),  src.iv.size());
    memcpy(dst.tag.bytes, src.tag.data(), src.tag.size());
    memcpy(dst.ct.bytes,  src.ct.data(),  src.ct.size());
}


void send_payload(tcp::socket &socket, const ServerPayload &payload) {
    uint8_t buffer[256];
    pb_ostream_t os = pb_ostream_from_buffer(buffer, sizeof(buffer));

    if (!pb_encode(&os, ServerPayload_fields, &payload))
        throw runtime_error("pb_encode(ServerPayload) failed");

    uint32_t L = htonl(os.bytes_written);
    boost::asio::write(socket, boost::asio::buffer(&L, 4));
    boost::asio::write(socket, boost::asio::buffer(buffer, os.bytes_written));

}
void compute_and_send_messages(
        tcp::socket &socket,
        EC_GROUP* group,
        const EC_POINT* A_point,
        const EC_POINT* B_point,
        const BIGNUM* x_private,
        BN_CTX* ctx,
        const vector<uint8_t>& m0,
        const vector<uint8_t>& m1)
    
{
    auto [K0, K1] = derive_k0_k1(group, B_point, A_point, x_private, ctx);

    // Encrypt both messages
    Blob e0 = aes_gcm_encrypt(K0, m0);
    Blob e1 = aes_gcm_encrypt(K1, m1);

    
    ServerPayload payload = ServerPayload_init_zero;

    payload.has_e0 = true;
    payload.has_e1 = true;

    fill_blob(payload.e0, e0);
    fill_blob(payload.e1, e1);

    send_payload(socket, payload);

}

static vector<uint8_t> bn_to_be32(const BIGNUM* bn) {
    vector<uint8_t> out(32, 0); // always 32 bytes
    BN_bn2binpad(bn, out.data(), 32);
    return out;
}

void send_key(tcp::socket &socket, const vector<uint8_t>& pubKey) {
    KeyExchange msg = KeyExchange_init_zero;

    // Copy key into fixed array
    memcpy(msg.public_key, pubKey.data(), pubKey.size());

   
    msg.public_key_len = pubKey.size();  

    uint8_t buffer[128];
    pb_ostream_t stream = pb_ostream_from_buffer(buffer, sizeof(buffer));

    if (!pb_encode(&stream, KeyExchange_fields, &msg)) {
        throw runtime_error("Encode failed");
    }

    uint32_t len = htonl(stream.bytes_written);
    boost::asio::write(socket, boost::asio::buffer(&len, 4));
    boost::asio::write(socket, boost::asio::buffer(buffer, stream.bytes_written));
}
void receive_key(tcp::socket &socket, EC_POINT* B) {
    uint32_t len_network;
    boost::asio::read(socket, boost::asio::buffer(&len_network, 4));
    uint32_t len = ntohl(len_network);

    vector<uint8_t> buffer(len);
    boost::asio::read(socket, boost::asio::buffer(buffer));

    KeyExchange msg = KeyExchange_init_zero;
    pb_istream_t stream = pb_istream_from_buffer(buffer.data(), buffer.size());

    if (!pb_decode(&stream, KeyExchange_fields, &msg)) {
        throw runtime_error("Failed to decode KeyExchange B");
    }

    vector<uint8_t> B_bytes(msg.public_key_len);
    memcpy(B_bytes.data(), msg.public_key, msg.public_key_len);

    // Convert B into EC_POINT
    EC_GROUP* group = EC_GROUP_new_by_curve_name(NID_secp256k1);
    BN_CTX* ctx = BN_CTX_new();
    EC_POINT_oct2point(group, B, B_bytes.data(), B_bytes.size(), ctx);


}

int main() {
    using boost::asio::ip::tcp;
    boost::asio::io_context io;

    tcp::acceptor acceptor(io, tcp::endpoint(tcp::v4(), 8080));
    cout << "Server listening on port 8080..." << endl;

    tcp::socket socket(io);
    acceptor.accept(socket);

    char data[128];

EC_GROUP* group = EC_GROUP_new_by_curve_name(NID_secp256k1);
BN_CTX* ctx = BN_CTX_new();

BIGNUM* x = BN_new();
BN_rand_range(x, EC_GROUP_get0_order(group)); 
EC_POINT* A = EC_POINT_new(group);
EC_POINT_mul(group, A, x, NULL, NULL, ctx);

size_t pub_key_len = EC_POINT_point2oct(
    group,
    A,
    POINT_CONVERSION_UNCOMPRESSED,   
    NULL,
    0,
    ctx
);
vector<unsigned char> buffer(pub_key_len);
EC_POINT_point2oct(
    group,
    A,
    POINT_CONVERSION_UNCOMPRESSED,
    buffer.data(),
    buffer.size(),
    ctx
);

BIGNUM *p = BN_new();
// secp256k1 prime p = 2^256 - 2^32 - 977
BN_hex2bn(&p, "FFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEFFFFFC2F");

vector<uint8_t> m0; 
vector<uint8_t> m1;

BIGNUM *Ui = BN_new();
BIGNUM *U = BN_new();
BN_zero(U);
BIGNUM *tmp = BN_new();
BIGNUM *temp = BN_new();
BIGNUM* pow2 = BN_new(); BN_one(pow2);

for(int i = 0; i < 256; i++) {
    send_key(socket, buffer);       
    EC_POINT* B = EC_POINT_new(group);
    receive_key(socket, B); 
    
    BN_rand_range(Ui, p);

    vector<uint8_t> m0 = bn_to_be32(Ui);
    BN_mod_add(tmp, Ui, x, p, ctx);
    vector<uint8_t> m1 = bn_to_be32(tmp);

    compute_and_send_messages(socket, group, A, B, x, ctx, m0, m1);

    BN_mod_mul(temp, pow2, Ui, p, ctx);
    BN_mod_sub(U, U, temp, p, ctx);

    BN_mod_add(pow2, pow2, pow2, p, ctx);
    
    EC_POINT_free(B);
}

cout<< "Additive share U: "<< BN_bn2hex(U)<< endl;
cout<<"x: "<< BN_bn2hex(x)<< endl;

BN_free(p);
}
