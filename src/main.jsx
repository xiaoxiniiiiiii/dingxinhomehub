import React, { useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowRight, Check, ChevronDown, Heart, Menu, Minus, Plus, Search, ShoppingBag, ShieldCheck, Truck, X } from 'lucide-react'
import './styles.css'
import './admin.css'

const categories = [
  { name: 'Living', image: '/images/home-2.png', copy: 'Soft silhouettes for slow evenings.' },
  { name: 'Dining', image: '/images/home-3.png', copy: 'Gather well, keep it simple.' },
  { name: 'Bedroom', image: '/images/home-4.png', copy: 'Rest in considered layers.' },
  { name: 'Outdoor', image: '/images/home-5.png', copy: 'The room beyond your walls.' },
]

const products = [
  ['Moss modular lounge chair', 'Living', 680, '/images/home-2.png', 'Bouclé / Oak'],
  ['Arc travertine coffee table', 'Living', 920, '/images/home-1.png', 'Travertine / Walnut'],
  ['Lowline linen sofa', 'Living', 980, '/images/home-2.png', 'Linen / Ash'],
  ['Halo paper floor lamp', 'Living', 340, '/images/home-1.png', 'Rice paper / Oak'],
  ['Tactile walnut dining table', 'Dining', 860, '/images/home-3.png', 'Walnut / Oil finish'],
  ['Form dining chair set', 'Dining', 520, '/images/home-3.png', 'Ash / Linen'],
  ['Contour sideboard', 'Dining', 760, '/images/home-3.png', 'Walnut / Brass'],
  ['Hand-thrown tableware set', 'Dining', 320, '/images/home-3.png', 'Stoneware / 12 pc'],
  ['Cloud linen bed', 'Bedroom', 940, '/images/home-4.png', 'Oak / Washed linen'],
  ['Quiet bedside table', 'Bedroom', 360, '/images/home-4.png', 'Oak / Natural oil'],
  ['Softline duvet set', 'Bedroom', 420, '/images/home-4.png', 'Linen / Oat'],
  ['Orb bedside light', 'Bedroom', 310, '/images/home-4.png', 'Ceramic / Linen'],
  ['Terrace woven lounge set', 'Outdoor', 980, '/images/home-5.png', 'Rattan / Canvas'],
  ['Stone garden table', 'Outdoor', 540, '/images/home-5.png', 'Stone / Powder coat'],
  ['Coast outdoor cushion set', 'Outdoor', 330, '/images/home-5.png', 'Sunbrella / 4 pc'],
  ['Olive planter pair', 'Outdoor', 390, '/images/home-5.png', 'Terracotta / 2 pc'],
  ['Pebble boucle ottoman', 'Living', 380, '/images/home-2.png', 'Bouclé / Oak'],
  ['Sculptural nesting tables', 'Living', 450, '/images/home-1.png', 'Oak / Stone'],
  ['Loom accent cushion set', 'Living', 315, '/images/home-2.png', 'Linen / 3 pc'],
  ['Cove wool area rug', 'Living', 790, '/images/home-2.png', 'Wool / Hand tufted'],
  ['Lumen ceramic table lamp', 'Living', 360, '/images/home-1.png', 'Ceramic / Cotton'],
  ['Nook reading side table', 'Living', 390, '/images/home-1.png', 'Walnut / Oak'],
  ['Gather oak bench', 'Dining', 470, '/images/home-3.png', 'Oak / Natural oil'],
  ['Ripple glass carafe set', 'Dining', 305, '/images/home-3.png', 'Glass / 2 pc'],
  ['Cove dining pendant', 'Dining', 610, '/images/home-3.png', 'Aluminium / Linen'],
  ['Woven placemat set', 'Dining', 315, '/images/home-3.png', 'Jute / 6 pc'],
  ['Still serving console', 'Dining', 880, '/images/home-3.png', 'Oak / Travertine'],
  ['Mara linen napkin set', 'Dining', 300, '/images/home-3.png', 'Linen / 6 pc'],
  ['Linen bolster pair', 'Bedroom', 315, '/images/home-4.png', 'Linen / 2 pc'],
  ['Arch oak dressing mirror', 'Bedroom', 590, '/images/home-4.png', 'Oak / Glass'],
  ['Dune wool throw', 'Bedroom', 340, '/images/home-4.png', 'Wool / Oat'],
  ['Nest storage trunk', 'Bedroom', 470, '/images/home-4.png', 'Oak / Cane'],
  ['Lullaby linen curtain set', 'Bedroom', 560, '/images/home-4.png', 'Linen / 2 panels'],
  ['Aster wool headboard cushion', 'Bedroom', 330, '/images/home-4.png', 'Wool / Linen'],
  ['Breeze outdoor daybed', 'Outdoor', 960, '/images/home-5.png', 'Teak / Canvas'],
  ['Terra low planter trio', 'Outdoor', 350, '/images/home-5.png', 'Terracotta / 3 pc'],
  ['Field outdoor lantern', 'Outdoor', 320, '/images/home-5.png', 'Aluminium / Glass'],
  ['Weave sun lounger', 'Outdoor', 760, '/images/home-5.png', 'Teak / Canvas'],
  ['Courtyard serving cart', 'Outdoor', 690, '/images/home-5.png', 'Powder coat / Oak'],
  ['Sunset outdoor throw', 'Outdoor', 310, '/images/home-5.png', 'Recycled fibre / Oat'],
  ['Walnut open-shelf cabinet', 'Living', 740, '/images/product-41.png', 'Walnut / Oak'],
  ['Round pedestal dining table', 'Dining', 890, '/images/product-42.png', 'Oak / Natural oil'],
  ['Linen storage bench', 'Bedroom', 430, '/images/product-43.png', 'Linen / Oak'],
  ['Woven terrace armchair', 'Outdoor', 520, '/images/product-44.png', 'Rattan / Oat cushion'],
]

