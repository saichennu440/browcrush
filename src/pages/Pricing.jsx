import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDown, ArrowUpRight, Award, Check, Clock, Crown, Eye,
  Feather, Gem, Gift, Heart, Layers, Palette, ScanLine, Shield, Sparkles, Zap,
} from 'lucide-react';
import FAQSection from '@/components/home/FAQSection';

const pmuServices = [
  {
    name: 'Microblading', icon: Feather, lasts: '18–24 months',
    description: 'Fine hair strokes for natural-looking brows.',
    oneSession: { pro: 17999, lux: 21999 },
    twoSessions: { pro: 29999, lux: 34999 },
  },
  {
    name: 'Ombre Brows', icon: Palette, lasts: '30–36 months',
    description: 'Soft shading for a powder-finish brow.',
    oneSession: { pro: 17999, lux: 21999 },
    twoSessions: { pro: 29999, lux: 34999 },
  },
  {
    name: 'Combination Brows', icon: Layers, lasts: '30–36 months',
    description: 'Hair strokes and shading in one brow design.',
    oneSession: { pro: 23999, lux: 27999 },
    twoSessions: { pro: 41999, lux: 45999 },
  },
  {
    name: 'Nano Brows', icon: ScanLine, lasts: '24–30 months',
    description: 'Ultra-fine hair strokes created with a machine.',
    oneSession: { lux: 29999 },
    twoSessions: { lux: 49999 },
  },
  {
    name: 'Lip Neutralization', icon: Palette, lasts: '36–48 months',
    description: 'Colour correction for dark or uneven lip tones.',
    oneSession: { pro: 23999, lux: 27999 },
    twoSessions: { pro: 41999, lux: 46999 },
  },
  {
    name: 'Lip Blush', icon: Heart, lasts: '36–48 months',
    description: 'A soft wash of colour for the lips.',
    oneSession: { pro: 23999, lux: 27999 },
    twoSessions: { pro: 41999, lux: 46999 },
  },
  {
    name: 'Eye Liner', icon: Eye, lasts: '30–36 months',
    description: 'Long-lasting definition along the lash line.',
    onRequest: true,
  },
  {
    name: 'Cheek Blush PMU', icon: Sparkles, lasts: '12–24 months',
    description: 'A soft flush of colour for the cheeks.',
    onRequest: true,
  },
];

const packages = [
  {
    name: 'Event Ready Glam Pack', price: 13999, originalPrice: 18000, icon: Gift,
    features: ['Hydrafacial (instant glow)', 'Lash Extensions', 'Nail Extensions'],
    description: 'For special occasions.',
  },
  {
    name: 'Glow Goddess Membership', price: 18449, originalPrice: 24000, icon: Crown,
    features: ['Hydrafacial', 'Brow Lamination & Tint', 'Lash Extensions (Classic) / Lash Lift', 'Nail Extensions refill'],
    description: 'A monthly maintenance package.',
  },
  {
    name: 'Full Face Glow Combo', price: 38399, originalPrice: 48000, icon: Sparkles,
    features: ['Combination Brows (1 Session)', 'Lip Blush / Neutralization (1 Session)', 'Hydrafacial'],
    description: 'Brows, lips and a facial in one package.',
  },
  {
    name: 'Luxury PMU Transformation', price: 42799, originalPrice: 55000, icon: Gem,
    features: ['Combination Brows (1 Session)', 'Lip Neutralization/ Blush (1 Session)', 'Lash Extensions (premium set)', 'Hydrafacial'],
    description: 'A PMU package with premium lashes.',
  },
];

const benefits = [
  { icon: Award, title: 'Expert artists', description: 'Certified and trained professionals' },
  { icon: Shield, title: 'Safe and hygienic', description: 'Sterilized equipment and procedures' },
  { icon: Heart, title: 'Client satisfaction', description: '1000+ happy clients' },
  { icon: Zap, title: 'Quick results', description: 'Immediate visible transformation' },
];

