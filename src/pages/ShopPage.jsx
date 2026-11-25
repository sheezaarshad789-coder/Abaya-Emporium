import { useEffect, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, Heart } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import {
  CATEGORIES,
  categoryPath,
  filterProducts,
  getCategory,
  priceSummary,
} from '../data/catalog';
import ProductCard from '../components/ProductCard';

const HERO_MODEL_IMAGE = '/images/daily wear aba 1.jpg';

const CATEGORY_TILES = [
  { name: 'Dresses', subcategory: 'occasion-wear-abayas', image: '/images/occasion-abaya-blush-satin-cape.jpg' },
  { name: 'Abayas', subcategory: 'daily-wear-abayas', image: '/images/daily wear aba 3.jpg' },
  { name: 'Hijabs', subcategory: 'georgette', image: '/images/georgette-dusty-pink.jpg' },
  { name: 'Niqabs', subcategory: 'saudi-niqabs', image: '/images/saudi-niqab-v-shape.jpg' },
  { name: 'Accessories', subcategory: 'hijab-magnets', image: '/images/hijab-magnets-matte-pastel.jpg' },
  { name: 'Prayer Wear', subcategory: 'one-piece-prayer-abayas', image: '/images/daily wear aba 12.jpg' },
];

const TESTIMONIALS = [
  { quote: 'The quality is incredible and the styles are timeless. ABAYA EMPORIUM is my go-to for everything.', name: 'Sophia L.' },
  { quote: 'Beautiful pieces, fast shipping, and amazing customer service. Highly recommend.', name: 'Jessica M.' },
  { quote: 'I feel so confident in every piece. The fit and finishing are lovely.', name: 'Ava T.' },
];

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const category = searchParams.get('category') || 'all';
  const subcategory = searchParams.get('subcategory') || 'all';
  const query = searchParams.get('q') || '';
  const sort = searchParams.get('sort') || 'featured';

  useEffect(() => {
    if (!searchParams.has('category') && !searchParams.has('subcategory')) return;

    const frame = window.requestAnimationFrame(() => {
      document.getElementById('catalog')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [searchParams]);

  const startingPrice = useMemo(
    () => {
      const prices = PRODUCTS.map((product) => priceSummary(product).min).filter(Number.isFinite);
      return prices.length ? Math.min(...prices) : 0;
    },
    [PRODUCTS]
  );

  const activeCategory = category === 'all' ? null : getCategory(category);
  const visibleProducts = useMemo(() => {
    const filtered = filterProducts(PRODUCTS, {
      category,
      subcategory,
      query,
    });
    return filtered.sort((a, b) => {
      if (sort === 'price-asc') return priceSummary(a).min - priceSummary(b).min;
      if (sort === 'price-desc') return priceSummary(b).min - priceSummary(a).min;
      return 0;
    });
  }, [PRODUCTS, category, subcategory, query, sort]);

  const subcategoryGroups =
    activeCategory != null
      ? [activeCategory]
      : CATEGORIES;

  return (
    <main>
      <section className="hero-editorial">
        <div
          className="hero-photo-layer"
          style={{ backgroundImage: `url(${HERO_MODEL_IMAGE})` }}
          aria-hidden="true"
        />
        <div className="hero-scrim" aria-hidden="true" />

        <div className="container hero-editorial-inner">
          <div className="hero-copy">
            <span className="hero-tag">
              Starting from PKR {startingPrice.toLocaleString()}
            </span>
            <h1>
              Timeless Modesty.
              <br />
              Modern Grace.
            </h1>
            <p>
              Abayas, jilbabs, hijabs, prayer wear, and the small pieces that finish a modest wardrobe.
            </p>
            <div className="hero-actions">
              <button
                type="button"
                className="btn-hero-dark"
                onClick={() => {
                  updateParam('category', 'abayas');
                  document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                SHOP ABAYAS
              </button>
              <a href="#catalog" className="btn-hero-ghost">
                EXPLORE COLLECTIONS <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="container category-showcase" aria-label="Shop by category">
        {CATEGORY_TILES.map((item) => (
          <Link
            key={item.name}
            to={categoryPath(
              CATEGORIES.find((category) =>
                category.subcategories.some((sub) => sub.id === item.subcategory)
              )?.id,
              item.subcategory
            )}
            className="category-tile"
          >
            <div className="category-image">
              <img src={item.image} alt={item.name} loading="lazy" />
            </div>
            <span>{item.name}</span>
          </Link>
        ))}
      </section>

      <section className="container storefront-section new-arrivals-section">
        <div className="section-intro">
          <span className="section-kicker">JUST LANDED</span>
          <h2>New Arrivals</h2>
          <p>Fresh styles just in. Be the first to shop our latest drops.</p>
          <Link className="text-button" to={categoryPath('abayas')}>SHOP ALL <ArrowRight size={15} /></Link>
        </div>
        <div className="arrival-grid">
          {PRODUCTS.slice(0, 4).map((product) => (
            <div className="arrival-card" key={product.id}>
              <Link to={`/product/${product.slug}`} className="arrival-image">
                <img src={product.images[0]} alt={product.title} loading="lazy" />
                <span className="arrival-heart" aria-hidden="true"><Heart size={15} /></span>
              </Link>
              <Link to={`/product/${product.slug}`} className="arrival-name">{product.title}</Link>
              <span className="arrival-price">PKR {priceSummary(product).min.toLocaleString()}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="container promo-grid">
        <Link
          className="promo-card promo-large"
          to={categoryPath('abayas', 'occasion-wear-abayas')}
        >
          <img src="/images/occasion-abaya-sage-embroidered.jpg" alt="Summer occasion edit" loading="lazy" />
          <div className="promo-copy light">
            <span>NEW SEASON</span>
            <h2>Occasion<br />Elegance</h2>
            <p>Graceful layers for every celebration.</p>
            <b>SHOP NOW <ArrowRight size={14} /></b>
          </div>
        </Link>
        <Link
          className="promo-card"
          to={categoryPath('hijabs-stoles')}
        >
          <img src="/images/georgette-dusty-pink.jpg" alt="Hijab accessory edit" loading="lazy" />
          <div className="promo-copy">
            <span>THE FINISHING TOUCH</span>
            <h2>Hijab Edit</h2>
            <p>Soft shades and effortless finishing pieces.</p>
            <b>SHOP HIJABS <ArrowRight size={14} /></b>
          </div>
        </Link>
      </section>

      <section className="container testimonials-section">
        <h2>What Our Customers Say</h2>
        <div className="testimonial-grid">
          {TESTIMONIALS.map((item) => (
            <article className="testimonial" key={item.name}>
              <div className="stars" aria-label="5 out of 5 stars">★★★★★</div>
              <p>“{item.quote}”</p>
              <div className="testimonial-author">
                <span>{item.name.charAt(0)}</span>
                <strong>{item.name}</strong>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="container social-section">
        <h2>Follow Us @abayaemporium</h2>
        <div className="social-grid">
          {[
            '/images/daily wear aba 5.jpg',
            '/images/occasion-abaya-blush-satin-cape.jpg',
            '/images/hijab-magnets-matte-pastel.jpg',
            '/images/daily wear aba 8.jpg',
            '/images/georgette-dusty-pink.jpg',
            '/images/occasion-abaya-burgundy-floral.jpg',
          ].map((image, index) => (
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" key={image}>
              <img src={image} alt={`Abaya Emporium style ${index + 1}`} loading="lazy" />
            </a>
          ))}
        </div>
      </section>

      <section className="container newsletter-section">
        <div className="newsletter-mark">✉</div>
        <div className="newsletter-copy">
          <h2>Join ABAYA EMPORIUM</h2>
          <p>Subscribe for early access to new arrivals, exclusive offers, and style inspiration.</p>
        </div>
        <form className="newsletter-form" onSubmit={(event) => event.preventDefault()}>
          <input type="email" placeholder="Enter your email" aria-label="Email address" />
          <button type="submit">SUBSCRIBE</button>
        </form>
      </section>

      <section id="catalog" className="container">
        {activeCategory && (
          <div className="subcat-row" aria-label={`${activeCategory.name} subcategories`}>
            <Link
              to={categoryPath(activeCategory.id)}
              className={subcategory === 'all' ? 'active' : ''}
            >
              All {activeCategory.name}
            </Link>
            {activeCategory.subcategories.map((sub) => (
              <Link
                key={sub.id}
                to={categoryPath(activeCategory.id, sub.id)}
                className={subcategory === sub.id ? 'active' : ''}
              >
                {sub.name}
              </Link>
            ))}
          </div>
        )}

        <p className="catalog-count">
          {visibleProducts.length} {visibleProducts.length === 1 ? 'piece' : 'pieces'}
          {activeCategory ? ` in ${activeCategory.name}` : ''}
        </p>

        {visibleProducts.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 20px' }}>
            <h3 style={{ marginBottom: '8px' }}>No products available</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '18px' }}>
              The product catalog is currently empty.
            </p>
          </div>
        ) : (
          <div className="product-grid">
            {visibleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
