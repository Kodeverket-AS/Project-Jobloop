import { LuCalendarClock, LuTarget, LuUsers } from 'react-icons/lu';

const cards = [
  {
    icon: LuTarget,
    title: 'Individuelt tilpasset',
    text: 'Innhold, tempo og læringsmål tilpasses deg og dine forutsetninger.',
    color: 'jobloop-primary-green'
  },
  {
    icon: LuCalendarClock,
    title: 'Tett oppfølging',
    text: 'Normalt 3–6 timer i uken, og kan utvides mot en tilnærmet full arbeidsuke.',
    color: 'jobloop-primary-orange'
  },
  {
    icon: LuUsers,
    title: 'I samarbeid med NAV',
    text: 'Rammene for løpet avtales mellom deg, NAV og JobLoop, og kan kombineres med andre aktiviteter.',
    color: 'jobloop-primary-green'
  }
]

// TODO: Deal with divs
// TODO: Translate this!
export default function IntroSection() {
  return (
    <section
      className='w-full flex flex-col gap-10'
      aria-labelledby='intro-section-heading'
    >
      <div className='text-center max-w-5xl mx-auto flex flex-col gap-6'>
        <h1
          id='intro-section-heading'
          className='text-4xl md:text-5xl font-bold'
        >
          Individuell AMO
          <span
            className='
              block w-1/2 h-1 bg-jobloop-primary-green mt-4 mb-2 mx-auto
            '
            aria-hidden='true'
          />
        </h1>
        <p className='
          text-lg md:text-xl text-neutral-600 leading-relaxed text-left
        '>
          Individuell AMO er JobLoops skreddersydde arbeidsmarkedsopplæring i samarbeid med NAV.
          Vi tar utgangspunkt i dine styrker og behov, og setter sammen et løp med innhold, tempo
          og mål som passer akkurat deg — med tett individuell oppfølging hele veien og en klar
          retning mot arbeid eller utdanning.
        </p>
      </div>

      <div className='grid min-[800px]:grid-cols-3 gap-6 w-full'>
        {cards.map((card, index) => (
          <div
            key={index}
            className={`
              flex items-start gap-4 bg-gray-50 rounded-2xl p-6 border-l-4
              border-${card.color}
            `}
          >
            <div>
              <h2 className='font-bold text-lg mb-1'>{card.title}</h2>
              <p className='text-neutral-600'>{card.text}</p>
            </div>
            <card.icon
              className={`order-first text-3xl flex-none text-${card.color}`}
              aria-hidden='true'
            />
          </div>
        ))}
      </div>
    </section>
  );
}
