import Link from 'next/link';
import { ArrowRight, Clock3, Flame, PackageCheck, Sparkles, Truck, UtensilsCrossed } from 'lucide-react';
import { Button } from '@/components/shared/Button';
import { CategoryCard } from '@/components/menu/CategoryCard';
import { ProductCard } from '@/components/menu/ProductCard';
import { SafeImage } from '@/components/shared/SafeImage';
import { SectionHeader } from '@/components/shared/SectionHeader';
import { MotionReveal } from '@/components/shared/MotionReveal';
import { categories, products } from '@/data/products';
import { reviews } from '@/data/reviews';
import { business } from '@/data/business';

export default function HomePage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: business.name,
    description: business.description,
    telephone: business.phone,
    email: business.email,
    address: { '@type': 'PostalAddress', streetAddress: 'Main Market', addressLocality: 'Gujranwala', addressRegion: 'Punjab', addressCountry: 'PK' },
    servesCuisine: ['Fast Food', 'Burgers', 'Fried Chicken'],
    priceRange: 'Rs.'
  };

  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    <section className="relative min-h-[760px] overflow-hidden bg-ink text-white sm:min-h-[820px] lg:min-h-[760px]">
      <div className="absolute inset-0">
        <SafeImage src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=2200&q=90" alt="Crispy chicken burger" loading="eager" className="h-full w-full object-cover object-center opacity-55 lg:object-[70%_50%]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(17,17,17,.98)_0%,rgba(17,17,17,.85)_38%,rgba(17,17,17,.25)_75%,rgba(17,17,17,.55)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-52 bg-gradient-to-t from-ink to-transparent" />
      </div>
      <div className="relative mx-auto flex min-h-[760px] max-w-7xl items-end px-4 pb-20 pt-36 sm:min-h-[820px] sm:px-6 sm:pb-24 lg:min-h-[760px] lg:items-center lg:px-8 lg:py-32">
        <div className="max-w-2xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/[0.15] bg-white/[0.08] px-4 py-2 text-sm text-white/[0.08]5 backdrop-blur"><Sparkles className="h-4 w-4 text-gold" /> Freshly prepared • Free delivery</div>
          <h1 className="text-balance text-5xl font-black uppercase leading-[.92] tracking-[-.045em] sm:text-7xl lg:text-8xl">Cravings?<br/><span className="text-gold">We’ve got</span><br/>the chunks.</h1>
          <p className="mt-6 max-w-xl text-pretty text-base leading-7 text-white/70 sm:text-lg">Premium comfort food made for fast decisions, bold cravings and a smooth order from first tap to final bite.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row"><Button href="/menu" size="lg">Order Now <ArrowRight className="h-4 w-4" /></Button><Button href="/menu" variant="ghost" size="lg">Explore Menu</Button></div>
          <div className="mt-9 grid max-w-xl grid-cols-3 gap-3 border-t border-white/10 pt-6 text-xs text-white/[0.65] sm:text-sm"><div><strong className="block text-white">Free</strong>Delivery</div><div><strong className="block text-white">Fresh</strong>Prepared</div><div><strong className="block text-white">Fast</strong>Delivery & takeaway</div></div>
        </div>
      </div>
    </section>

    <section className="bg-ivory py-8 sm:py-10"><div className="mx-auto grid max-w-7xl gap-3 px-4 sm:grid-cols-3 sm:px-6 lg:px-8">{[
      { icon: Truck, title: 'Free Delivery', text: 'No delivery fee in this mock experience.' },
      { icon: Flame, title: 'Freshly Prepared', text: 'Food is positioned as made fresh to order.' },
      { icon: PackageCheck, title: 'Delivery & Takeaway', text: 'Choose the order flow that suits you.' }
    ].map(({ icon: Icon, title, text }) => <div key={title} className="flex items-start gap-4 rounded-2xl border border-zinc-200 bg-white p-5"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-crimson/10 text-crimson"><Icon className="h-5 w-5" /></span><div><h2 className="font-black text-ink">{title}</h2><p className="mt-1 text-sm leading-6 text-zinc-600">{text}</p></div></div>)}</div></section>

    <section className="bg-ivory py-16 sm:py-24"><MotionReveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><SectionHeader eyebrow="Find your craving" title="Popular categories" description="A fast visual route into the menu, built for one handed mobile ordering and quick desktop browsing." /><div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{categories.map((category) => <CategoryCard key={category.slug} category={category} />)}</div></MotionReveal></section>

    <section className="bg-white py-16 sm:py-24"><MotionReveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div className="flex items-end justify-between gap-6"><SectionHeader eyebrow="Most wanted" title="Best sellers" description="Presentation ready mock products, separated from UI code so real menu data can replace them later." /><Link href="/menu" className="hidden items-center gap-2 font-bold text-crimson sm:flex">View full menu <ArrowRight className="h-4 w-4" /></Link></div><div className="mt-9 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">{products.filter((product) => product.popular).slice(0, 4).map((product) => <ProductCard key={product.id} product={product} />)}</div></MotionReveal></section>

    <section className="overflow-hidden bg-ink py-16 text-white sm:py-24"><div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8"><div><p className="text-xs font-bold uppercase tracking-[.24em] text-gold">Signature deal</p><h2 className="mt-4 text-balance text-4xl font-black tracking-tight sm:text-6xl">Big flavor. Better together.</h2><p className="mt-5 max-w-xl text-lg leading-8 text-white/[0.65]">The Duo Crave Deal brings two burgers, loaded fries and two drinks into one simple order.</p><div className="mt-7 flex items-center gap-4"><span className="text-3xl font-black text-gold">Rs. 1,499</span><span className="text-sm text-white/40 line-through">Rs. 1,719</span></div><Button href="/product/duo-crave-deal" className="mt-7" variant="secondary">Build Your Deal</Button></div><div className="relative aspect-[5/4] overflow-hidden rounded-[2rem] border border-white/10"><SafeImage src="https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=1600&q=88" alt="Burger deal" className="h-full w-full object-cover" /></div></div></section>

    <section className="bg-ivory py-16 sm:py-24"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><SectionHeader eyebrow="Picked for you" title="Easy add ons for a better meal" description="This area uses mock recommendation logic today and is ready for real personalization signals later." /><div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{products.filter((p) => ['loaded-fries','hot-wings-8pc','chilled-cola'].includes(p.slug)).map((product) => <ProductCard key={product.id} product={product} />)}</div></div></section>

    <section className="bg-white py-16 sm:py-24"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><SectionHeader eyebrow="Simple by design" title="From craving to confirmation in three steps" align="center" /><div className="mt-12 grid gap-6 md:grid-cols-3">{[
      ['01','Choose your favorites','Browse categories, search the menu and customize your meal.'],
      ['02','Checkout your way','Order as a guest or sign in, then choose delivery or takeaway.'],
      ['03','Track the progress','Follow the order from received to delivered in a clear timeline.']
    ].map(([number,title,text]) => <div key={number} className="rounded-3xl border border-zinc-200 bg-ivory p-7"><span className="text-sm font-black text-crimson">{number}</span><h3 className="mt-8 text-2xl font-black text-ink">{title}</h3><p className="mt-3 leading-7 text-zinc-600">{text}</p></div>)}</div></div></section>

    <section className="bg-ivory py-16 sm:py-24"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><SectionHeader eyebrow="Client preview" title="A trust section without fake public claims" description="These demo reviews are visibly identified as placeholders and are not emitted as review structured data." /><div className="mt-9 grid gap-5 md:grid-cols-3">{reviews.map((review) => <figure key={review.name} className="rounded-3xl border border-zinc-200 bg-white p-7"><blockquote className="text-lg font-semibold leading-8 text-ink">“{review.quote}”</blockquote><figcaption className="mt-6"><strong className="block text-sm text-ink">{review.name}</strong><span className="text-xs text-zinc-500">{review.label}</span></figcaption></figure>)}</div></div></section>

    <section className="bg-white py-16 sm:py-24"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><SectionHeader eyebrow="Inside the kitchen" title="Food that leads with texture" /><div className="mt-9 grid auto-rows-[180px] grid-cols-2 gap-3 sm:auto-rows-[240px] lg:grid-cols-4">{[
      ['https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1200&q=85','Burger'],
      ['https://images.unsplash.com/photo-1527477396000-e27163b481c2?auto=format&fit=crop&w=1200&q=85','Hot wings'],
      ['https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=1200&q=85','Loaded fries'],
      ['https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=1200&q=85','Chicken wrap']
    ].map(([src,alt], index) => <div key={src} className={`overflow-hidden rounded-3xl ${index === 0 ? 'row-span-2 sm:col-span-2' : ''}`}><SafeImage src={src} alt={alt} className="h-full w-full object-cover transition duration-500 hover:scale-105" /></div>)}</div></div></section>

    <section className="bg-ivory py-16 sm:py-24"><div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-[1.2fr_.8fr] lg:px-8"><div className="rounded-[2rem] bg-ink p-7 text-white sm:p-10"><p className="text-xs font-bold uppercase tracking-[.24em] text-gold">Visit or order</p><h2 className="mt-4 text-4xl font-black">One branch. One consistent experience.</h2><div className="mt-8 grid gap-5 text-sm text-white/[0.65] sm:grid-cols-2"><p className="flex gap-3"><UtensilsCrossed className="h-5 w-5 text-gold" />Delivery and takeaway available</p><p className="flex gap-3"><Clock3 className="h-5 w-5 text-gold" />{business.openingHours}</p></div><p className="mt-6 text-sm leading-7 text-white/[0.55]">{business.address}<br/>{business.phone}<br/>{business.email}</p></div><div className="grid min-h-72 place-items-center rounded-[2rem] border border-zinc-200 bg-[radial-gradient(circle_at_center,#f4b94222_0,transparent_55%),#fff] p-8 text-center"><div><span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-crimson text-sm font-black text-white">MAP</span><h3 className="mt-5 text-xl font-black text-ink">Map placeholder</h3><p className="mt-2 text-sm leading-6 text-zinc-600">Designed for a future map embed without requiring a Maps API in this phase.</p></div></div></div></section>

    <section className="bg-crimson py-16 text-white sm:py-20"><div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-7 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8"><div><p className="text-sm font-bold uppercase tracking-[.2em] text-white/60">Ready when you are</p><h2 className="mt-3 text-4xl font-black sm:text-5xl">Your next meal is a few taps away.</h2></div><Button href="/menu" variant="secondary" size="lg">Explore the Menu <ArrowRight className="h-4 w-4" /></Button></div></section>
  </>;
}