const catalogImages = [
  ...Array.from({ length: 37 }, (_, index) => `/images/product-${String(index + 1).padStart(2, '0')}.png`),
  'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=85',
  'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=900&q=85',
  'https://images.unsplash.com/photo-1549497538-303791108f95?auto=format&fit=crop&w=900&q=85',
  '/images/product-41.png', '/images/product-42.png', '/images/product-43.png', '/images/product-44.png',
]
products.forEach((product, index) => { product[3] = catalogImages[index] })
categories.forEach((category, index) => { category.image = catalogImages[[0, 10, 20, 30][index]] })

const policies = {
  payment: ['Payment', 'We accept PayPal, Visa and major credit cards. Orders are processed securely through the selected payment gateway. Prices are shown in USD and charged at checkout.'],
  returns: ['Returns & refunds', 'If your order arrives damaged or is not right for your space, contact us within 14 days of delivery. Approved returns must be unused, safely packed and in original condition. Refunds are issued to the original payment method after inspection.'],
  cancellation: ['Cancellation policy', 'Cancellation requests are accepted before dispatch. Once an order has shipped, our returns process applies. Custom, made-to-order and final-sale items cannot be cancelled.'],
  shipping: ['Shipping policy', 'Orders are carefully packed and dispatched from our Hong Kong operation. Estimated delivery windows are shown at checkout and may vary by destination, customs and product size.'],
  tracking: ['Order tracking', 'When your order leaves our warehouse, we will email the carrier and tracking number to the address used at checkout.'],
  terms: ['Terms of Service', 'These terms cover your use of the Dingxin website, product purchases, account responsibilities, pricing, payment, shipping, returns, intellectual property, privacy, liability, dispute resolution and updates to these terms. Please contact us if you need the complete 17-part legal version for your jurisdiction.'],
  privacy: ['Privacy policy', 'We use order and contact information only to process purchases, provide support, improve our store and meet legal obligations. We do not sell personal information. Contact us to request access, correction or deletion where applicable.'],
  dmca: ['DMCA', 'Dingxin respects intellectual property rights. To report a good-faith copyright concern, email dingxinguojimaoyi@outlook.com with the work, location, your contact details and a statement of ownership or authorization.'],
}

