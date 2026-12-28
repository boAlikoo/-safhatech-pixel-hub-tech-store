import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowDown, ArrowRight, BadgePercent, Cable, Clock, Coins, Cpu, Gamepad2, Grid2X2, HardDrive, Headphones, Keyboard, Laptop,
  LayoutGrid, List, MessageCircle, Monitor, Mouse, Router, ShieldCheck, SlidersHorizontal, Smartphone, Speaker, Truck, Usb, Webcam, X,
} from 'lucide-react';
import categories from '../data/categories.json';
import brands from '../data/brands.json';
import products from '../data/products.json';
import hero from '../data/hero.json';
import business from '../data/business.json';
import settings from '../data/settings.json';
import { Dialog, Photo } from '../components/Common.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { discount, displayPrice, emptyFilters, filterProducts } from '../utils/catalog.js';

// Category icons that can be chosen in categories.json (the Customization Studio reads this list).
const icons = { Cable, Cpu, Gamepad2, HardDrive, Headphones, Keyboard, Laptop, Monitor, Mouse, Router, Smartphone, Speaker, Usb, Webcam };
const availability = ['in-stock', 'limited', 'pre-order', 'out-of-stock'];
const storageValues = [...new Set(products.flatMap((product) =>
  [product.storage, ...(product.variants ?? []).map((variant) => variant.options.storage)].filter(Boolean)))];
const storageLabel = (value) => value.toUpperCase().replace(/(GB|TB)$/, ' $1');
const featuredProducts = products.filter((product) => product.featured).slice(0, 7);
// Each category tile shows a featured product photo from that category when there is one.
const collections = categories.map((category) => {
  const items = products.filter((product) => product.categoryId === category.id);
  return { ...category, count: items.length, cover: items.find((product) => product.featured) ?? items[0] };
}).filter((category) => category.count > 0);
const tints = ['blue', 'purple', 'mint', 'orange'];

function Sort({ shop, value, change }) {
  return <select className="select-control" aria-label={shop.t.sort} value={value} onChange={(e) => change('sort', e.target.value)}>
    {['featured', 'latest', 'low', 'high', 'name'].map((key) => <option key={key} value={key}>{shop.t[key]}</option>)}
  </select>;
}

function Filters({ shop, filters, change, clear, mobile = false }) {
  const { t } = shop;

  function checks(key, title, options) {
    return <fieldset><legend>{title}</legend>{options.map(({ value, label }) => (
      <label className="check" key={value}><input type="checkbox" checked={filters[key].includes(value)} onChange={({ target }) => {
        change(key, target.checked ? [...filters[key], value] : filters[key].filter((item) => item !== value));
      }} />{label}</label>
    ))}</fieldset>;
  }

  return <div className="filters">
    {!mobile && <h2>{t.filter}</h2>}
    {checks('brands', t.brands, brands.map((brand) => ({ value: brand.id, label: shop.label(brand.name) })))}
    <fieldset><legend>{t.range}</legend><div className="range-inputs">
      {['min', 'max'].map((key) => <label key={key}>{t[key]}<input type="number" min="0" inputMode="decimal"
        value={filters[key]} onChange={(event) => change(key, event.target.value === '' ? '' : String(Math.max(0, Number(event.target.value))))} /></label>)}
    </div></fieldset>
    {checks('availability', t.availability, availability.map((value) => ({ value, label: t[value] })))}
    {storageValues.length > 0 && checks('storage', t.storage, storageValues.map((value) => ({ value, label: storageLabel(value) })))}
    {mobile && <fieldset><legend>{t.sort}</legend><Sort shop={shop} value={filters.sort} change={change} /></fieldset>}
    <button type="button" className="button secondary clear-filters" onClick={() => clear()}>{t.clear}</button>
  </div>;
}

// Colours the second sentence of the headline (or the last word when there is one sentence),
// whatever text is configured in hero.json.
function Headline({ text }) {
  const parts = text.trim().split(/(?<=[.!?؟])\s+/);
  if (parts.length > 1) return <>{parts[0]} <span className="accent-text">{parts.slice(1).join(' ')}</span></>;
  const at = text.trim().lastIndexOf(' ');
  return at < 0 ? text : <>{text.slice(0, at)} <span className="accent-text">{text.slice(at + 1)}</span></>;
}

