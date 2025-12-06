const alphabet =
  "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
const base = alphabet.length;

export function toBase62(num: number): string {
  let encoded = "";
  while (num > 0) {
    encoded = alphabet[num % base] + encoded;
    num = Math.floor(num / base);
  }
  return encoded;
}

export function fromBase62(str: string): number {
  let decoded = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str[i];
    const index = alphabet.indexOf(char);
    if (index === -1) {
      throw new Error(`Invalid character in base62 string: ${char}`);
    }
    decoded = decoded * base + index;
  }
  return decoded;
}
