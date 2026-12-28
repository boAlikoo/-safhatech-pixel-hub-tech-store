import { Link } from 'react-router-dom';
import { ArrowRight, Plus } from 'lucide-react';
import { Availability, Favorite, Photo } from './Common.jsx';
import { defaultVariant, displayPrice, discount } from '../utils/catalog.js';

export default function ProductCard({ product, shop, feature = false }) {
  const { t } = shop;
  const name = shop.label(product.name);
  const price = displayPrice(product);
  const variant = defaultVariant(product);
  const url = '/products/' + product.slug;
  const hasChoices = Boolean(product.variants?.length);
  const reduction = discount(price, product.originalPrice);
  const status = variant?.availability ?? product.availability;
  // Colour swatches come from any option group whose values define a swatch.
  const swatches = product.options?.flatMap((group) => group.values.filter((value) => value.swatch)) ?? [];
  // The first two highlights give a quick spec line under the name.
  const quickSpecs = product.highlights?.slice(0, 2) ?? [];
  // "From" is shown only when options change the price and the shown price is the lowest one.
  const variantPrices = (product.variants ?? []).map((item) => item.price).filter(Number.isFinite);
  const startsFrom = price !== null && new Set(variantPrices).size > 1 && price === Math.min(...variantPrices);
  return <article className={'product-card' + (feature ? ' feature' : '')}>
    <div className="product-media">
      <Link to={url} aria-label={name} className={product.images[1] ? 'media-link has-alt' : 'media-link'}>
        <Photo src={product.images[0]} alt={name} />
        {product.images[1] && <Photo className="alt-photo" src={product.images[1]} alt="" />}
      </Link>
      {reduction > 0 && <span className="sale-flag">{t.save} <bdi>{shop.price(reduction)}</bdi></span>}
      <Favorite product={product} shop={shop} />
    </div>
    <div className="product-copy">
      <p className="product-label">{shop.brandName(product.brandId)}</p>
      <h3 className="product-name"><Link to={url}>{name}</Link></h3>
      {quickSpecs.length > 0
        ? <ul className="quick-specs">{quickSpecs.map((item) => <li key={item.en}>{shop.label(item)}</li>)}</ul>
        : <p className="product-spec">{shop.label(product.summary)}</p>}
      <div className="card-meta">
        {swatches.length > 0 && <span className="card-swatches" aria-label={swatches.map((value) => shop.label(value.label)).join(', ')} role="img">
          {swatches.map((value) => <span key={value.id} style={{ backgroundColor: value.swatch }} />)}</span>}
        {status !== 'in-stock' && <Availability status={status} t={t} />}
      </div>
      <div className="card-footer">
        <div className="card-price">{startsFrom && <small>{t.from}</small>}
          {price === null ? <span>{t.ask}</span> : <bdi>{shop.price(price)}</bdi>}
          {reduction > 0 && <del><bdi>{shop.price(product.originalPrice)}</bdi></del>}</div>
        {shop.features.inquiry && (hasChoices
          ? <Link className="card-add" to={url} aria-label={t.configuration + ': ' + name}><ArrowRight size={17} className="rtl-mirror" aria-hidden="true" /><span>{t.configuration}</span></Link>
          : <button className="card-add" type="button" aria-label={t.add + ': ' + name}
            onClick={() => shop.add(product, null, 1)}><Plus size={17} aria-hidden="true" /><span>{t.add}</span></button>)}
      </div>
    </div>
  </article>;
}
