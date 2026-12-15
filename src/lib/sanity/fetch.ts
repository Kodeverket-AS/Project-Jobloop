import { Contacts, type Tiltak } from '@/types/sanity/sanity.types';
import { type GetTiltakById, type GetTiltakByLocale } from '@/types/sanity/client.types';
import {
  sanityGenerateContactsQuery,
  sanityGenerateTiltakLocalizedQuery,
  sanityGenerateTiltakQuery,
} from './queries';
import { sanityFetch } from './client';
import { DIGITALE_TALENTER_AKTIV } from '@/config/tilbud';

/**
 * This function is responsible for getting all translations for a single tiltak and
 * is most often used to generate a list of available localizations for pages
 * @example
 * // Build a language selector for a tiltak page:
 * const allLocales = await getTiltakById({ index: 1 });
 * const available = allLocales.map(doc => doc.language); // ['nb','sv',...]
 */
export async function getTiltakById({ index }: GetTiltakById): Promise<Tiltak[]> {
  const baseType = 'tiltak' satisfies Tiltak['_type'];
  const query = sanityGenerateTiltakQuery(index);
  const tags = ['sanity', baseType, `${baseType}:${index}`];

  return await sanityFetch<Tiltak[]>({
    query,
    tags,
  });
}

/**
 * Retrieves a single translated version of a tiltak by its index and locale
 * @example
 * // SSR page load:
 * const doc = await getTiltakByIdLocalized({ index: 1, locale: "nb" });
 * if (doc === null) notFound();
 */
export async function getTiltakByIdLocalized({
  index,
  locale,
}: GetTiltakByLocale): Promise<Tiltak | null> {
  const baseType = 'tiltak' satisfies Tiltak['_type'];
  const query = sanityGenerateTiltakLocalizedQuery(index, locale);
  const tags = ['sanity', baseType, `${baseType}:${index}:${locale}`];

  return await sanityFetch<Tiltak>({
    query,
    tags,
  });
}

/**
 * Retrieves a all contacts from sanity and sorts them depending on roles and priority
 * @example
 * // SSR page load:
 * const contacts = await getContacts();
 * if (!contacts.length) notFound();
 */
export async function getContacts(): Promise<Contacts[]> {
  const baseType = 'contacts' satisfies Contacts['_type'];
  const query = sanityGenerateContactsQuery();
  const tags = ['sanity', baseType];

  const contacts = await sanityFetch<Contacts[]>({
    query,
    tags,
  });

  if (DIGITALE_TALENTER_AKTIV) return contacts;

  // Skjul avdelingen på kontaktkort og i filteret mens tilbudet er inaktivt
  return contacts.map((contact) => ({
    ...contact,
    company: contact.company?.filter((c) => c?.trim().toLowerCase() !== 'digitale talenter'),
  }));
}
