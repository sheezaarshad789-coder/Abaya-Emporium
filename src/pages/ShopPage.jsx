import { useEffect, useMemo } from 'react';
import { Link, useLocation, useParams, useSearchParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import {
  CATEGORIES,
  categoryPath,
  filterProducts,
  getCategory,
  priceSummary,
} from '../data/catalog';
import ProductCard from '../components/ProductCard';

const HERO_MODEL_IMAGE = '/images/hero-image.webp';

const CATEGORY_TILES = [
  { name: 'Abayas', subcategory: 'daily-wear-abayas', image: '/images/black-aba-3.webp' },
  { name: 'Jilbabs', subcategory: 'saudi-jilbabs', image: '/images/saudi-jilbab-olive-double-layer.webp' },
  { name: 'Niqabs', subcategory: 'saudi-niqabs', image: '/images/saudi-niqab-chestnut.webp' },
  { name: 'Hijabs', subcategory: 'georgette', image: '/images/georgette-dusty-pink.webp' },
  { name: '1-Piece Prayer Abayas', subcategory: 'one-piece-prayer-abayas', image: '/images/prayer-chader-1.webp' },
  { name: 'Accessories', subcategory: 'hijab-magnets', image: '/images/hijab-magnets-matte-pastel.webp' },
];

const TESTIMONIALS = [
  { quote: 'Fabric aur finishing bohat achi hai. Abaya bilkul pictures jaisi nikli aur fit bhi perfect tha.', name: 'Ayesha Khan' },
  { quote: 'Delivery Lahore mein bohat jaldi mili aur packaging bhi excellent thi. Highly recommended!', name: 'Hira Malik' },
  { quote: 'Har piece elegant aur comfortable hai. Customer service ka response bhi bohat achha tha.', name: 'Fatima Noor' },
];

export default function ShopPage() {
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const { categoryId } = useParams();

  const category = categoryId || searchParams.get('category') || 'all';
  const subcategory = searchParams.get('subcategory') || 'all';
  const query = searchParams.get('q') || '';
  const sort = searchParams.get('sort') || 'featured';
  const isHome = location.pathname === '/' && category === 'all' && !query;
  const isSearchPage = location.pathname === '/search' || Boolean(query);

  useEffect(() => {
    if (isHome) return;

    const frame = window.requestAnimationFrame(() => {
      document.getElementById('catalog')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [location.pathname, location.search, isHome]);

  const newArrivalIds = [
    'daily-wear-abaya-01',
    'daily-wear-abaya-02',
    'daily-wear-abaya-03',
    'daily-wear-abaya-04',
  ];
  const newArrivals = newArrivalIds
    .map((id) => PRODUCTS.find((product) => product.id === id))
    .filter(Boolean);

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
  }, [category, subcategory, query, sort]);

  return (
    <main>
      {isHome && (
        <>
      <section className="hero-editorial">
        <svg className="hero-clip-defs" aria-hidden="true" focusable="false">
          <defs>
            <clipPath id="hero-photo-wave" clipPathUnits="objectBoundingBox">
              <path d="M .18 0 C .17 .11 .1 .2 .09 .31 C .08 .42 .08 .51 .12 .6 C .17 .69 .26 .73 .29 .82 C .32 .91 .25 .97 .25 1 L 1 1 L 1 0 Z" />
            </clipPath>
          </defs>
        </svg>
        <div
          className="hero-photo-layer"
          style={{ backgroundImage: `url(${HERO_MODEL_IMAGE})` }}
          aria-hidden="true"
        />
        <div className="hero-scrim" aria-hidden="true" />

        <div className="container hero-editorial-inner">
          <div className="hero-copy">
            <h1>
              Timeless Modesty.
              <br />
              Modern Grace.
            </h1>
            <p>
              Abayas, jilbabs, hijabs, prayer wear, and the small pieces that finish a modest wardrobe.
            </p>
            <div className="hero-actions">
              <Link className="btn-hero-dark" to={categoryPath('abayas')}>
                SHOP ABAYAS
              </Link>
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

      <section className="container new-arrivals-section" aria-labelledby="new-arrivals-heading">
        <div className="section-intro">
          <span className="section-kicker">JUST LANDED</span>
          <h2 id="new-arrivals-heading">New Arrivals</h2>
          <p>Fresh styles just in. Be the first to shop our latest drops.</p>
          <Link className="text-button" to={categoryPath('abayas')}>
            SHOP ALL <ArrowRight size={14} />
          </Link>
        </div>
        <div className="arrival-grid">
          {newArrivals.map((product) => (
            <article className="arrival-card" key={product.id}>
              <Link to={`/product/${product.slug}`} className="arrival-image">
                <img src={product.images[0]} alt={product.title} loading="lazy" />
              </Link>
              <Link to={`/product/${product.slug}`} className="arrival-name">
                {product.title}
              </Link>
              <span className="arrival-price">
                PKR {priceSummary(product).min.toLocaleString()}
              </span>
            </article>
          ))}
        </div>
      </section>

      <section className="container promo-grid">
        <Link
          className="promo-card promo-large"
          to={categoryPath('abayas', 'occasion-wear-abayas')}
        >
          <img src="/images/occasion-abaya-sage-embroidered.webp" alt="Summer occasion edit" loading="lazy" />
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
          <img src="/images/georgette-dusty-pink.webp" alt="Hijab accessory edit" loading="lazy" />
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
            '/images/daily-wear-aba-5.webp',
            '/images/occasion-abaya-blush-satin-cape.webp',
            '/images/hijab-magnets-matte-pastel.webp',
            '/images/daily-wear-aba-8.webp',
            '/images/georgette-dusty-pink.webp',
            '/images/occasion-abaya-burgundy-floral.webp',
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
        </>
      )}

      {!isHome && (
        <section id="catalog" className="container">
          <div className="listing-heading">
            <span className="section-kicker">{isSearchPage ? 'SEARCH' : 'COLLECTION'}</span>
            <h1>{activeCategory?.name || (isSearchPage ? 'Search Results' : 'All Products')}</h1>
          </div>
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
                Try another category or search term.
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
      )}
    </main>
  );
}