const stats = [
  { figure: '1000+', label: 'Happy clients' },
  { figure: '5+', label: 'Years of experience' },
  { figure: '100%', label: 'Client satisfaction' },
];

const formatPrice = new Intl.NumberFormat('en-IN', {
  style: 'currency', currency: 'INR', maximumFractionDigits: 0,
}).format;

const wrap = 'mx-auto w-full max-w-7xl px-5 sm:px-8';
const sectionTitle = 'text-3xl font-bold tracking-tight text-[#1e3a5f] sm:text-5xl';
const focusRing = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a36b28]';

function Reveal({ children, className, delay = 0 }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: reduceMotion ? 0 : 0.65, delay: reduceMotion ? 0 : delay }}
    >
      {children}
    </motion.div>
  );
}

function BookingLink({ children, name, variant = 'inline' }) {
  const styles = {
    inline: 'min-h-11 text-sm font-semibold text-[#1e3a5f] hover:text-[#9a4410]',
    solid: 'min-h-11 justify-center rounded-full bg-[#1e3a5f] px-4 py-2 text-sm font-semibold text-white hover:bg-[#2d4f7a]',
    light: 'min-h-11 justify-center rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#1e3a5f] hover:bg-[#fef5ed]',
  };

  return (
    <Link
      to={createPageUrl('Appointment')}
      aria-label={name ? children + ' for ' + name : undefined}
      className={`group inline-flex w-fit items-center gap-2 transition-colors ${focusRing} ${styles[variant]}`}
    >
      {children}
      <ArrowUpRight size={16} className="motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" aria-hidden="true" />
    </Link>
  );
}

