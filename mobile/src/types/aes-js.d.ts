declare module 'aes-js' {
  type Cipher = {
    encrypt(bytes: Uint8Array): Uint8Array;
    decrypt(bytes: Uint8Array): Uint8Array;
  };
  type Encoding = {
    fromBytes(bytes: Uint8Array): string;
    toBytes(text: string): Uint8Array;
  };
  const aesjs: {
    Counter: new (initialValue: number) => object;
    ModeOfOperation: { ctr: new (key: Uint8Array, counter: object) => Cipher };
    utils: { hex: Encoding; utf8: Encoding };
  };
  export default aesjs;
}