function App() {
  const [cart, setCart] = useState([])
  const [cartOpen, setCartOpen] = useState(false)
  const [activeCategory, setActiveCategory] = useState('All')
  const [searchOpen, setSearchOpen] = useState(false)
  const [page, setPage] = useState(window.location.pathname === '/admin' ? 'admin' : 'home')
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [selectedCategory, setSelectedCategory] = useState('Living')
  const [notice, setNotice] = useState('')

  const filtered = useMemo(() => activeCategory === 'All' ? products : products.filter(p => p[1] === activeCategory), [activeCategory])
  const total = cart.reduce((sum, item) => sum + item[2] * item.qty, 0)
  const itemCount = cart.reduce((sum, item) => sum + item.qty, 0)

  const addToCart = (product, direct = false) => {
    setCart(items => {
      const existing = items.find(item => item[0] === product[0])
      return existing ? items.map(item => item[0] === product[0] ? { ...item, qty: item.qty + 1 } : item) : [...items, { ...product, qty: 1 }]
    })
    if (direct) setPage('checkout')
    else setCartOpen(true)
  }
  const updateQty = (name, delta) => setCart(items => items.map(item => item[0] === name ? { ...item, qty: Math.max(0, item.qty + delta) } : item).filter(item => item.qty))
  const showNotice = (message) => { setNotice(message); window.setTimeout(() => setNotice(''), 2600) }

  const goHome = () => { setPage('home'); window.scrollTo({ top: 0, behavior: 'smooth' }) }
  return <div className="app">
    <div className="announcement">Complimentary delivery on orders over $750 <span>•</span> Thoughtful objects, made to last</div>
    <header className="site-header">
      <button className="icon-button mobile-menu" aria-label="Open menu"><Menu size={19} /></button>
      <button className="wordmark" onClick={goHome}>DINGXIN<span> / HOME</span></button>
      <nav className="main-nav">
        <button onClick={goHome}>Shop</button><button onClick={() => { setSelectedCategory('Living'); setPage('category'); window.scrollTo({ top: 0 }) }}>Living</button><button onClick={() => { setSelectedCategory('Dining'); setPage('category'); window.scrollTo({ top: 0 }) }}>Dining</button><button onClick={() => { setSelectedCategory('Bedroom'); setPage('category'); window.scrollTo({ top: 0 }) }}>Bedroom</button><button onClick={() => { setSelectedCategory('Outdoor'); setPage('category'); window.scrollTo({ top: 0 }) }}>Outdoor</button>
      </nav>
      <div className="header-actions">
        <button className="icon-button" onClick={() => setSearchOpen(!searchOpen)} aria-label="Search"><Search size={18} /></button>
        <button className="bag-button" onClick={() => setCartOpen(true)}><ShoppingBag size={18} /><span>{itemCount}</span></button>
      </div>
    </header>
    {searchOpen && <div className="search-bar"><Search size={18} /><input autoFocus placeholder="Search considered objects" onChange={e => {}} /><button onClick={() => setSearchOpen(false)}><X size={18} /></button></div>}

    {page === 'admin' ? <AdminPage onBack={goHome} /> : page === 'checkout' ? <Checkout cart={cart} total={total} onBack={goHome} onPay={() => showNotice('Payment gateway placeholder ready for your PayPal / card credentials.')} /> : page === 'product' && selectedProduct ? <ProductPage product={selectedProduct} onBack={goHome} onAdd={addToCart} /> : page === 'category' ? <CategoryPage category={selectedCategory} onBack={goHome} onView={product => { setSelectedProduct(product); setPage('product'); window.scrollTo({ top: 0 }) }} onAdd={addToCart} /> : page !== 'home' ? <PolicyPage type={page} onBack={goHome} /> : <>
      <main>
        <section className="hero"><div className="hero-copy"><p className="eyebrow">A quieter way to live</p><h1>Objects with<br /><i>intention.</i></h1><p className="hero-text">Furniture and home pieces with a point of view — made to become part of your everyday.</p><button className="primary-button" onClick={() => document.getElementById('collection').scrollIntoView({ behavior: 'smooth' })}>Explore the collection <ArrowRight size={16} /></button></div><div className="hero-media"><img src="/images/home-1.png" alt="Warmly lit lounge chair in a calm home interior" /><span>01 / 05</span></div></section>
        <section className="promise-strip"><div><Truck size={20} /><span><b>Careful delivery</b> White-glove options available</span></div><div><ShieldCheck size={20} /><span><b>Designed to endure</b> Honest materials, considered forms</span></div><div><Check size={20} /><span><b>Easy returns</b> 14 days to decide</span></div></section>
        <section className="category-section"><div className="section-heading"><div><p className="eyebrow">Find your place</p><h2>Shop by room</h2></div><button className="text-button" onClick={() => { setActiveCategory('All'); document.getElementById('collection').scrollIntoView({ behavior: 'smooth' }) }}>View all <ArrowRight size={16} /></button></div><div className="category-grid">{categories.map((cat, i) => <button className="category-card" key={cat.name} onClick={() => { setSelectedCategory(cat.name); setPage('category'); window.scrollTo({ top: 0 }) }}><img src={cat.image} alt={cat.name} /><span className="category-index">0{i + 1}</span><div><h3>{cat.name}</h3><p>{cat.copy}</p></div><ArrowRight size={17} /></button>)}</div></section>
        <section className="collection-section" id="collection"><div className="section-heading collection-heading"><div><p className="eyebrow">The collection</p><h2>Well-made, well-lived</h2></div><div className="filter-row">{['All', 'Living', 'Dining', 'Bedroom', 'Outdoor'].map(cat => <button key={cat} className={activeCategory === cat ? 'active' : ''} onClick={() => setActiveCategory(cat)}>{cat}</button>)}</div></div><div className="product-grid">{filtered.map(product => <ProductCard key={product[0]} product={product} onAdd={addToCart} onView={() => { setSelectedProduct(product); setPage('product'); window.scrollTo({ top: 0 }) }} />)}</div></section>
        <section className="story-section"><div className="story-image"><img src="/images/home-4.png" alt="Textured bedroom with oak furniture" /></div><div className="story-copy"><p className="eyebrow">The Dingxin edit</p><h2>Less, but<br /><i>better.</i></h2><p>We believe the things around us shape the way we feel. That is why every piece is selected for material honesty, lasting comfort and a little bit of quiet joy.</p><button className="text-button" onClick={() => setPage('about')}>Our point of view <ArrowRight size={16} /></button></div></section>
      </main>
      <Footer setPage={setPage} />
    </>}
    {cartOpen && <CartDrawer cart={cart} total={total} onClose={() => setCartOpen(false)} onQty={updateQty} onCheckout={() => { setCartOpen(false); setPage('checkout') }} />}
    {notice && <div className="toast">{notice}</div>}
  </div>
}

