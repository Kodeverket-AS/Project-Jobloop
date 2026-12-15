/**
 * Creates a stable anchor id from a person's name, used to link to their card on /kontakt
 * @example contactAnchor('Frode  Moldestad Bøe') // 'frode-moldestad-boe'
 */
export function contactAnchor(name?: string | null): string {
  return (name ?? '')
    .toLowerCase()
    .replace(/æ/g, 'ae')
    .replace(/ø/g, 'o')
    .replace(/å/g, 'a')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
