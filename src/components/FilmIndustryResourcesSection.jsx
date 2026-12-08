import { useEffect, useId } from 'react';
import { ArrowRight, Building2, Clapperboard, Landmark } from 'lucide-react';
import { Reveal, Stagger, StaggerItem } from './motion/Reveal';

const defaultResources = [
  {
    id: 'festivals',
    Icon: Clapperboard,
    title: 'Film Festival Directory',
    description: 'Discover priority film festivals across Africa and international markets.',
    tags: ['AFRIFF', 'AFCM', 'ZIFF', 'DIFF', 'FESPACO'],
    more: '+14 including Cannes, Berlinale & TIFF',
    cta: 'Explore Festivals',
  },
  {
    id: 'vendors',
    Icon: Building2,
    title: 'Production Vendor Directory',
    description: 'Find production service providers, starting with Lagos and Nigeria.',
    tags: ['Equipment Rental', 'Studios', 'Post-Production', 'VFX', 'Film Fixers'],
    more: '+2 more categories',
    cta: 'Explore Vendors',
  },
  {
    id: 'taxes',
    Icon: Landmark,
    title: 'Film Taxes & Incentives',
    description: 'Understand tax obligations, permits and incentives in Nigeria and Ghana.',
    tags: ['VAT', 'Withholding Tax', 'PAYE', 'EDTI', 'Ghana 20% rebate'],
    more: 'Permits & import duties',
    cta: 'Explore Tax & Incentives',
  },
];

/* "Everything you need to navigate the film industry." Each card's link comes from `linkHrefs`
   (festivals, vendors, taxes); a card without one shows its label without a link, like the footer. */
export default function FilmIndustryResourcesSection({
  id = 'resources',
  resources = defaultResources,
  linkHrefs = {},
  className = '',
}) {
  const sectionId = useId();

  // Arriving from another page at /#resources: the section mounts after the browser looked for the anchor.
  useEffect(() => {
    if (typeof window !== 'undefined' && window.location.hash === `#${id}`) {
      document.getElementById(id)?.scrollIntoView({ block: 'start' });
    }
  }, [id]);
  const focusClass =
    'rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-palette-apricot';

  return (
    <section
      id={id}
      aria-labelledby={`${sectionId}-heading`}
      className={`scroll-mt-6 bg-palette-black px-5 text-palette-ivory sm:px-8 lg:px-12 ${className}`}
    >
      <div className="mx-auto max-w-[1280px] border-b border-palette-charcoal/60 py-14 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-[1176px]">
          <div className="grid items-center gap-6 lg:grid-cols-[1.45fr_1fr] lg:gap-16">
            <Reveal
              as="h2"
              id={`${sectionId}-heading`}
              className="text-[clamp(1.875rem,4.1vw,3.5rem)] leading-[1.14] font-normal tracking-[-0.04em]"
            >
              <span className="block">Everything you need to</span>
              <span className="block text-palette-stone">navigate the film industry.</span>
            </Reveal>
            <Reveal
              as="p"
              delay={0.08}
              className="max-w-[28rem] text-sm leading-relaxed text-palette-stone sm:text-base lg:text-[17px]"
            >
              Discover film festivals, connect with production vendors, and understand the taxes
              and incentives shaping film production across Africa.
            </Reveal>
          </div>

          <Stagger
            as="div"
            stagger={0.08}
            className="mt-10 grid gap-4 sm:mt-12 md:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-[18px]"
          >
            {resources.map(({ id: key, Icon, title, description, tags, more, cta }) => {
              const href = typeof linkHrefs[key] === 'string' ? linkHrefs[key].trim() : '';
              const ctaClass =
                'inline-flex min-h-11 items-center gap-2.5 text-sm font-medium text-palette-apricot sm:min-h-6';

              return (
                <StaggerItem
                  as="article"
                  key={key}
                  aria-labelledby={`${sectionId}-${key}`}
                  className="flex min-w-0 flex-col rounded-xl border border-palette-graphite/65 bg-palette-near-black/70 p-6 sm:p-7"
                >
                  <span
                    aria-hidden="true"
                    className="flex size-10 items-center justify-center rounded-lg border border-palette-graphite bg-palette-charcoal text-palette-apricot"
                  >
                    <Icon size={16} strokeWidth={1.8} />
                  </span>
                  <h3
                    id={`${sectionId}-${key}`}
                    className="mt-12 text-[22px] leading-[1.25] font-normal tracking-[-0.025em]"
                  >
                    {title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-palette-stone">{description}</p>

                  <ul aria-label={`${title} highlights`} className="mt-6 flex flex-wrap items-center gap-1.5">
                    {tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-md border border-palette-graphite px-2.5 py-1.5 text-xs leading-none text-palette-ivory"
                      >
                        {tag}
                      </li>
                    ))}
                    {more && (
                      <li className="px-1.5 text-[11.5px] leading-none text-palette-gray">{more}</li>
                    )}
                  </ul>

                  <div className="mt-auto pt-8">
                    <div className="border-t border-palette-charcoal pt-5">
                      {href ? (
                        <a
                          href={href}
                          className={`${ctaClass} ${focusClass} hover:text-amber-400 motion-safe:transition-colors`}
                        >
                          {cta}
                          <ArrowRight aria-hidden="true" size={16} strokeWidth={2} />
                        </a>
                      ) : (
                        <span className={ctaClass}>
                          {cta}
                          <ArrowRight aria-hidden="true" size={16} strokeWidth={2} />
                        </span>
                      )}
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