function ProductCard({ product, onAdd, onView }) { return <article className="product-card"><button className="product-image" onClick={onView}><img src={product[3]} alt={product[0]} /><span className="heart-button" aria-label="Add to wishlist"><Heart size={17} /></span><span className="product-label">New edit</span></button><button className="product-info product-info-button" onClick={onView}><div><h3>{product[0]}</h3><p>{product[4]}</p></div><strong>${product[2].toLocaleString()}</strong></button><div className="product-buttons"><button className="add-button" onClick={() => onAdd(product)}>Add to Cart</button><button className="buy-button" onClick={() => onAdd(product, true)}>Buy Now - ${product[2].toLocaleString()}</button></div></article> }

function CategoryPage({ category, onBack, onView, onAdd }) {
  const categoryProducts = products.filter(product => product[1] === category)
  const categoryInfo = categories.find(item => item.name === category)
  return <><main className="category-page"><button className="back-link" onClick={onBack}>← Back to shop</button><div className="category-page-hero"><div><p className="eyebrow">Dingxin / {category}</p><h1>{category}</h1><p>{categoryInfo?.copy} A considered edit of furniture and objects for a home that feels like yours.</p></div><img src={categoryInfo?.image} alt={`${category} furniture`} /></div><div className="category-page-heading"><div><p className="eyebrow">{categoryProducts.length} pieces</p><h2>Furniture for {category.toLowerCase()}</h2></div><span>Made to be lived with.</span></div><div className="product-grid">{categoryProducts.map(product => <ProductCard key={product[0]} product={product} onAdd={onAdd} onView={() => onView(product)} />)}</div></main><Footer setPage={onBack} /></>
}

