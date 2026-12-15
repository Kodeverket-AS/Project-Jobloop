import { type Tiltak } from '@/types/sanity/sanity.types';
import Image from 'next/image';
import { PortableText } from '@portabletext/react';
import { urlFor } from '@/lib/Sanity';
import { getLocale, getTranslations } from 'next-intl/server';
import { getPathname } from '@/i18n/navigation';
import { type AvailableLocales } from '@/i18n/routing';
import { getContacts } from '@/lib/sanity/fetch';
import { contactAnchor } from '@/util/contactAnchor';

export default async function LeaderSection({ leaders }: { leaders: Tiltak['courseLeaders'] }) {
  if (!leaders || leaders.length === 0) {
    return null;
  }

  const t = await getTranslations('base.components.courseLeaders');
  const locale = (await getLocale()) as AvailableLocales;
  const contactPath = getPathname({ href: '/kontakt', locale });
  const contactAnchors = (await getContacts())
    .map(({ fname, lname }) => contactAnchor(`${fname ?? ''} ${lname ?? ''}`))
    .filter(Boolean);

  // Only link leaders that actually have a card on the contact page. Falls back to matching on
  // first + last name, since middle names and initials can differ between the two in Sanity.
  const getContactHref = (name?: string) => {
    const anchor = contactAnchor(name);
    if (!anchor) return undefined;

    const firstAndLast = (value: string) => value.replace(/-.*-/, '-');
    const similar = contactAnchors.filter((c) => firstAndLast(c) === firstAndLast(anchor));
    const match = contactAnchors.includes(anchor)
      ? anchor
      : similar.length === 1
        ? similar[0]
        : undefined;

    return match && `${contactPath}#${match}`;
  };

  return (
    <div className='w-full max-w-[1536px] mx-auto px-4 space-y-8'>
      <div className='text-center mb-12'>
        <h2 className='text-kv-black text-2xl md:text-3xl font-bold mb-4'>{t('title')}</h2>
        <div className='w-24 h-1 bg-jobloop-primary-green mx-auto'></div>
      </div>
      {leaders.map((courseLeader, index) => (
        <div
          key={index}
          className='rounded-xl p-5 md:p-6 shadow-lg border-2 border-jobloop-primary-green'
        >
          <div className='flex flex-col md:flex-row items-center gap-5 md:gap-6'>
            <div className='w-full md:w-1/3 flex justify-center flex-shrink-0'>
              <div className='relative overflow-hidden rounded-lg shadow-md group bg-linear-to-br from-jobloop-primary-green/20 to-jobloop-primary-orange/20'>
                {courseLeader.image ? (
                  <Image
                    src={
                      typeof courseLeader.image === 'string'
                        ? courseLeader.image
                        : urlFor(courseLeader.image).width(300).url()
                    }
                    width={300}
                    height={300}
                    alt={courseLeader.image?.alt || `Bilde av ${courseLeader.name}`}
                    className='object-cover object-top w-32 h-32 sm:w-40 sm:h-40 lg:w-44 lg:h-44 group-hover:scale-105 transition-transform duration-300'
                  />
                ) : (
                  <div className='w-32 h-32 sm:w-40 sm:h-40 lg:w-44 lg:h-44 flex items-center justify-center'>
                    <div className='text-center'>
                      <div className='w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-2 bg-jobloop-primary-green/30 rounded-full flex items-center justify-center'>
                        <span className='text-xl sm:text-2xl font-bold text-jobloop-primary-green'>
                          {courseLeader.name
                            ? courseLeader.name
                                .split(' ')
                                .map((n) => n[0])
                                .join('')
                            : ''}
                        </span>
                      </div>
                      <p className='text-xs sm:text-sm text-gray-600 font-medium'>{courseLeader.name}</p>
                    </div>
                  </div>
                )}
                <div className='absolute inset-0 bg-linear-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300' />
                {getContactHref(courseLeader.name) && (
                  <a
                    href={getContactHref(courseLeader.name)}
                    aria-hidden
                    tabIndex={-1}
                    className='absolute inset-0'
                  />
                )}
              </div>
            </div>
            <div className='w-full md:w-2/3 space-y-2 md:space-y-3 min-w-0'>
              <div>
                <h3 className='text-kv-black text-lg md:text-xl font-bold border-b-2 border-jobloop-primary-green w-fit pb-1.5'>
                  {courseLeader.position}
                </h3>
              </div>
              <p className='text-base font-semibold text-jobloop-primary-green'>
                {getContactHref(courseLeader.name) ? (
                  <a href={getContactHref(courseLeader.name)} className='hover:underline'>
                    {courseLeader.name}
                  </a>
                ) : (
                  courseLeader.name
                )}
              </p>
              {courseLeader.description && (
                <div className='prose prose-sm sm:prose max-w-none text-gray-700 leading-relaxed'>
                  <PortableText value={courseLeader.description} />
                </div>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