function SessionPrices({ label, prices }) {
  return (
    <div className="min-w-0 rounded-xl bg-[#fef5ed] p-3 sm:p-4 md:rounded-none md:bg-transparent md:p-0">
      <p className="mb-2 text-xs font-bold text-[#1e3a5f] md:sr-only">{label}</p>
      <dl className="space-y-1.5">
        {Object.entries(prices).map(([tier, price]) => (
          <div key={tier} className="flex flex-wrap items-baseline gap-x-2">
            <dt className={`text-xs font-bold uppercase tracking-wide ${tier === 'lux' ? 'text-[#934713]' : 'text-[#71551f]'}`}>
              {tier}
            </dt>
            <dd className="text-base font-semibold tabular-nums text-[#1e3a5f] sm:text-lg">{formatPrice(price)}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function ServiceRow({ service, index }) {
  const Icon = service.icon;

  return (
    <Reveal delay={(index % 3) * 0.065}>
      <article className="grid gap-3 rounded-2xl border border-[#ead9c8] bg-white p-4 transition-colors hover:bg-[#fffbf7] sm:p-5 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1.5fr)_6rem] md:items-center md:gap-5">
        <div className="flex min-w-0 items-start gap-3">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#fef5ed] text-[#a05a17]">
            <Icon size={19} aria-hidden="true" />
          </div>
          <div>
            <h3 className="text-base font-bold text-[#1e3a5f] sm:text-lg">{service.name}</h3>
            <p className="mt-0.5 text-sm text-gray-600">{service.description}</p>
            <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-gray-600">
              <Clock size={14} className="text-[#a36b28]" aria-hidden="true" />
              Lasts {service.lasts}
            </p>
          </div>
        </div>

        {service.onRequest ? (
          <p className="rounded-xl bg-[#fef5ed] p-3 text-sm font-semibold text-[#1e3a5f] md:bg-transparent md:p-0">
            Price on request
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-2 md:gap-5">
            <SessionPrices label="1 Session" prices={service.oneSession} />
            <SessionPrices label="2 Sessions" prices={service.twoSessions} />
          </div>
        )}

        <BookingLink name={service.name}>{service.onRequest ? 'Enquire' : 'Book now'}</BookingLink>
      </article>
    </Reveal>
  );
}

function PackageCard({ pkg, index }) {
  const Icon = pkg.icon;
  return (
    <Reveal className="h-full" delay={(index % 4) * 0.08}>
      <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#ead9c8] bg-white shadow-sm motion-safe:transition-transform motion-safe:hover:-translate-y-1">
        <div className="border-b border-[#ead9c8] bg-[#fef5ed] p-5">
          <Icon size={24} className="mb-3 text-[#a05a17]" aria-hidden="true" />
          <h3 className="text-xl font-bold text-[#1e3a5f]">{pkg.name}</h3>
          <p className="mt-1.5 text-sm text-gray-600">{pkg.description}</p>
          <div className="mt-3 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
            <span className="text-2xl font-bold tabular-nums text-[#1e3a5f]">{formatPrice(pkg.price)}</span>
            <del className="text-sm text-gray-600">{formatPrice(pkg.originalPrice)}</del>
          </div>
          <p className="mt-1 text-xs font-semibold text-[#934713]">Save {formatPrice(pkg.originalPrice - pkg.price)}</p>
        </div>

        <div className="flex flex-1 flex-col p-5">
          <ul className="mb-5 space-y-2.5 text-sm text-gray-700">
            {pkg.features.map(feature => (
              <li key={feature} className="flex items-start gap-2">
                <Check size={16} className="mt-0.5 shrink-0 text-[#a36b28]" aria-hidden="true" />
                {feature}
              </li>
            ))}
          </ul>
          <div className="mt-auto">
            <BookingLink name={pkg.name} variant="solid">Book package</BookingLink>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export default function Pricing() {
  return (
    <main className="bg-white text-[#1e3a5f]">
      <section className="relative isolate overflow-hidden bg-[#1e3a5f] text-white" aria-labelledby="pricing-title">
        <img
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
          src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=1920&h=600&fit=crop"
          alt=""
          fetchPriority="high"
        />
        <div className="absolute inset-0 -z-10 bg-[#1e3a5f]/85" aria-hidden="true" />
        <div className={`${wrap} py-14 sm:py-20 lg:py-24`}>
          <Reveal className="max-w-2xl">
            <p className="mb-3 flex items-center gap-2 text-sm font-semibold text-[#f1cd82]">
              <Sparkles size={17} className="text-[#f97316]" aria-hidden="true" />
              Brow Crush Studio
            </p>
            <h1 id="pricing-title" className="text-4xl font-bold leading-tight tracking-tight sm:text-6xl">Treatment pricing</h1>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-white/90 sm:text-lg">
              Compare one- and two-session prices for semi-permanent makeup, or explore our signature packages.
            </p>
            <nav aria-label="Pricing sections" className="mt-6 flex flex-wrap gap-3">
              <a href="#pmu-pricing" className={`inline-flex min-h-11 items-center gap-2 rounded-full bg-[#d4a547] px-5 py-2 text-sm font-bold text-[#1e3a5f] hover:bg-[#f1cd82] ${focusRing}`}>
                Compare PMU prices <ArrowDown size={15} aria-hidden="true" />
              </a>
              <a href="#signature-packages" className={`inline-flex min-h-11 items-center gap-2 rounded-full border border-white/60 px-5 py-2 text-sm font-semibold text-white hover:bg-white/15 ${focusRing}`}>
                View packages <ArrowDown size={15} aria-hidden="true" />
              </a>
            </nav>
          </Reveal>
        </div>
      </section>

      <section id="pmu-pricing" className="scroll-mt-24 py-12 sm:py-16" aria-labelledby="pmu-title">
        <div className={wrap}>
          <Reveal className="mb-6">
            <h2 id="pmu-title" className={sectionTitle}>Semi-permanent makeup</h2>
            <p className="mt-2 text-sm text-gray-600 sm:text-base">All PMU prices are inclusive of taxes.</p>
          </Reveal>

          <Reveal className="mb-3 hidden rounded-xl bg-[#1e3a5f] px-5 py-3 text-sm font-semibold text-white md:grid md:grid-cols-[minmax(0,1.6fr)_minmax(0,1.5fr)_6rem] md:gap-5">
            <span>Service</span>
            <div className="grid grid-cols-2 gap-5">
              <span>1 Session</span>
              <span>2 Sessions</span>
            </div>
            <span className="min-w-[6rem]">Booking</span>
          </Reveal>
          <div className="space-y-3">
            {pmuServices.map((service, index) => <ServiceRow key={service.name} service={service} index={index} />)}
          </div>

          <Reveal className="mt-6 grid gap-3 sm:grid-cols-3">
            <div className="flex items-start gap-3 rounded-2xl bg-[#fef5ed] p-5">
              <Award size={22} className="shrink-0 text-[#a36b28]" aria-hidden="true" />
              <div>
                <h3 className="font-bold">PRO</h3>
                <p className="mt-1 text-sm leading-relaxed text-gray-700">Performed by certified artists trained in-house. Ideal for standard procedures.</p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-2xl bg-[#1e3a5f] p-5 text-white">
              <Crown size={22} className="shrink-0 text-[#f1cd82]" aria-hidden="true" />
              <div>
                <h3 className="font-bold">LUX</h3>
                <p className="mt-1 text-sm leading-relaxed text-white/90">Performed by our founder or senior expert. Suited to complex cases and customised results.</p>
              </div>
            </div>
<div className="flex items-start gap-3 rounded-2xl bg-[#fef5ed] p-5">
              <Feather size={22} className="shrink-0 text-[#a36b28]" aria-hidden="true" />
              <div>
                <h3 className="font-bold">Price on Request</h3>
                <p className="mt-1 text-sm leading-relaxed text-gray-700">Custom pricing available for unique or extensive treatments.</p>
              </div>
            </div>

          </Reveal>
        </div>
      </section>

      <section id="signature-packages" className="scroll-mt-24 bg-[#fef5ed] py-12 sm:py-16" aria-labelledby="packages-title">
        <div className={wrap}>
          <Reveal className="mb-6">
            <h2 id="packages-title" className={sectionTitle}>Signature packages</h2>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {packages.map((pkg, index) => <PackageCard key={pkg.name} pkg={pkg} index={index} />)}
          </div>
          <Reveal className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#1e3a5f] p-6 text-white sm:p-8">
            <div>
              <h3 className="text-xl font-bold sm:text-2xl">Create your custom package</h3>
              <p className="mt-1 text-sm text-white/90">Ask us about combining the treatments you want.</p>
            </div>
            <BookingLink variant="light">Customise your package</BookingLink>
          </Reveal>
        </div>
      </section>

      <section className="py-12 sm:py-16" aria-labelledby="pricing-benefits">
        <div className={wrap}>
          <Reveal>
            <h2 id="pricing-benefits" className={sectionTitle}>Why choose Brow Crush?</h2>
          </Reveal>
          <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {benefits.map(({ icon: Icon, title, description }, index) => (
              <Reveal key={title} delay={index * 0.07} className="rounded-2xl border border-[#ead9c8] p-4 sm:p-5">
                <Icon size={22} className="mb-3 text-[#a05a17]" aria-hidden="true" />
                <h3 className="font-bold">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-gray-600">{description}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-7 grid grid-cols-3 gap-2 border-y border-[#ead9c8] py-5 text-center sm:gap-5">
            {stats.map(({ figure, label }) => (
              <div key={label}>
                <p className="text-2xl font-bold tabular-nums text-[#934713] sm:text-4xl">{figure}</p>
                <p className="mt-1 text-xs text-gray-600 sm:text-sm">{label}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <FAQSection />
    </main>
  );
}