function ProductPage({ product, onBack, onAdd }) { return <main className="product-page"><button className="back-link" onClick={onBack}>← Back to collection</button><div className="product-detail"><div className="product-detail-image"><img src={product[3]} alt={product[0]} /></div><div className="product-detail-copy"><p className="eyebrow">{product[1]} / New edit</p><h1>{product[0]}</h1><strong className="detail-price">${product[2].toLocaleString()} USD</strong><p className="detail-material">{product[4]}</p><p className="detail-description">A considered piece for everyday rooms. Designed with calm proportions, honest materials and the kind of tactile finish that becomes better with time.</p><div className="detail-notes"><span>Made for everyday living</span><span>Careful delivery available</span><span>14-day returns</span></div><div className="detail-actions"><button className="add-button" onClick={() => onAdd(product)}>Add to Cart</button><button className="buy-button" onClick={() => onAdd(product, true)}>Buy Now - ${product[2].toLocaleString()}</button></div></div></div></main> }

function CartDrawer({ cart, total, onClose, onQty, onCheckout }) { return <div className="drawer-backdrop" onClick={onClose}><aside className="cart-drawer" onClick={e => e.stopPropagation()}><div className="drawer-head"><div><p className="eyebrow">Your selection</p><h2>Shopping bag <span>({cart.reduce((s, i) => s + i.qty, 0)})</span></h2></div><button className="icon-button" onClick={onClose}><X size={20} /></button></div>{cart.length ? <><div className="cart-items">{cart.map(item => <div className="cart-item" key={item[0]}><img src={item[3]} alt="" /><div><h3>{item[0]}</h3><p>${item[2].toLocaleString()}</p><div className="qty"><button onClick={() => onQty(item[0], -1)}><Minus size={13} /></button><span>{item.qty}</span><button onClick={() => onQty(item[0], 1)}><Plus size={13} /></button></div></div></div>)}</div><div className="drawer-bottom"><div className="subtotal"><span>Subtotal</span><strong>${total.toLocaleString()}</strong></div><p>Shipping and taxes calculated at checkout.</p><button className="primary-button full" onClick={onCheckout}>Continue to checkout <ArrowRight size={16} /></button><button className="continue-shopping" onClick={onClose}>Continue shopping</button></div></> : <div className="empty-cart"><ShoppingBag size={32} /><p>Your bag is waiting for something beautiful.</p><button className="text-button" onClick={onClose}>Keep browsing <ArrowRight size={16} /></button></div>}</aside></div> }

