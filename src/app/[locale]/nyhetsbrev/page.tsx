import Image from 'next/image';
import { SocialMediaCard } from '@/components/ui/cards/socialMediaCard';

// Icons
import { FaLinkedin } from 'react-icons/fa';
import { FaFacebook } from 'react-icons/fa';
import Instagram from '@public/Instagram.svg';
import { getTranslations } from 'next-intl/server';

// TODO: Consider either adding a newsletter, or renaming this page.
export default async function Nyhetsbrev() {
  const t = await getTranslations('dictionary');
  return (
    <main
      id='main'
      className='
        w-full max-w-[1536px] flex flex-col items-center justify-center p-0
        pb-24 pt-20 lg:pt-0 px-4
      '
    >
      <h1 className='pb-12 text-jobloop-primary-grey'>{t('socialMedia')}</h1>
      <section className='
        w-full flex flex-col lg:flex-row gap-10 p-16 justify-center
      '>
        <SocialMediaCard
          text='Facebook'
          link='https://www.facebook.com/JobLoop.Norge/'
          icon={
            <FaFacebook
              className='w-16 h-16 order-first fill-[#1877F2]'
              aria-hidden='true'
            />
          }
        />
        <SocialMediaCard
          text='LinkedIn'
          link='https://www.linkedin.com/company/jobloop/'
          icon={
            <FaLinkedin
              className='w-16 h-16 order-first fill-[#1877F2]'
              aria-hidden='true'
            />
          }
        />
        <SocialMediaCard
          text='Instagram'
          link='https://www.instagram.com/jobloop.norge/'
          icon={
            <Image
              src={Instagram}
              className='min-w-16 min-h-16 max-w-16 max-h-16 order-first'
              aria-hidden='true'
              alt='Instagram logo'
            />
          }
        />
      </section>
    </main>
  );
}
