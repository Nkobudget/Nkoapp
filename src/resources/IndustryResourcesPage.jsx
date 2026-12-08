import { useEffect, useMemo, useState } from 'react';
import { Link, NavLink } from 'react-router';
import { AlertTriangle, ArrowLeft, ArrowUpRight, MapPin, Search } from 'lucide-react';
import BrandHomeLink from '../components/BrandHomeLink';
import Footer from '../components/Footer';
import Pressable from '../components/motion/Pressable';
import { Reveal } from '../components/motion/Reveal';
import { useAuth } from '../auth/AuthContext';
import { FESTIVALS, FESTIVAL_REGIONS } from './festivals';
import { DIRECTORY_VENDORS, VENDOR_CATEGORIES } from './vendors';
import { TAX_COUNTRIES, TAX_KINDS } from './tax';

const focusClass =
  'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-palette-apricot';

const TABS = [
  { id: 'festivals', label: 'Festivals', to: '/resources/festivals' },
  { id: 'vendors', label: 'Vendors', to: '/resources/vendors' },
  { id: 'tax', label: 'Tax & Incentives', to: '/resources/tax' },
];

const PAGES = {
  festivals: {
    title: 'Film Festival Directory',
    intro:
      'Priority film festivals and markets across Africa and internationally — where they are, how to reach them and why they matter.',
  },
  vendors: {
    title: 'Production Vendor Directory',
    intro:
      'Production service providers, starting with Lagos and Nigeria — equipment, studios, post, VFX, fixers and more.',
  },
  tax: {
    title: 'Film Taxes & Incentives',
    intro: 'The taxes, permits, duties and incentives that shape production budgets in Nigeria and Ghana.',
  },
};

function ResourcesHeader() {
  const { status, user } = useAuth();
  const signedIn = status === 'authenticated' && !!user;
  return (
    <header className="border-b border-palette-charcoal">
      <div className="mx-auto flex max-w-[1176px] items-center justify-between gap-4 px-5 py-4 sm:px-8 lg:px-0">
        <BrandHomeLink className="h-10 w-auto" />
        <Pressable hover>
          <Link
            to={signedIn ? '/app' : '/onboarding'}
            className={`inline-flex min-h-10 items-center rounded-md bg-palette-apricot px-4 text-sm font-semibold text-black shadow-[0_8px_24px_rgba(255,179,71,0.45)] transition-colors hover:bg-amber-400 ${focusClass}`}
          >
            {signedIn ? 'Open NKÒ' : 'Get Started'}
          </Link>
        </Pressable>
      </div>
    </header>
  );
}

