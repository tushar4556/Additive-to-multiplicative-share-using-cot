#include <openssl/bn.h>
#include <iostream>
#include <string>

using namespace std;

int main() {
    BN_CTX* ctx = BN_CTX_new();

    BIGNUM* p = BN_new();
    BN_hex2bn(&p, "FFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEFFFFFC2F");

    const char* x_hex = "F3933F6CEE64F6D64DE6475751A2D9D01D59AE65A95C25D6BD30003637A1C13E"; 
    const char* y_hex = "33ba19a3345897181028205e13af41fafa9ed0c1ccf240841ab10e4e5159dd84"; 
    const char* U_hex = "C32FEAE9D57389FDEC097567F1832F4C4818D53B1A86EB9EE735F9F034B2A58C"; 
    const char* V_hex = "f5552c88e8d9c3754923937db78ae61c8191970534156773d0afa124044ac60f"; 

    BIGNUM* x = BN_new();
    BIGNUM* y = BN_new();
    BIGNUM* U = BN_new();
    BIGNUM* V = BN_new();

    BN_hex2bn(&x, x_hex);
    BN_hex2bn(&y, y_hex);
    BN_hex2bn(&U, U_hex);
    BN_hex2bn(&V, V_hex);

    BIGNUM* xy = BN_new();
    BN_mod_mul(xy, x, y, p, ctx);

    BIGNUM* UplusV = BN_new();
    BN_mod_add(UplusV, U, V, p, ctx);

    char* xy_str = BN_bn2hex(xy);
    char* UplusV_str = BN_bn2hex(UplusV);

    cout << "x * y mod p =\n" << xy_str << "\n\n";
    cout << "U + V mod p =\n" << UplusV_str << "\n\n";

    if (BN_cmp(xy, UplusV) == 0) {
        cout << "Verification successful!" << endl;
    } else {
        cout << "Verification FAILED: shares do not match." << endl;
    }

    OPENSSL_free(xy_str);
    OPENSSL_free(UplusV_str);

    BN_free(x);
    BN_free(y);
    BN_free(U);
    BN_free(V);
    BN_free(xy);
    BN_free(UplusV);
    BN_free(p);
    BN_CTX_free(ctx);

    return 0;
}
