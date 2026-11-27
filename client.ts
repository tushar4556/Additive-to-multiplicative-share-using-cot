import * as net from "net";
import EC from "elliptic";
import * as KE from "./message.js";
import * as crypto from "crypto";

import PAY from "./payload.js";



type Phase = "awaitA" | "awaitPayload";
let phase: Phase = "awaitA";

const ec = new EC.ec("secp256k1");
const client = new net.Socket();

let recv = Buffer.alloc(0);


const y = ec.genKeyPair();
const y_scalar = y.getPrivate();
const y_bytes = y_scalar.toArrayLike(Buffer, "be", 32); 

const y_bits = [...y_bytes]
  .map(byte => byte.toString(2).padStart(8, "0"))
  .join("")
  .split("")
  .map(bit => Number(bit));

let A_bytes: Buffer | null = null;
let Kc: Buffer | null = null;  
type Ychoice = number | undefined;
let c:Ychoice = 0;   

const P = BigInt("0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEFFFFFC2F");
const N = BigInt("0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEBAAEDCE6AF48A03BBFD25E8CD0364141");

client.connect(8080, "127.0.0.1", () => console.log("Connected to server."));

let NumberOfOTs = 255; 

const mc_list: bigint[] = [];   
let i = 0;                      
client.on("data", chunk => {
  recv = Buffer.concat([recv, chunk]);

  while (recv.length >= 4) {
    const len = recv.readUInt32BE(0);
    if (recv.length < 4 + len) break;
    const packet = recv.subarray(4, 4 + len);
    recv = recv.subarray(4 + len);
    if (phase === "awaitA") {
      handleKeyExchange(packet);
      phase = "awaitPayload";
      continue;
    }
    else {
      const mci = handleServerPayload(packet);
      mc_list.push(mci);


      NumberOfOTs-=1; 
      if (NumberOfOTs == -1) {
        calculateShareV();
        return;
      }     
      phase = "awaitA";
    }
  }
});

function sendPublicKey(bytes: Buffer) {
  const message = KE.KeyExchange.create({
    publicKey: bytes,
    publicKeyLen: bytes.length,
  });

  const encoded = KE.KeyExchange.encode(message).finish();
  const header = Buffer.alloc(4);
  header.writeUInt32BE(encoded.length, 0);

  client.write(Buffer.concat([header, encoded]));

}

function handleKeyExchange(packet: Buffer) {
  const msg = KE.KeyExchange.decode(packet);

  const Araw = Buffer.from(msg.publicKey).subarray(0, msg.publicKeyLen);
  A_bytes = Araw;


  const A = ec.keyFromPublic(Araw, "array").getPublic();

  const B0 = y.getPublic();
  const B1 = B0.add(A);

  c  = y_bits[NumberOfOTs] ; 
  // console.log("choice c =", c);

  const B = c === 0 ? B0 : B1;
  const B_bytes = Buffer.from(B.encode("array", false)); 

  sendPublicKey(B_bytes);

  const kcPoint = A.mul(y.getPrivate());
  Kc = kcPoint.getX().toBuffer("be", 32);
  // console.log("Kc:", Kc.toString("hex"));
}

function handleServerPayload(packet: Buffer) : bigint {
  if (!Kc) throw new Error("Kc not derived yet");
  const payload = PAY.ServerPayload.decode(packet);

  const e0 = payload.e0!;
  const e1 = payload.e1!;

  if (!e0 || !e0.iv || !e0.tag || !e0.ct) {
    throw new Error("Invalid e0 received from server");
  }
  if (!e1 || !e1.iv || !e1.tag || !e1.ct) {
    throw new Error("Invalid e1 received from server");
  }
  const chosen = (c === 0 ? payload.e0 : payload.e1);

if (!chosen || !chosen.iv || !chosen.tag || !chosen.ct) {
  throw new Error("Invalid chosen blob from server");
}
const iv  = Buffer.from(chosen.iv as Uint8Array);
const tag = Buffer.from(chosen.tag as Uint8Array);
const ct  = Buffer.from(chosen.ct as Uint8Array);

const decrypted = aesGcmDecrypt(Kc, iv, tag, ct);
const scalar = decrypted.subarray(-32);
return BigInt("0x" + scalar.toString("hex"));

}

function aesGcmDecrypt(key: Buffer, iv: Buffer, tag: Buffer, ct: Buffer): Buffer {
  const dec = crypto.createDecipheriv("aes-256-gcm", key, iv);
  dec.setAuthTag(tag);
  return Buffer.concat([dec.update(ct), dec.final()]);
}

function calculateShareV() {
  let V = 0n;
  for (let j = 0; j < mc_list.length; j++) {
    const mij = mc_list[j] ?? 0n;
    V = (V + (1n << BigInt(j)) * mij) % P;
  }

  console.log("Client additive share V = " + V.toString(16));
  console.log("Client multiplicative share y = " + y_scalar.toString(16));


  client.end();
}


client.on("close", () => {
  console.log("Connection closed.");
});


client.on("error", err => console.error("ERROR:", err));
