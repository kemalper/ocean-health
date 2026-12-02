// Six-character case reference. Same alphabet as DbsForm and RecordsForm (0/O and 1/I removed),
// so every ref matches the Firestore rule pattern ^[A-Z2-9]{6}$.
export const REF_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'

export function makeCaseRef(): string {
  const arr = new Uint32Array(6)
  crypto.getRandomValues(arr)
  return Array.from(arr, n => REF_ALPHABET[n % REF_ALPHABET.length]).join('')
}