function Checkout({ cart, total, onBack, onPay }) { return <><header className="checkout-header"><button className="wordmark" onClick={onBack}>DINGXIN<span> / HOME</span></button><span>Secure checkout <ShieldCheck size={16} /></span></header><main className="checkout"><button className="back-link" onClick={onBack}>← Back to shop</button><div className="checkout-grid"><div><p className="eyebrow">Almost yours</p><h1>Complete your order.</h1><div className="checkout-form"><h3>Contact information</h3><input placeholder="Email address" /><h3>Delivery address</h3><div className="two-col"><input placeholder="First name" /><input placeholder="Last name" /></div><input placeholder="Address" /><div className="two-col"><input placeholder="City" /><input placeholder="Postal code" /></div><select defaultValue="HK"><option value="HK">Hong Kong</option><option value="US">United States</option><option value="GB">United Kingdom</option></select><h3>Payment</h3><div className="payment-options"><div className="payment-option selected"><span className="radio" /> Card <span className="payment-icons">VISA <b>MC</b></span></div><div className="payment-option"><span className="radio" /> <b className="paypal">PayPal</b></div></div><p className="secure-note"><ShieldCheck size={15} /> Encrypted and secure payment. Your details are protected.</p><button className="primary-button full" onClick={onPay}>Pay ${total.toLocaleString()} <ArrowRight size={16} /></button></div></div><div className="order-summary"><p className="eyebrow">Order summary</p>{cart.length ? cart.map(item => <div className="summary-item" key={item[0]}><img src={item[3]} alt="" /><div><span>{item[0]}</span><small>Qty {item.qty}</small></div><strong>${(item[2] * item.qty).toLocaleString()}</strong></div>) : <p>Your bag is empty.</p>}<div className="summary-total"><span>Total</span><strong>${total.toLocaleString()} USD</strong></div><p className="tax-note">Taxes and final shipping are confirmed based on destination.</p></div></div></main></> }

function AdminPage({ onBack }) {
  const [loggedIn, setLoggedIn] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const login = e => { e.preventDefault(); if (email === 'admin@dingxinhub.com' && password === 'DingxinHome!2026') setLoggedIn(true) }
  if (!loggedIn) return <main className="admin-login"><button className="back-link" onClick={onBack}>← Back to shop</button><div className="admin-card"><p className="eyebrow">Dingxin commerce admin</p><h1>Welcome back.</h1><p>Demo management access for the storefront.</p><form onSubmit={login}><input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} /><input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} /><button className="primary-button full">Sign in <ArrowRight size={16} /></button></form><small>Demo account: admin@dingxinhub.com / DingxinHome!2026</small></div></main>
  return <main className="admin-dashboard"><div className="admin-nav"><button className="wordmark">DINGXIN<span> / ADMIN</span></button><button onClick={onBack}>View storefront <ArrowRight size={16} /></button></div><div className="admin-heading"><div><p className="eyebrow">Monday, 15 August 2026</p><h1>Good morning.</h1></div><button className="primary-button">Add product <Plus size={16} /></button></div><div className="stat-grid"><div><span>Net sales</span><strong>$12,840</strong><small>+18.6% this month</small></div><div><span>Open orders</span><strong>24</strong><small>8 need dispatch</small></div><div><span>Products</span><strong>64</strong><small>4 categories</small></div><div><span>Conversion</span><strong>3.8%</strong><small>+0.4% this month</small></div></div><div className="admin-panels"><section><div className="panel-head"><h3>Recent orders</h3><button>View all</button></div>{[['#DX-1048','Sophie Martin','$1,420','Paid'],['#DX-1047','Noah Williams','$680','Processing'],['#DX-1046','Olivia Chen','$2,140','Shipped'],['#DX-1045','James Taylor','$940','Paid']].map(order => <div className="order-row" key={order[0]}><span>{order[0]}</span><span>{order[1]}</span><strong>{order[2]}</strong><em className={order[3].toLowerCase()}>{order[3]}</em></div>)}</section><section><div className="panel-head"><h3>Quick links</h3></div><button className="admin-link">Manage products <ArrowRight size={16} /></button><button className="admin-link">Edit policies <ArrowRight size={16} /></button><button className="admin-link">Payment settings <ArrowRight size={16} /></button><button className="admin-link">Shipping zones <ArrowRight size={16} /></button></section></div></main>
}