function PriceTag({ product, shop }) {
  const price = displayPrice(product);
  return price === null ? <span>{shop.t.ask}</span> : <bdi>{shop.price(price)}</bdi>;
}

export default function Catalog({ shop, query }) {
  const { t } = shop;
  const { search } = useLocation();
  const params = new URLSearchParams(search);
  const [local, setLocal] = useState(emptyFilters);
  const [limit, setLimit] = useState({ key: '', count: settings.pageSize });
  const [filterOpen, setFilterOpen] = useState(false);
  const [list, setList] = useState(false);
  const category = categories.find((item) => item.id === params.get('category'));
  const filters = { ...local, category: category?.id ?? '' };
  const matches = filterProducts(products, categories, brands, filters, query, shop.language);
  const limitKey = JSON.stringify([filters, query, shop.language]);
  const pageSize = limit.key === limitKey ? limit.count : settings.pageSize;
  const promotions = shop.features.offers ? products.filter((product) => discount(displayPrice(product), product.originalPrice) > 0) : [];
  const count = filters.brands.length + filters.storage.length + filters.availability.length +
    Number(filters.min !== '' || filters.max !== '') + Number(Boolean(category));
  const firstCategories = [{ id: '', name: null }, ...categories];
  const [lead, ...picks] = featuredProducts;
  // The hero card shows a different featured product from the large spotlight below it.
  const heroPick = picks[0] ?? lead;
  // Store benefits come only from configured data, so nothing is promised that the store has not set.
  const benefits = [
    { key: 'hours', Icon: Clock, title: t.hours, text: shop.label(business.address) },
    business.delivery && { key: 'delivery', Icon: Truck, title: t.delivery, text: shop.label(business.delivery) },
    business.warranty && { key: 'warranty', Icon: ShieldCheck, title: t.warranty, text: shop.label(business.warranty) },
    shop.features.inquiry && { key: 'order', Icon: MessageCircle, title: t.submit, text: t.knownOnly },
    { key: 'currency', Icon: Coins, title: t.currency, text: 'USD · LBP — ' + t.rate },
  ].filter(Boolean);

  function change(key, value) {
    setLocal((current) => ({ ...current, [key]: value }));
  }

  function clear(showLatest = false) {
    setLocal(showLatest ? { ...emptyFilters, sort: 'latest' } : emptyFilters);
    shop.browse({ category: '', q: '' }, showLatest);
  }

  function pickCategory(event, id) {
    if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
      event.preventDefault();
      shop.browse({ category: id, q: '' }, true);
    }
  }

  const chips = [
    ...(category ? [{ key: 'category', text: shop.label(category.name), clear: () => shop.browse({ category: '', q: query }, true) }] : []),
    ...['brands', 'availability', 'storage'].flatMap((key) => filters[key].map((value) => ({
      key: key + value, text: key === 'brands' ? shop.brandName(value) : key === 'storage' ? storageLabel(value) : t[value],
      clear: () => change(key, filters[key].filter((item) => item !== value)),
    }))),
    ...(filters.min !== '' || filters.max !== '' ? [{ key: 'price', text: t.range, clear: () => setLocal((current) => ({ ...current, min: '', max: '' })) }] : []),
  ];

  return <>
    <section className="catalog-hero" aria-labelledby="hero-title">
      <div className="shell hero-grid">
        <div className="hero-copy">
          <p className="hero-kicker"><span className="kicker-pixels" aria-hidden="true"><i /><i /><i /><i /></span>{shop.label(business.name)} · {shop.label(business.location)}</p>
          <h1 id="hero-title"><Headline text={shop.label(hero.title)} /></h1>
          <p className="hero-text">{shop.label(hero.description)}</p>
          <div className="hero-actions">
            <a className="button primary" href="#products-list">{t.explore}<ArrowDown size={17} aria-hidden="true" /></a>
            <button className="button secondary latest-action" type="button" onClick={() => clear(true)}>{t.latest}<ArrowRight size={16} className="rtl-mirror" aria-hidden="true" /></button>
          </div>
        </div>
        <div className="hero-visual">
          <span className="px px-blue" aria-hidden="true" /><span className="px px-purple" aria-hidden="true" />
          <span className="px px-mint" aria-hidden="true" /><span className="px px-orange" aria-hidden="true" />
          <Photo className="hero-image" src={hero.image} alt={shop.label(hero.alt)} eager />
          {heroPick && <Link className="hero-pick" to={'/products/' + heroPick.slug}>
            <Photo src={heroPick.images[0]} alt="" />
            <span><small>{t.featured}</small><strong>{shop.label(heroPick.name)}</strong><PriceTag product={heroPick} shop={shop} /></span>
          </Link>}
        </div>
      </div>
    </section>

    <section className="collections shell" aria-labelledby="collections-title">
      <div className="section-head"><h2 id="collections-title">{t.categories}</h2><span className="section-count">{products.length} {t.products}</span></div>
      <div className="collection-grid">{collections.map((item, index) => {
        const Icon = icons[item.icon] ?? LayoutGrid;
        return <Link key={item.id} className={'collection tint-' + tints[index % tints.length]} to={'/?category=' + item.id} onClick={(event) => pickCategory(event, item.id)}>
          <span className="collection-copy"><span className="collection-icon"><Icon size={20} aria-hidden="true" /></span>
            <strong>{shop.label(item.name)}</strong></span>
          <span className="collection-count">{item.count}<span className="sr-only"> {t.products}</span></span>
          <Photo src={item.cover.images[0]} alt="" />
        </Link>;
      })}</div>
    </section>

    {lead && <section className="picks" aria-labelledby="picks-title">
      <div className="shell">
        <div className="section-head"><h2 id="picks-title">{t.featured}</h2></div>
        <div className="picks-grid">
          <article className="spotlight">
            <Link to={'/products/' + lead.slug} className="spotlight-media" aria-label={shop.label(lead.name)}><Photo src={lead.images[0]} alt={shop.label(lead.name)} /></Link>
            <div className="spotlight-copy">
              <p className="product-label">{shop.brandName(lead.brandId)}</p>
              <h3><Link to={'/products/' + lead.slug}>{shop.label(lead.name)}</Link></h3>
              <p className="muted">{shop.label(lead.summary)}</p>
              {lead.highlights?.length > 0 && <ul className="quick-specs">{lead.highlights.slice(0, 3).map((item) => <li key={item.en}>{shop.label(item)}</li>)}</ul>}
              <p className="spotlight-price"><PriceTag product={lead} shop={shop} /></p>
              <Link className="button primary" to={'/products/' + lead.slug}>{t.details}<ArrowRight size={16} className="rtl-mirror" aria-hidden="true" /></Link>
            </div>
          </article>
          {picks.map((product) => <ProductCard product={product} key={product.id} shop={shop} />)}
        </div>
      </div>
    </section>}

    {promotions.length > 0 && <section className="offers" aria-labelledby="offers-title">
      <div className="shell">
        <div className="offers-head"><BadgePercent size={30} aria-hidden="true" /><h2 id="offers-title">{t.offers}</h2></div>
        <div className="offers-list" tabIndex={0} role="group" aria-labelledby="offers-title">{promotions.map((offer) => {
          const name = shop.label(offer.name);
          const price = displayPrice(offer);
          return <Link key={offer.id} className="offer" to={'/products/' + offer.slug}>
            <Photo src={offer.images[0]} alt={name} /><span className="offer-copy"><span className="sale-tag">{t.save} <bdi>{shop.price(discount(price, offer.originalPrice))}</bdi></span>
              <strong>{name}</strong><span className="offer-prices"><strong><bdi>{shop.price(price)}</bdi></strong> <del><bdi>{shop.price(offer.originalPrice)}</bdi></del></span>
            </span>
          </Link>;
        })}</div>
      </div>
    </section>}

    <section className="benefits shell" aria-label={t.support}>
      <ul>{benefits.map((item) => {
        const Icon = item.Icon;
        return <li key={item.key}><Icon size={22} aria-hidden="true" /><span><strong>{item.title}</strong>{item.text}</span></li>;
      })}</ul>
    </section>

    <div className="shell catalog-content" id="products-list">
      <div className="section-head"><h2>{t.all}</h2></div>
      <nav className="categories" tabIndex={0} aria-label={t.categories}>
        {firstCategories.map(({ id, name, icon }) => {
          const Icon = id ? icons[icon] ?? LayoutGrid : Grid2X2;
          return <button type="button" className="category" aria-pressed={filters.category === id} key={id}
            onClick={() => shop.browse({ category: id, q: query }, true)}><Icon size={17} aria-hidden="true" /><span>{id ? shop.label(name) : t.all}</span></button>;
        })}
      </nav>
      <div className="catalog-layout">
        <aside className="filter-sidebar"><Filters shop={shop} filters={filters} change={change} clear={() => clear()} /></aside>
        <section aria-labelledby="results-title" className="results">
          <div className="results-bar">
            <h2 id="results-title" tabIndex={-1} aria-live="polite"><span>{matches.length}</span> {t.products}</h2>
            <div className="desktop-sort"><Sort shop={shop} value={filters.sort} change={change} /></div>
            <div className="mobile-tools">
              <button type="button" className="button secondary" onClick={() => setFilterOpen(true)}><SlidersHorizontal size={16} aria-hidden="true" />{t.filterSort}{count > 0 && ' (' + count + ')'}</button>
              <div className="view-switch">
                <button className="icon-button" type="button" aria-label={t.listView} aria-pressed={list} onClick={() => setList(true)}><List size={18} aria-hidden="true" /></button>
                <button className="icon-button" type="button" aria-label={t.gridView} aria-pressed={!list} onClick={() => setList(false)}><Grid2X2 size={17} aria-hidden="true" /></button>
              </div>
            </div>
          </div>
          {!!chips.length && <div className="filter-chips">{chips.map((chip) =>
            <button type="button" key={chip.key} onClick={chip.clear} aria-label={t.remove + ': ' + chip.text}>{chip.text}<X size={12} aria-hidden="true" /></button>)}</div>}
          {matches.length ? <div className={'product-grid' + (list ? ' list-view' : '')}>{matches.slice(0, pageSize).map((product) =>
            <ProductCard product={product} key={product.id} shop={shop} />)}</div> :
            <div className="empty-state"><h3>{t.empty}</h3><p>{t.emptyHint}</p><button type="button" className="button primary" onClick={() => clear()}>{t.clear}</button></div>}
          {matches.length > pageSize && <div className="load-more"><button type="button" className="button secondary"
            onClick={() => setLimit({ key: limitKey, count: pageSize + settings.pageSize })}>{t.more}</button></div>}
        </section>
      </div>
    </div>

    <section className="final-cta" aria-labelledby="cta-title">
      <div className="shell cta-inner">
        <div><h2 id="cta-title"><Headline text={shop.label(hero.title)} /></h2><p>{shop.label(business.metadata.description)}</p></div>
        <div className="cta-actions">
          <a className="button primary" href="#products-list">{t.explore}<ArrowRight size={16} className="rtl-mirror" aria-hidden="true" /></a>
          {shop.features.inquiry && <button type="button" className="button light" onClick={() => shop.openPanel('cart')}><MessageCircle size={17} aria-hidden="true" />{t.submit}</button>}
          <a className="text-link" href="#contact">{t.contact}</a>
        </div>
      </div>
    </section>

    {filterOpen && <Dialog title={t.filterSort} t={t} onClose={() => setFilterOpen(false)}>
      <Filters shop={shop} filters={filters} change={change} clear={() => clear()} mobile />
      <div className="drawer-actions"><button type="button" className="button primary" onClick={() => setFilterOpen(false)}>{t.results} · {matches.length}</button></div>
    </Dialog>}
  </>;
}