function FestivalRow({ festival: f }) {
  return (
    <li className="grid gap-4 px-5 py-5 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.35fr)_9.5rem] lg:items-center lg:gap-6">
      <div className="min-w-0">
        <div className="flex flex-wrap items-baseline gap-x-2">
          <h3 className="text-[17px] leading-snug font-normal tracking-[-0.02em] text-palette-ivory">{f.short}</h3>
          <span className="text-[11px] text-palette-gray">{f.region}</span>
        </div>
        <p className="mt-1 text-[13px] leading-snug text-palette-stone">{f.name}</p>
        <p className="mt-2 flex flex-wrap items-center gap-2 text-[12.5px] text-palette-ivory/85">
          <MapPin aria-hidden="true" size={13} strokeWidth={1.8} className="shrink-0 text-palette-gray" />
          <span>{f.location}</span>
          {f.cityToConfirm && (
            <span className="rounded border border-palette-apricot/60 px-1.5 py-0.5 text-[11px] leading-none text-palette-apricot">
              City to confirm
            </span>
          )}
        </p>
      </div>

      <div className="min-w-0">
        <p className="text-[13.5px] leading-relaxed text-palette-stone">{f.about}</p>
        <ul aria-label={`${f.short} focus`} className="mt-2 flex flex-wrap gap-1.5">
          {f.tags.map((tag) => (
            <li
              key={tag}
              className="rounded border border-palette-graphite px-1.5 py-1 text-[11px] leading-none text-palette-ivory/85"
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>

      <div className="lg:justify-self-end">
        {f.url ? (
          <a
            href={f.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${f.short} official site (opens in a new tab)`}
            className={`inline-flex min-h-10 items-center gap-2 rounded-md border border-palette-graphite bg-palette-black/40 px-3.5 text-[13px] text-palette-ivory transition-colors hover:border-palette-apricot/70 ${focusClass}`}
          >
            Official site
            <ArrowUpRight aria-hidden="true" size={14} strokeWidth={2} className="text-palette-apricot" />
          </a>
        ) : (
          <span className="inline-flex rounded border border-palette-apricot/60 px-1.5 py-1 text-[11px] leading-none text-palette-apricot">
            Contact route to confirm
          </span>
        )}
      </div>
    </li>
  );
}

function FestivalsTab() {
  const [query, setQuery] = useState('');
  const [region, setRegion] = useState('All');

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FESTIVALS.filter(
      (f) =>
        (region === 'All' || f.region === region) &&
        (!q || [f.short, f.name, f.location, f.about, ...f.tags].some((v) => v.toLowerCase().includes(q))),
    );
  }, [query, region]);

  return (
    <>
      <div className="mt-6 flex flex-col gap-4 sm:mt-7 sm:flex-row sm:items-center sm:justify-between">
        <label className="relative block w-full sm:max-w-[390px]">
          <span className="sr-only">Search festivals</span>
          <Search aria-hidden="true" size={15} className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-palette-gray" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search festivals, cities or countries"
            className="h-11 w-full rounded-md border border-palette-graphite bg-palette-near-black pr-3 pl-10 text-sm text-palette-ivory placeholder:text-palette-stone focus:border-palette-apricot/60 focus:outline-none"
          />
        </label>
        <div role="group" aria-label="Filter by region" className="flex gap-2">
          {FESTIVAL_REGIONS.map((r) => {
            const active = region === r;
            return (
              <button
                key={r}
                type="button"
                aria-pressed={active}
                onClick={() => setRegion(r)}
                className={`min-h-9 rounded-md border px-3 text-[13px] transition-colors ${focusClass} ${
                  active
                    ? 'border-palette-apricot/70 bg-palette-apricot/10 text-palette-ivory'
                    : 'border-palette-graphite text-palette-stone hover:text-palette-ivory'
                }`}
              >
                {r}
              </button>
            );
          })}
        </div>
      </div>

      <p aria-live="polite" className="mt-6 text-[12.5px] text-palette-gray">
        {visible.length} festival{visible.length === 1 ? '' : 's'}
      </p>

      {visible.length > 0 ? (
        <ul className="mt-3 divide-y divide-palette-charcoal overflow-hidden rounded-xl border border-palette-graphite/65 bg-palette-near-black/70">
          {visible.map((f) => (
            <FestivalRow key={f.id} festival={f} />
          ))}
        </ul>
      ) : (
        <div className="mt-3 rounded-xl border border-palette-graphite/65 bg-palette-near-black/70 px-5 py-12 text-center">
          <p className="text-palette-ivory">No festivals match.</p>
          <button
            type="button"
            onClick={() => { setQuery(''); setRegion('All'); }}
            className={`mt-3 rounded text-sm text-palette-apricot ${focusClass}`}
          >
            Clear search
          </button>
        </div>
      )}

      <p className="mt-4 text-[12px] text-palette-gray">
        Dates and submission deadlines change every edition — always check the festival’s official channels.
      </p>
    </>
  );
}

function VendorContact({ contact, name }) {
  const c = contact || {};
  const links = [
    c.website && { href: c.website, label: 'Website', external: true },
    c.phone && { href: `tel:${c.phone.replace(/[^\d+]/g, '')}`, label: c.phone },
    c.email && { href: `mailto:${c.email}`, label: c.email },
  ].filter(Boolean);
  if (!links.length) {
    return <p className="text-[12.5px] text-palette-gray">Contact details not yet verified.</p>;
  }
  return (
    <ul aria-label={`${name} contact`} className="flex flex-wrap gap-x-4 gap-y-2 text-[13px]">
      {links.map((l) => (
        <li key={l.href}>
          <a
            href={l.href}
            {...(l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className={`inline-flex items-center gap-1.5 rounded text-palette-ivory hover:text-palette-apricot ${focusClass}`}
          >
            {l.label}
            {l.external && <ArrowUpRight aria-hidden="true" size={13} className="text-palette-apricot" />}
          </a>
        </li>
      ))}
    </ul>
  );
}

function VendorCard({ vendor: v }) {
  const verified = !!(v.contact && (v.contact.website || v.contact.phone || v.contact.email));
  return (
    <li className="flex min-w-0 flex-col rounded-xl border border-palette-graphite/65 bg-palette-near-black/70 p-6">
      <div className="flex items-start justify-between gap-3">
        <h3 className="min-w-0 text-[17px] leading-snug font-normal tracking-[-0.02em] text-palette-ivory">{v.name}</h3>
        {!verified && (
          <span className="shrink-0 rounded border border-palette-apricot/60 px-1.5 py-1 text-[11px] leading-none text-palette-apricot">
            Listing to confirm
          </span>
        )}
      </div>
      <p className="mt-2 flex items-center gap-2 text-[12.5px] text-palette-ivory/85">
        <MapPin aria-hidden="true" size={13} strokeWidth={1.8} className="shrink-0 text-palette-gray" />
        {v.location}
      </p>
      <p className="mt-4 text-[13.5px] leading-relaxed text-palette-stone">{v.about}</p>
      <ul aria-label={`${v.name} services`} className="mt-4 flex flex-wrap gap-1.5">
        {v.categories.map((c) => (
          <li
            key={c}
            className="rounded border border-palette-graphite px-1.5 py-1 text-[11px] leading-none text-palette-ivory/85"
          >
            {c}
          </li>
        ))}
      </ul>
      <div className="mt-auto pt-6">
        <div className="border-t border-palette-charcoal pt-5">
          <VendorContact contact={v.contact} name={v.name} />
        </div>
      </div>
    </li>
  );
}

function VendorsTab() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DIRECTORY_VENDORS.filter(
      (v) =>
        (category === 'All' || v.categories.includes(category)) &&
        (!q || [v.name, v.location, v.about, ...v.categories].some((s) => s.toLowerCase().includes(q))),
    );
  }, [query, category]);

  return (
    <>
      <label className="relative mt-6 block w-full sm:mt-7 sm:max-w-[384px]">
        <span className="sr-only">Search vendors</span>
        <Search aria-hidden="true" size={15} className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-palette-gray" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search vendors, services or locations"
          className="h-11 w-full rounded-md border border-palette-graphite bg-palette-near-black pr-3 pl-10 text-sm text-palette-ivory placeholder:text-palette-stone focus:border-palette-apricot/60 focus:outline-none"
        />
      </label>

      <div role="group" aria-label="Filter by service" className="mt-3 flex flex-wrap gap-2">
        {VENDOR_CATEGORIES.map((c) => {
          const active = category === c;
          return (
            <button
              key={c}
              type="button"
              aria-pressed={active}
              onClick={() => setCategory(c)}
              className={`min-h-9 rounded-md border px-3 text-[13px] transition-colors ${focusClass} ${
                active
                  ? 'border-palette-apricot/70 bg-palette-apricot/10 text-palette-ivory'
                  : 'border-palette-graphite text-palette-stone hover:text-palette-ivory'
              }`}
            >
              {c}
            </button>
          );
        })}
      </div>

      <p aria-live="polite" className="mt-6 text-[12.5px] text-palette-gray">
        {visible.length} vendor{visible.length === 1 ? '' : 's'} · Lagos &amp; Nigeria first, more cities coming
      </p>

      {visible.length > 0 ? (
        <ul className="mt-3 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((v) => (
            <VendorCard key={v.id} vendor={v} />
          ))}
        </ul>
      ) : (
        <div className="mt-3 rounded-xl border border-palette-graphite/65 bg-palette-near-black/70 px-5 py-12 text-center">
          <p className="text-palette-ivory">No vendors match.</p>
          <button
            type="button"
            onClick={() => { setQuery(''); setCategory('All'); }}
            className={`mt-3 rounded text-sm text-palette-apricot ${focusClass}`}
          >
            Clear search
          </button>
        </div>
      )}
    </>
  );
}

function TaxItem({ item: t }) {
  const inForce = t.status === 'in-force';
  return (
    <li className="px-5 py-6">
      <div className="flex items-center justify-between gap-3">
        <p className="text-[11.5px] text-palette-gray">{t.kind}</p>
        <span
          className={`-my-1 shrink-0 rounded border px-2 py-1 text-[11px] leading-none ${
            inForce ? 'border-emerald-300/40 text-emerald-200/90' : 'border-palette-graphite text-palette-stone'
          }`}
        >
          {inForce ? 'In force' : 'Confirm with adviser'}
        </span>
      </div>
      <h3 className="mt-0.5 text-[17.5px] leading-snug font-normal tracking-[-0.02em] text-palette-ivory">
        {t.title}
      </h3>
      <p className="mt-3 text-[14px] leading-relaxed text-palette-stone">{t.about}</p>
      <dl className="mt-3 grid grid-cols-[5.25rem_minmax(0,1fr)] gap-y-1.5 text-[13px]">
        <dt className="text-palette-gray">Applies to</dt>
        <dd className="text-palette-ivory/90">{t.appliesTo}</dd>
        <dt className="text-palette-gray">Rate</dt>
        <dd className="text-palette-ivory/90">{t.rate}</dd>
      </dl>
      {t.note && <p className="mt-4 text-[12.5px] leading-relaxed text-palette-gray">{t.note}</p>}
    </li>
  );
}

function TaxTab() {
  const [countryId, setCountryId] = useState(TAX_COUNTRIES[0].id);
  const [kind, setKind] = useState('All');
  const country = TAX_COUNTRIES.find((c) => c.id === countryId) || TAX_COUNTRIES[0];
  const visible = kind === 'All' ? country.items : country.items.filter((t) => t.kind === kind);

  return (
    <>
      <div
        role="group"
        aria-label="Country"
        className="mt-8 inline-flex gap-1 rounded-lg border border-palette-graphite p-1"
      >
        {TAX_COUNTRIES.map((c) => {
          const active = c.id === country.id;
          return (
            <button
              key={c.id}
              type="button"
              aria-pressed={active}
              onClick={() => setCountryId(c.id)}
              className={`min-h-10 rounded-md px-5 text-[14px] transition-colors ${focusClass} ${
                active ? 'bg-palette-charcoal text-palette-ivory' : 'text-palette-stone hover:text-palette-ivory'
              }`}
            >
              {c.name}
            </button>
          );
        })}
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,367px)_minmax(0,1fr)]">
        <aside className="min-w-0">
          <p className="text-[15px] leading-relaxed text-palette-ivory">{country.summary}</p>
          <p className="mt-4 text-[13px] text-palette-gray">
            Tax authority: <span className="text-palette-ivory">{country.authority}</span>
          </p>
          <div
            role="note"
            className="mt-6 flex gap-3 rounded-lg border border-palette-apricot/45 bg-palette-apricot/[0.06] p-4 text-[13px] leading-relaxed text-palette-ivory/90"
          >
            <AlertTriangle aria-hidden="true" size={16} className="mt-0.5 shrink-0 text-palette-apricot" />
            <p>
              General guidance only, not tax advice. Rates, eligibility and incentives must be confirmed
              with a qualified adviser or the tax authority.
            </p>
          </div>
        </aside>

        <div className="min-w-0">
          <div role="group" aria-label="Filter by type" className="flex flex-wrap gap-2">
            {TAX_KINDS.map((k) => {
              const active = kind === k;
              return (
                <button
                  key={k}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setKind(k)}
                  className={`min-h-9 rounded-md border px-3 text-[13px] transition-colors ${focusClass} ${
                    active
                      ? 'border-palette-apricot/70 bg-palette-apricot/10 text-palette-ivory'
                      : 'border-palette-graphite text-palette-stone hover:text-palette-ivory'
                  }`}
                >
                  {k}
                </button>
              );
            })}
          </div>
          <p aria-live="polite" className="sr-only">
            {visible.length} {visible.length === 1 ? 'item' : 'items'} for {country.name}
          </p>
          {visible.length > 0 ? (
            <ul className="mt-5 divide-y divide-palette-charcoal overflow-hidden rounded-xl border border-palette-graphite/65 bg-palette-near-black/70">
              {visible.map((t) => (
                <TaxItem key={t.id} item={t} />
              ))}
            </ul>
          ) : (
            <div className="mt-5 rounded-xl border border-palette-graphite/65 bg-palette-near-black/70 px-5 py-12 text-center">
              <p className="text-palette-ivory">Nothing listed for {country.name} under {kind} yet.</p>
              <button
                type="button"
                onClick={() => setKind('All')}
                className={`mt-3 rounded text-sm text-palette-apricot ${focusClass}`}
              >
                Show all
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default function IndustryResourcesPage({ tab = 'festivals' }) {
  const page = PAGES[tab] || PAGES.festivals;

  useEffect(() => {
    document.title = `${page.title} · NKÒ`;
  }, [page.title]);

  return (
    <div className="min-h-screen overflow-x-hidden bg-palette-black text-palette-ivory">
      <ResourcesHeader />

      <main className="mx-auto max-w-[1176px] px-5 pt-10 pb-20 sm:px-8 sm:pt-12 lg:px-0 lg:pb-28">
        <Link
          to="/#resources"
          className={`inline-flex items-center gap-2 rounded text-[12.5px] text-palette-stone hover:text-palette-ivory ${focusClass}`}
        >
          <ArrowLeft aria-hidden="true" size={13} className="text-palette-apricot" />
          Industry Resources
        </Link>

        <Reveal
          as="h1"
          className="mt-5 text-[clamp(2rem,4.4vw,3.25rem)] leading-[1.1] font-normal tracking-[-0.035em]"
        >
          {page.title}
        </Reveal>
        <Reveal as="p" delay={0.06} className="mt-5 max-w-[42rem] text-[15px] leading-relaxed text-palette-stone sm:text-base">
          {page.intro}
        </Reveal>

        <nav aria-label="Industry resources" className="mt-10 flex gap-1 overflow-x-auto border-b border-palette-charcoal">
          {TABS.map((t) => (
            <NavLink
              key={t.id}
              to={t.to}
              className={({ isActive }) =>
                `shrink-0 border-b px-3 py-3 text-[13.5px] transition-colors ${focusClass} ${
                  isActive
                    ? 'border-palette-apricot/60 text-palette-ivory'
                    : 'border-transparent text-palette-stone hover:text-palette-ivory'
                }`
              }
            >
              {t.label}
            </NavLink>
          ))}
        </nav>

        {tab === 'vendors' ? <VendorsTab /> : tab === 'tax' ? <TaxTab /> : <FestivalsTab />}
      </main>

      <Footer />
    </div>
  );
}
