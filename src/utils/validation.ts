export function validateTitle(value: string): string | null {
  const title = value.trim();
  if (!title) return 'Oyun adını gir.';
  if (title.length > 80) return 'Oyun adı en fazla 80 karakter olabilir.';
  return null;
}