function PolicyPage({ type, onBack }) { const [title, body] = policies[type] || policies.terms; const termsParts = ['Acceptance of terms', 'Eligibility', 'Account information', 'Product descriptions', 'Pricing and availability', 'Orders', 'Payment', 'Shipping and delivery', 'Returns and refunds', 'Cancellations', 'Intellectual property', 'User content', 'Privacy', 'Disclaimers', 'Limitation of liability', 'Indemnity', 'Changes and governing law']; return <><main className="policy-page"><button className="back-link" onClick={onBack}>← Back to shop</button><p className="eyebrow">Dingxin International Trade Limited</p><h1>{title}</h1>{type === 'terms' ? <div className="terms-list">{termsParts.map((part, i) => <section key={part}><span>0{i + 1}</span><div><h3>{part}</h3><p>{i === 6 ? policies.payment[1] : i === 8 ? policies.returns[1] : i === 7 ? policies.shipping[1] : body}</p></div></section>)}</div> : <><div className="policy-body"><p>{body}</p><p>For support, contact <a href="mailto:dingxinguojimaoyi@outlook.com">dingxinguojimaoyi@outlook.com</a>.</p></div><section className="terms-appendix"><p className="eyebrow">Terms of Service / applies to this policy</p><h2>17 parts of our service terms</h2><div className="terms-list compact">{termsParts.map((part, i) => <section key={part}><span>0{i + 1}</span><div><h3>{part}</h3><p>{i === 6 ? policies.payment[1] : i === 8 ? policies.returns[1] : i === 7 ? policies.shipping[1] : 'These terms describe the responsibilities, limits and conditions that apply when you browse, purchase from or communicate with Dingxin.'}</p></div></section>)}</div></section></>}</main><Footer setPage={() => {}} /></> }

function Footer({ setPage }) { return <footer className="site-footer"><div className="footer-top"><div className="footer-brand"><button className="wordmark" onClick={() => setPage('home')}>DINGXIN<span> / HOME</span></button><p>Thoughtful pieces for a more considered home.</p><div className="newsletter"><input placeholder="Your email address" /><button aria-label="Subscribe"><ArrowRight size={16} /></button></div></div><div className="footer-col"><h4>Shop</h4><button onClick={() => setPage('home')}>Living</button><button onClick={() => setPage('home')}>Dining</button><button onClick={() => setPage('home')}>Bedroom</button><button onClick={() => setPage('home')}>Outdoor</button></div><div className="footer-col"><h4>Help</h4><button onClick={() => setPage('shipping')}>Shipping policy</button><button onClick={() => setPage('tracking')}>Order tracking</button><button onClick={() => setPage('returns')}>Returns & refunds</button><button onClick={() => setPage('cancellation')}>Cancellation policy</button></div><div className="footer-col"><h4>Legal</h4><button onClick={() => setPage('terms')}>Terms of Service</button><button onClick={() => setPage('privacy')}>Privacy policy</button><button onClick={() => setPage('dmca')}>DMCA</button><button onClick={() => setPage('payment')}>Payment</button></div><div className="footer-contact"><h4>Contact</h4><p>鼎芯國際貿易有限公司</p><p>Room 902, 9/F, Max Share Centre,<br />371 King's Road, North Point,<br />Hong‑Kong</p><a href="mailto:dingxinguojimaoyi@outlook.com">dingxinguojimaoyi@outlook.com</a></div></div><div className="footer-bottom"><span>© 2026 鼎芯國際貿易有限公司. All rights reserved.</span><span>Company registration no.: add your official number before launch.</span><span>Pay securely with <b>VISA</b> <b>MC</b> <b>PayPal</b></span></div></footer> }

createRoot(document.getElementById('root')).render(<App />)
