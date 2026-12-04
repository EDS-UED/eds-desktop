import { computed, inject, provide, ref, type InjectionKey, type Ref } from 'vue';

const atomsGallerySearchKey: InjectionKey<Ref<string>> = Symbol('atomsGallerySearch');

export function provideAtomsGallerySearch() {
  const query = ref('');
  provide(atomsGallerySearchKey, query);
  return query;
}

export function useAtomsGallerySearch() {
  return inject(atomsGallerySearchKey, ref(''));
}

export const ATOMS_GALLERY_SEARCH_SLUGS = ['icons', 'crypto'] as const;

export type AtomsGallerySearchSlug = (typeof ATOMS_GALLERY_SEARCH_SLUGS)[number];

export function isAtomsGallerySearchSlug(slug: string): slug is AtomsGallerySearchSlug {
  return ATOMS_GALLERY_SEARCH_SLUGS.includes(slug as AtomsGallerySearchSlug);
}

export function atomsGallerySearchPlaceholder(slug: AtomsGallerySearchSlug): string {
  return slug === 'crypto' ? '例如 eds-eth-ethereum' : '例如 eds-add 或 锁';
}

export type CryptoGalleryAssetKind = 'Network' | 'Crypto';

const cryptoGalleryKindKey: InjectionKey<Ref<CryptoGalleryAssetKind>> = Symbol(
  'cryptoGalleryKind',
);

/** EgCrypto 画廊页头分段：0 → Network，1 → Crypto。 */
export function provideCryptoGalleryKind() {
  const kind = ref<CryptoGalleryAssetKind>('Crypto');
  provide(cryptoGalleryKindKey, kind);
  return kind;
}

export function useCryptoGalleryKind() {
  return inject(cryptoGalleryKindKey, ref<CryptoGalleryAssetKind>('Crypto'));
}

export function cryptoGalleryKindFromIndex(index: number): CryptoGalleryAssetKind {
  return index === 0 ? 'Network' : 'Crypto';
}

export function cryptoGalleryKindToIndex(kind: CryptoGalleryAssetKind): number {
  return kind === 'Network' ? 0 : 1;
}
