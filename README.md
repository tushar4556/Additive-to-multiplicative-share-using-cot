# IMPLEMENTATION


libraries I have used on server side

Boost.Asio   TCP networking (send/receive messages)
OpenSSL (EC, BN, AES-GCM)  Elliptic curve operations, big numbers, symmetric encryption
Nanopb  Lightweight Protobuf encoding for message serialization


libraries on the client side

-Node.js net module	 TCP connection to server
-elliptic (EC)	 ECC operations using secp256k1
-protobufjs	Decoding  structured protobuf messages
-crypto (AES-GCM)	 Decrypting chosen message securely


## 🔐 Protocol Overview

### 1. Key Exchange
- Server picks random `x` and sends public key `A = x·G`
- Client picks random `y`, computes:
  - `B0 = y·G`
  - `B1 = B0 + A`
- Client sends either `B0` or `B1` depending on its choice bit `c`

### 2. Shared Secret Keys
- Server derives two AES keys `K0` and `K1`
- Client derives the correct key `Kc` corresponding to its choice

### 3. Message Encryption
For each OT round:

| Server Sends | Meaning |
|-------------|---------|
| `m0 = Ui` | A random value |
| `m1 = Ui + x  (mod n)` | Random shifted by server secret |

Client decrypts one of them based on its selection bit `c`.

### 4. Additive Share Formation
After 256 rounds:

\[
U = -\sum (2^i·U_i) \mod n
\]
\[
V = \sum (2^i·m_{c_i}) \mod n
\]

Finally:

\[
(U + V) \mod n = (x \cdot y) \mod n
\]

---

## Important Structures

### `EC_POINT`
Represents a point on the elliptic curve. Used for:
- Public keys (`A`, `B0`, `B1`)
- Shared secret computations (`k·P`)

### `BIGNUM`

Represents large integers (256-bit scalars). Used for:

- Private keys x, y
- Ui values
- Modular arithmetic

## Function summary

## `send_key(tcp::socket &socket, const std::vector<uint8_t>& pubKey)`
**Purpose:**  
Sends a public key (EC point in byte form) from the server to the client.

**How it works:**  
1. First sends the length of the key as a 4-byte integer.  
2. Then sends the actual serialized EC public key bytes.  
3. The client uses this to compute the shared OT keys.


## `receive_key(tcp::socket &socket, EC_POINT* B)`
**Purpose:**  
Receives a public key sent by the client.

**How it works:**  
1. Reads the key length and then the key bytes.
2. Converts the bytes into an `EC_POINT`.



## `aes_gcm_encrypt(const vector<uint8_t>& key, const vector<uint8_t>& plaintext)`
**Purpose:**  
Encrypts a plaintext message using **AES-256-GCM**, which provides confidentiality and integrity.

**How it works:**  
1. Generates a random 12-byte IV.
2. Initializes AES-GCM with the shared key.
3. Encrypts the plaintext into ciphertext.
4. Produces a 16-byte authentication tag.


**Output:**  
A `Blob { iv, tag, ct }` containing everything needed for secure decryption.

## `send_payload(tcp::socket &socket, const ServerPayload &payload)`
**Purpose:**  
Sends the encrypted OT message (containing `e0` and `e1`) to the client.

**How it works:**  
1. Encodes the `ServerPayload` using nanopb (protobuf).
2. Prefixes the encoded data with a 4-byte length.
3. Sends length + message through the socket.

This helps the client read message boundaries correctly during streaming.


# BUILD

```
rm -rf build
mkdir build && cd build

cmake ..
make
```

- To start the server

```
./server
```

- To start the client

```
ts-node client.ts
```

- To verify the shares

```
./verify
```

(After hard coding the values of x,y,U,V in `verify_shares.cpp`)
