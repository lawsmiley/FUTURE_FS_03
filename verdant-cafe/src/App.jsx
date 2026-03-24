import { useState, useEffect, useRef, useCallback } from 'react';

/* ═══════════════════════════════════════════════════════════════
   VERDANT & CO. CAFÉ — Single-File React Website
   ═══════════════════════════════════════════════════════════════ */

// ─── CSS injection ────────────────────────────────────────────
const GLOBAL_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700;900&family=DM+Sans:wght@300;400;500;600&display=swap');

:root {
  --lime-cream:#d9ed92;--light-green:#b5e48c;--soft-green:#99d98c;
  --emerald:#76c893;--ocean-mist:#52b69a;--tropical-teal:#34a0a4;
  --bondi-blue:#168aad;--cerulean:#1a759f;--baltic-blue:#1e6091;
  --yale-blue:#184e77;
  --bg:#f7fbe9;--bg-alt:#ebf7e8;--surface:#ffffff;
  --surface-tint:#e3f4e9;--border:#c8e9d3;
  --text-dark:#0f2f47;--text-body:#1f4b3e;--text-muted:#52b69a;
  --accent-1:#34a0a4;--accent-2:#168aad;--accent-deep:#184e77;
  --accent-light:#76c893;
  --hero-grad:linear-gradient(135deg,#184e77 0%,#1a759f 30%,#34a0a4 60%,#52b69a 85%,#76c893 100%);
  --card-shadow:0 4px 24px rgba(26,117,159,0.10);
  --card-shadow-hover:0 8px 40px rgba(26,117,159,0.22);
}
*{box-sizing:border-box;margin:0;padding:0;scroll-behavior:smooth;}
body{background:var(--bg);color:var(--text-body);font-family:'DM Sans',sans-serif;}
h1,h2,h3,h4,h5{font-family:'Playfair Display',serif;}

/* nav link underline */
.nav-link{position:relative;text-decoration:none;color:var(--text-body);font-family:'DM Sans',sans-serif;font-weight:500;font-size:15px;transition:color .3s;}
.nav-link:hover{color:var(--tropical-teal);}
.nav-link::after{content:'';position:absolute;bottom:-4px;left:0;width:0;height:2px;background:var(--tropical-teal);transition:width .3s;}
.nav-link:hover::after{width:100%;}

/* floating animation */
@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}
@keyframes floatDelay{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}

/* pulse ring */
@keyframes pulse-ring{0%{box-shadow:0 0 0 0 rgba(37,211,102,.5)}70%{box-shadow:0 0 0 14px rgba(37,211,102,0)}100%{box-shadow:0 0 0 0 rgba(37,211,102,0)}}

/* reveal */
.reveal{opacity:0;transform:translateY(30px);transition:opacity .6s ease,transform .6s ease;}
.reveal.visible{opacity:1;transform:translateY(0);}

/* scrollbar */
::-webkit-scrollbar{height:6px;width:6px;}
::-webkit-scrollbar-thumb{background:var(--ocean-mist);border-radius:10px;}
::-webkit-scrollbar-track{background:var(--surface-tint);}

/* mobile nav */
@media(max-width:768px){
  .desktop-nav{display:none!important;}
  .mobile-toggle{display:flex!important;}
}
@media(min-width:769px){
  .mobile-toggle{display:none!important;}
  .mobile-overlay{display:none!important;}
}
`;

// ─── DATA ─────────────────────────────────────────────────────
const NAV_LINKS = ['Home','Menu','Our Story','Gallery','Testimonials','Visit Us'];

const DRINKS = [
  { emoji:'🧊', name:'Cold Brew Float', desc:'Cold brew over vanilla soft-serve', price:'₹220' },
  { emoji:'🌿', name:'Turmeric Oat Latte', desc:'House-made turmeric blend, oat milk', price:'₹180' },
  { emoji:'☕', name:'Pour Over Single Origin', desc:'Rotating farm-direct beans', price:'₹210' },
  { emoji:'🍵', name:'Matcha Mist Lemonade', desc:'Ceremonial matcha + fresh lime', price:'₹190' },
  { emoji:'☕', name:'Classic Espresso', desc:'Rich, full-bodied shot', price:'₹120' },
  { emoji:'🫖', name:'Filter Kaapi', desc:'Authentic South Indian brew', price:'₹90' },
];

const FOOD = [
  { emoji:'🥑', name:'Avocado Toast Deluxe', desc:'Multigrain, poached egg, microgreens', price:'₹280' },
  { emoji:'🥗', name:'Garden Buddha Bowl', desc:'Quinoa, roasted veg, tahini drizzle', price:'₹320' },
  { emoji:'🍅', name:'Pesto Bruschetta', desc:'Homemade basil pesto, cherry tomato', price:'₹240' },
  { emoji:'🥞', name:'Banana Walnut Pancakes', desc:'Stack of 3, maple syrup, berry compote', price:'₹260' },
  { emoji:'🧆', name:'Mezze Plate', desc:'Hummus, falafel, pita, cucumber salad', price:'₹350' },
];

const BAKES = [
  { emoji:'🍌', name:'Brown Butter Banana Bread', desc:'Rich, nutty, perfectly moist', price:'₹140' },
  { emoji:'🥐', name:'Cardamom Knot', desc:'Fragrant, flaky, house-made', price:'₹110' },
  { emoji:'🧁', name:'Lemon Poppy Muffin', desc:'Bright citrus with crunchy poppy seeds', price:'₹95' },
];

const TESTIMONIALS = [
  { quote:'"Verdant & Co. is my second home. The cold brew float is absolutely unmatched in Bangalore."', name:'Rohit M.', role:'UX Designer' },
  { quote:'"I\'ve been coming here every Saturday for a year. The garden seating is magical on a cool morning."', name:'Sneha P.', role:'Architect' },
  { quote:'"Finally a café that takes both coffee and food seriously. The Buddha Bowl is a masterpiece."', name:'Arjun T.', role:'Freelancer' },
  { quote:'"The turmeric oat latte changed my mornings. Calm, cozy, consistently great."', name:'Meera I.', role:'Startup Founder' },
];

const GALLERY = [
  { emoji:'🌿', label:'Lush Indoor Plant Wall', grad:'linear-gradient(135deg,#d9ed92,#b5e48c)', dark:false },
  { emoji:'☕', label:'Barista Pouring Latte Art', grad:'linear-gradient(135deg,#52b69a,#34a0a4)', dark:false },
  { emoji:'🥗', label:'Buddha Bowl Overhead Shot', grad:'linear-gradient(135deg,#76c893,#52b69a)', dark:false },
  { emoji:'🪴', label:'Sunlit Garden Seating', grad:'linear-gradient(135deg,#1a759f,#184e77)', dark:true },
  { emoji:'📚', label:'Corner Reading Nook', grad:'linear-gradient(135deg,#99d98c,#76c893)', dark:false },
  { emoji:'🎵', label:'Live Acoustic Evening', grad:'linear-gradient(135deg,#168aad,#1a759f)', dark:true },
];

// ─── SCROLL REVEAL HOOK ──────────────────────────────────────
function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { el.classList.add('visible'); obs.unobserve(el); }
    }, { threshold: 0.12 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

// ─── COUNTUP HOOK ─────────────────────────────────────────────
function useCountUp(end, duration = 1600) {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        const steps = 40;
        const inc = end / steps;
        let cur = 0;
        const timer = setInterval(() => {
          cur += inc;
          if (cur >= end) { setVal(end); clearInterval(timer); }
          else setVal(Math.round(cur * 10) / 10);
        }, duration / steps);
      }
    }, { threshold: 0.3 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [end, duration]);
  return [ref, val];
}

// ─── SECTION WRAPPER ──────────────────────────────────────────
function Section({ id, children, style }) {
  const ref = useReveal();
  return <section ref={ref} id={id} className="reveal" style={{ padding:'80px 24px', maxWidth:1200, margin:'0 auto', ...style }}>{children}</section>;
}

/* ═══════════════════════════════════════════════════════════════
   APP COMPONENT
   ═══════════════════════════════════════════════════════════════ */
export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);
  const [menuTab, setMenuTab] = useState(0);
  const [formSent, setFormSent] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [form, setForm] = useState({ name:'', email:'', phone:'', message:'' });

  // inject global CSS
  useEffect(() => {
    const s = document.createElement('style');
    s.textContent = GLOBAL_CSS;
    document.head.appendChild(s);
    return () => s.remove();
  }, []);

  // scroll listener
  useEffect(() => {
    const h = () => { setScrolled(window.scrollY > 80); setShowTop(window.scrollY > 400); };
    window.addEventListener('scroll', h, { passive: true });
    return () => window.removeEventListener('scroll', h);
  }, []);

  const scrollTo = useCallback((id) => {
    document.getElementById(id)?.scrollIntoView({ behavior:'smooth' });
    setMobileNav(false);
  }, []);

  const sectionMap = { 'Home':'hero','Menu':'menu','Our Story':'story','Gallery':'gallery','Testimonials':'testimonials','Visit Us':'visit' };

  const handleSubmit = (e) => { e.preventDefault(); setFormSent(true); };

  const menuData = [DRINKS, FOOD, BAKES];
  const tabLabels = ['Drinks','Food','Bakes'];

  /* ─── STYLES ──────────────────────────────────────────────── */
  const s = {
    // nav
    nav: {
      position:'fixed', top:0, left:0, right:0, zIndex:1000,
      background: scrolled ? 'rgba(255,255,255,0.97)' : 'transparent',
      borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
      backdropFilter: scrolled ? 'blur(12px)' : 'none',
      boxShadow: scrolled ? '0 2px 20px rgba(26,117,159,0.08)' : 'none',
      transition: 'all .4s ease',
      padding:'0 32px', height:70, display:'flex', alignItems:'center', justifyContent:'space-between',
    },
    logo: { fontFamily:"'Playfair Display',serif", fontWeight:700, fontSize:22, color:'var(--accent-deep)', cursor:'pointer', display:'flex', alignItems:'center', gap:8 },
    ctaBtn: {
      background:'var(--hero-grad)', color:'#fff', border:'none', borderRadius:100,
      padding:'10px 26px', fontFamily:"'DM Sans',sans-serif", fontWeight:600, fontSize:14,
      cursor:'pointer', transition:'all .3s', boxShadow:'0 4px 16px rgba(26,117,159,0.18)',
    },
    // hero
    hero: {
      minHeight:'100vh', display:'flex', flexWrap:'wrap', position:'relative', overflow:'hidden',
    },
    heroLeft: {
      flex:'1 1 60%', background:'var(--hero-grad)', display:'flex', flexDirection:'column',
      justifyContent:'center', padding:'120px 60px 80px', minWidth:320, position:'relative',
    },
    heroRight: {
      flex:'1 1 40%', display:'flex', alignItems:'center', justifyContent:'center',
      background:'var(--bg)', position:'relative', minHeight:400, minWidth:300, overflow:'hidden',
    },
    // stats
    statsBar: {
      display:'flex', flexWrap:'wrap', justifyContent:'center', alignItems:'center',
      background:'var(--tropical-teal)', padding:'28px 24px', gap:0,
    },
    // menu card
    menuCard: {
      background:'var(--surface)', borderRadius:20, boxShadow:'var(--card-shadow)',
      overflow:'hidden', cursor:'pointer', transition:'all .3s',
    },
    // story
    storySection: { display:'flex', flexWrap:'wrap', gap:48, alignItems:'center' },
    // gallery card
    galleryCard: {
      borderRadius:24, display:'flex', flexDirection:'column', alignItems:'center',
      justifyContent:'center', cursor:'pointer', transition:'all .3s', overflow:'hidden',
    },
    // testimonial card
    testCard: {
      background:'#fff', borderRadius:20, padding:'32px 28px', minWidth:300, maxWidth:340,
      flexShrink:0, borderLeft:'4px solid var(--emerald)', boxShadow:'var(--card-shadow)',
    },
    // visit card
    visitCard: {
      background:'var(--surface)', borderRadius:20, boxShadow:'var(--card-shadow)',
      padding:24, marginBottom:18,
    },
    // footer
    footer: {
      background:'var(--yale-blue)', color:'#fff', padding:'60px 24px 0',
    },
    // input
    input: {
      width:'100%', padding:'12px 16px', borderRadius:14, border:'1px solid var(--border)',
      fontFamily:"'DM Sans',sans-serif", fontSize:15, outline:'none', transition:'border .3s',
      background:'var(--bg)',
    },
  };

  /* ═══════════════════════════════════════════════════════════
     RENDER
     ═══════════════════════════════════════════════════════════ */
  return (
    <>
      {/* ─── 1. NAVBAR ─────────────────────────────────────── */}
      <nav style={s.nav}>
        <div style={s.logo} onClick={() => scrollTo('hero')}>
          <span style={{ fontSize:28 }}>🌿</span> Verdant &amp; Co.
        </div>

        {/* desktop */}
        <div className="desktop-nav" style={{ display:'flex', alignItems:'center', gap:28 }}>
          {NAV_LINKS.map(l => (
            <a key={l} className="nav-link" href="#" onClick={(e) => { e.preventDefault(); scrollTo(sectionMap[l]); }}
              style={{ color: scrolled ? 'var(--text-body)' : (l === 'Home' ? 'var(--text-body)' : 'var(--text-body)') }}>
              {l}
            </a>
          ))}
          <button style={s.ctaBtn} onMouseEnter={e => e.currentTarget.style.transform='translateY(-2px)'}
            onMouseLeave={e => e.currentTarget.style.transform='translateY(0)'}
            onClick={() => scrollTo('visit')}>
            Reserve a Table
          </button>
        </div>

        {/* mobile toggle */}
        <button className="mobile-toggle" onClick={() => setMobileNav(!mobileNav)}
          style={{ display:'none', background:'none', border:'none', fontSize:28, cursor:'pointer', color: scrolled ? 'var(--accent-deep)' : 'var(--accent-deep)', zIndex:1100 }}>
          {mobileNav ? '✕' : '☰'}
        </button>
      </nav>

      {/* ─── MOBILE OVERLAY ─────────────────────────────────── */}
      {mobileNav && (
        <div className="mobile-overlay" style={{
          position:'fixed', inset:0, zIndex:1050, background:'var(--yale-blue)',
          display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:32,
          animation:'slideDown .35s cubic-bezier(0.4,0,0.2,1)',
        }}>
          <style>{`@keyframes slideDown{from{transform:translateY(-100%);opacity:0}to{transform:translateY(0);opacity:1}}`}</style>
          {NAV_LINKS.map(l => (
            <a key={l} href="#" onClick={(e) => { e.preventDefault(); scrollTo(sectionMap[l]); }}
              style={{ color:'#fff', fontFamily:"'Playfair Display',serif", fontSize:28, textDecoration:'none', fontWeight:600, transition:'opacity .3s' }}>
              {l}
            </a>
          ))}
          <button style={{ ...s.ctaBtn, marginTop:16, fontSize:16, padding:'14px 36px' }} onClick={() => { scrollTo('visit'); }}>
            Reserve a Table
          </button>
        </div>
      )}

      {/* ─── 2. HERO ───────────────────────────────────────── */}
      <div id="hero" style={s.hero}>
        {/* Left */}
        <div style={s.heroLeft}>
          <h1 style={{ fontFamily:"'Playfair Display',serif", fontWeight:900, fontSize:'clamp(36px,5vw,64px)', color:'#fff', lineHeight:1.15, marginBottom:20 }}>
            A Quiet Corner<br/>Worth Finding.
          </h1>
          <p style={{ fontFamily:"'DM Sans',sans-serif", fontWeight:300, fontSize:'clamp(16px,1.8vw,20px)', color:'rgba(255,255,255,0.82)', maxWidth:480, lineHeight:1.7, marginBottom:32 }}>
            Specialty coffee, honest food, and a garden that feels like an escape — right in Indiranagar.
          </p>
          <div style={{ display:'flex', flexWrap:'wrap', gap:14, marginBottom:32 }}>
            <button onClick={() => scrollTo('menu')}
              style={{ background:'#fff', color:'var(--accent-deep)', border:'none', borderRadius:100, padding:'14px 32px', fontFamily:"'DM Sans',sans-serif", fontWeight:600, fontSize:15, cursor:'pointer', transition:'all .3s', boxShadow:'0 4px 20px rgba(0,0,0,0.12)' }}
              onMouseEnter={e => e.currentTarget.style.transform='translateY(-2px)'} onMouseLeave={e => e.currentTarget.style.transform='translateY(0)'}>
              Explore Menu
            </button>
            <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer"
              style={{ background:'transparent', color:'#fff', border:'2px solid rgba(255,255,255,0.6)', borderRadius:100, padding:'12px 32px', fontFamily:"'DM Sans',sans-serif", fontWeight:600, fontSize:15, cursor:'pointer', textDecoration:'none', transition:'all .3s', display:'inline-flex', alignItems:'center' }}
              onMouseEnter={e => { e.currentTarget.style.background='rgba(255,255,255,0.15)'; }} onMouseLeave={e => { e.currentTarget.style.background='transparent'; }}>
              Get Directions
            </a>
          </div>
          {/* rating */}
          <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:20 }}>
            <span style={{ background:'rgba(255,255,255,0.18)', padding:'6px 16px', borderRadius:100, color:'#fff', fontSize:14, fontWeight:500 }}>
              ⭐ 4.9 — <span style={{ fontWeight:300 }}>320+ happy customers</span>
            </span>
          </div>
          {/* local badge */}
          <div style={{ position:'absolute', bottom:30, left:60, background:'var(--lime-cream)', color:'var(--tropical-teal)', padding:'8px 20px', borderRadius:100, fontSize:13, fontWeight:600, animation:'float 3s ease-in-out infinite' }}>
            🌱 100% Local Sourcing
          </div>
        </div>

        {/* Right */}
        <div style={s.heroRight}>
          {/* decorative circles */}
          <div style={{ position:'absolute', width:260, height:260, borderRadius:'50%', background:'var(--emerald)', opacity:0.18, top:'15%', right:'10%' }} />
          <div style={{ position:'absolute', width:180, height:180, borderRadius:'50%', background:'var(--ocean-mist)', opacity:0.22, bottom:'20%', left:'8%' }} />
          <div style={{ position:'absolute', width:120, height:120, borderRadius:'50%', background:'var(--soft-green)', opacity:0.25, top:'50%', right:'35%' }} />
          <div style={{ position:'absolute', width:80, height:80, borderRadius:'50%', background:'var(--lime-cream)', opacity:0.35, top:'25%', left:'25%' }} />
          <div style={{ position:'absolute', width:200, height:200, borderRadius:'50%', background:'var(--tropical-teal)', opacity:0.1, bottom:'10%', right:'25%' }} />

          {/* floating info cards */}
          <div style={{ position:'absolute', top:'22%', right:'12%', background:'#fff', borderRadius:20, padding:'20px 26px', boxShadow:'var(--card-shadow)', borderLeft:'4px solid var(--tropical-teal)', animation:'float 3s ease-in-out infinite', zIndex:2, maxWidth:200 }}>
            <div style={{ fontSize:28, marginBottom:6 }}>☕</div>
            <div style={{ fontFamily:"'Playfair Display',serif", fontWeight:700, color:'var(--accent-deep)', fontSize:16 }}>Specialty Beans</div>
            <div style={{ fontSize:13, color:'var(--text-muted)', marginTop:4 }}>Direct from local farms</div>
          </div>
          <div style={{ position:'absolute', bottom:'18%', left:'14%', background:'#fff', borderRadius:20, padding:'20px 26px', boxShadow:'var(--card-shadow)', borderLeft:'4px solid var(--tropical-teal)', animation:'float 3s ease-in-out infinite 1.5s', zIndex:2, maxWidth:200 }}>
            <div style={{ fontSize:28, marginBottom:6 }}>🕗</div>
            <div style={{ fontFamily:"'Playfair Display',serif", fontWeight:700, color:'var(--accent-deep)', fontSize:16 }}>Open Daily</div>
            <div style={{ fontSize:13, color:'var(--text-muted)', marginTop:4 }}>7:30 AM – 9:00 PM</div>
          </div>
        </div>
      </div>

      {/* ─── 3. STATS BAR ──────────────────────────────────── */}
      <StatsBar />

      {/* ─── 4. MENU ───────────────────────────────────────── */}
      <Section id="menu">
        <div style={{ textAlign:'center', marginBottom:48 }}>
          <h2 style={{ fontFamily:"'Playfair Display',serif", fontWeight:700, fontSize:'clamp(28px,4vw,42px)', color:'var(--accent-deep)', marginBottom:10 }}>Our Menu</h2>
          <p style={{ color:'var(--text-muted)', fontSize:16, fontWeight:300 }}>Made with local ingredients, brewed with care</p>
        </div>
        {/* tab bar */}
        <div style={{ display:'flex', justifyContent:'center', gap:12, marginBottom:40, flexWrap:'wrap' }}>
          {tabLabels.map((t, i) => (
            <button key={t} onClick={() => setMenuTab(i)}
              style={{
                background: menuTab === i ? 'var(--hero-grad)' : 'var(--surface)',
                color: menuTab === i ? '#fff' : 'var(--text-muted)',
                border: menuTab === i ? 'none' : '1px solid var(--border)',
                borderRadius:100, padding:'10px 30px', fontFamily:"'DM Sans',sans-serif", fontWeight:600,
                fontSize:15, cursor:'pointer', transition:'all .3s',
                boxShadow: menuTab === i ? '0 4px 16px rgba(26,117,159,0.18)' : 'none',
              }}>
              {t}
            </button>
          ))}
        </div>
        {/* card grid */}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(300px,1fr))', gap:24 }}>
          {menuData[menuTab].map((item, i) => (
            <MenuCard key={item.name + menuTab} item={item} delay={i * 0.08} />
          ))}
        </div>
      </Section>

      {/* ─── 5. OUR STORY ──────────────────────────────────── */}
      <Section id="story" style={{ background:'var(--bg)' }}>
        <div style={s.storySection}>
          {/* left */}
          <div style={{ flex:'1 1 54%', minWidth:300 }}>
            <span style={{ display:'inline-block', background:'var(--surface-tint)', color:'var(--tropical-teal)', padding:'6px 18px', borderRadius:100, fontSize:13, fontWeight:600, marginBottom:20 }}>🌿 Our Story</span>
            <h2 style={{ fontFamily:"'Playfair Display',serif", fontWeight:700, fontSize:'clamp(26px,3.5vw,38px)', color:'var(--accent-deep)', lineHeight:1.25, marginBottom:20 }}>
              Born From a Love of Good Coffee &amp; Slow Mornings
            </h2>
            <p style={{ lineHeight:1.8, marginBottom:16, fontSize:15, color:'var(--text-body)' }}>
              Verdant &amp; Co. was started by two friends who believed great coffee and a calm green corner could change someone's whole day. What began as weekend pop-ups in a small Indiranagar apartment grew into a full-fledged café by 2021.
            </p>
            <p style={{ lineHeight:1.8, marginBottom:28, fontSize:15, color:'var(--text-body)' }}>
              Every item on our menu is sourced from local farms within 200 km of Bengaluru. We work directly with growers, bakers, and artisans to bring you food that's honest, fresh, and full of flavour.
            </p>
            {/* value chips */}
            <div style={{ display:'flex', flexWrap:'wrap', gap:10, marginBottom:32 }}>
              {['🌱 Local Sourcing','♻️ Zero Waste Kitchen','🤝 Community First'].map(c => (
                <span key={c} style={{ border:'1px solid var(--emerald)', color:'var(--ocean-mist)', borderRadius:100, padding:'6px 14px', fontSize:13, fontWeight:500 }}>{c}</span>
              ))}
            </div>
            {/* founder quote */}
            <blockquote style={{ borderLeft:'4px solid var(--tropical-teal)', paddingLeft:20, fontFamily:"'Playfair Display',serif", fontStyle:'italic', color:'var(--cerulean)', fontSize:17, lineHeight:1.7 }}>
              "We didn't open a café. We built a neighborhood living room."
              <br/><span style={{ fontFamily:"'DM Sans',sans-serif", fontStyle:'normal', fontWeight:600, fontSize:14, color:'var(--text-muted)', marginTop:8, display:'inline-block' }}>— Kavya Reddy, Founder</span>
            </blockquote>
          </div>
          {/* right — decorative cards */}
          <div style={{ flex:'1 1 38%', minWidth:280, display:'flex', justifyContent:'center', alignItems:'center', position:'relative', minHeight:380 }}>
            {[
              { bg:'var(--lime-cream)', text:'Est. 2021', rot:-6, top:0, left:20 },
              { bg:'var(--surface-tint)', text:'42 Indiranagar', rot:3, top:60, left:60 },
              { bg:'rgba(82,182,154,0.15)', text:'♥ 320+ Regulars', rot:-2, top:130, left:30 },
            ].map((c, i) => (
              <div key={i} style={{
                position:'absolute', top:c.top, left:c.left, transform:`rotate(${c.rot}deg)`,
                background:c.bg, borderRadius:24, padding:'36px 40px', boxShadow:'var(--card-shadow)',
                fontFamily:"'Playfair Display',serif", fontWeight:700, fontSize:20, color:'var(--accent-deep)',
                width:220, textAlign:'center', transition:'transform .3s',
              }}>
                {c.text}
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ─── 6. GALLERY ────────────────────────────────────── */}
      <section id="gallery" style={{ background:'var(--bg-alt)', padding:'80px 24px' }}>
        <div className="reveal" ref={null} style={{ maxWidth:1200, margin:'0 auto' }}>
          <GallerySection />
        </div>
      </section>

      {/* ─── 7. TESTIMONIALS ───────────────────────────────── */}
      <TestimonialsSection />

      {/* ─── 8. VISIT US ───────────────────────────────────── */}
      <Section id="visit">
        <h2 style={{ fontFamily:"'Playfair Display',serif", fontWeight:700, fontSize:'clamp(28px,4vw,42px)', color:'var(--accent-deep)', textAlign:'center', marginBottom:48 }}>Visit Us</h2>
        <div style={{ display:'flex', flexWrap:'wrap', gap:32 }}>
          {/* left — info cards */}
          <div style={{ flex:'1 1 48%', minWidth:300 }}>
            {/* address */}
            <div style={{ ...s.visitCard, borderTop:'3px solid var(--tropical-teal)' }}>
              <h4 style={{ fontSize:18, color:'var(--accent-deep)', marginBottom:8 }}>📍 Address</h4>
              <p style={{ fontSize:14, lineHeight:1.7, marginBottom:14 }}>42, 12th Main Road, Indiranagar<br/>Bengaluru – 560038</p>
              <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer"
                style={{ display:'inline-block', background:'var(--bondi-blue)', color:'#fff', padding:'10px 22px', borderRadius:100, fontSize:13, fontWeight:600, textDecoration:'none', transition:'all .3s' }}>
                Open in Google Maps
              </a>
            </div>
            {/* hours */}
            <div style={{ ...s.visitCard, borderTop:'3px solid var(--emerald)' }}>
              <h4 style={{ fontSize:18, color:'var(--accent-deep)', marginBottom:8 }}>🕗 Hours</h4>
              <p style={{ fontSize:14, lineHeight:1.8 }}>Mon–Sat: 7:30 AM – 9:00 PM<br/>Sunday: 9:00 AM – 6:00 PM</p>
              <span style={{ display:'inline-flex', alignItems:'center', gap:6, marginTop:8, fontSize:13, color:'var(--emerald)', fontWeight:600 }}>● Open Now</span>
            </div>
            {/* contact */}
            <div style={{ ...s.visitCard, borderTop:'3px solid var(--bondi-blue)' }}>
              <h4 style={{ fontSize:18, color:'var(--accent-deep)', marginBottom:8 }}>📞 Contact</h4>
              <p style={{ fontSize:14, lineHeight:1.8, marginBottom:14 }}>+91 98400 22345<br/>hello@verdantco.cafe</p>
              <a href="https://wa.me/919840022345" target="_blank" rel="noopener noreferrer"
                style={{ display:'inline-block', background:'#25D366', color:'#fff', padding:'10px 22px', borderRadius:100, fontSize:13, fontWeight:600, textDecoration:'none', animation:'pulse-ring 2s infinite', transition:'all .3s' }}>
                WhatsApp Us
              </a>
            </div>
            {/* wifi */}
            <div style={{ ...s.visitCard, borderTop:'3px solid var(--accent-light)' }}>
              <h4 style={{ fontSize:18, color:'var(--accent-deep)', marginBottom:8 }}>📶 WiFi &amp; Parking</h4>
              <p style={{ fontSize:14 }}>WiFi: <strong>VerdantGuest</strong> &nbsp;|&nbsp; Street parking available</p>
            </div>
          </div>
          {/* right — contact form */}
          <div style={{ flex:'1 1 48%', minWidth:300 }}>
            <div style={{ background:'var(--surface)', borderRadius:24, boxShadow:'var(--card-shadow)', padding:36 }}>
              <h3 style={{ fontFamily:"'Playfair Display',serif", fontWeight:700, fontSize:24, color:'var(--accent-deep)', marginBottom:28 }}>Send Us a Message</h3>
              {formSent ? (
                <div style={{ background:'var(--surface-tint)', borderRadius:16, padding:32, textAlign:'center' }}>
                  <div style={{ fontSize:48, marginBottom:12 }}>✅</div>
                  <p style={{ fontWeight:600, color:'var(--accent-deep)', fontSize:17 }}>Message sent!</p>
                  <p style={{ color:'var(--text-muted)', fontSize:14, marginTop:8 }}>We'll get back to you soon.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display:'flex', flexDirection:'column', gap:16 }}>
                  <input style={s.input} placeholder="Your Name" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                  <input style={s.input} type="email" placeholder="Email Address" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
                  <input style={s.input} placeholder="Phone (optional)" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
                  <textarea style={{ ...s.input, resize:'vertical', minHeight:100 }} rows={4} placeholder="Message" required value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} />
                  <button type="submit"
                    style={{ ...s.ctaBtn, width:'100%', padding:'14px 0', fontSize:16, borderRadius:14 }}
                    onMouseEnter={e => e.currentTarget.style.transform='translateY(-2px)'} onMouseLeave={e => e.currentTarget.style.transform='translateY(0)'}>
                    Send Message →
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </Section>

      {/* ─── 9. FOOTER ─────────────────────────────────────── */}
      <footer style={s.footer}>
        <div style={{ maxWidth:1200, margin:'0 auto', display:'flex', flexWrap:'wrap', gap:48, paddingBottom:40 }}>
          {/* col 1 */}
          <div style={{ flex:'1 1 30%', minWidth:220 }}>
            <div style={{ fontFamily:"'Playfair Display',serif", fontWeight:700, fontSize:24, marginBottom:8 }}>🌿 Verdant &amp; Co.</div>
            <p style={{ color:'rgba(255,255,255,0.7)', fontSize:14, lineHeight:1.7, marginBottom:20 }}>Where Every Cup Tells a Story</p>
            <div style={{ display:'flex', gap:10 }}>
              {[
                { icon:'📷', href:'https://instagram.com/verdantco.cafe', label:'Instagram' },
                { icon:'💬', href:'https://wa.me/919840022345', label:'WhatsApp' },
                { icon:'📍', href:'https://maps.google.com', label:'Maps' },
              ].map(s => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                  style={{ width:40, height:40, borderRadius:'50%', background:'rgba(255,255,255,0.1)', display:'flex', alignItems:'center', justifyContent:'center', textDecoration:'none', fontSize:18, transition:'background .3s' }}
                  onMouseEnter={e => e.currentTarget.style.background='var(--tropical-teal)'} onMouseLeave={e => e.currentTarget.style.background='rgba(255,255,255,0.1)'}>
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
          {/* col 2 */}
          <div style={{ flex:'1 1 30%', minWidth:180 }}>
            <h4 style={{ fontWeight:600, fontSize:16, marginBottom:16 }}>Quick Links</h4>
            {NAV_LINKS.map(l => (
              <a key={l} href="#" onClick={(e) => { e.preventDefault(); scrollTo(sectionMap[l]); }}
                style={{ display:'block', color:'rgba(255,255,255,0.7)', textDecoration:'none', fontSize:14, marginBottom:10, transition:'color .3s' }}
                onMouseEnter={e => e.currentTarget.style.color='#fff'} onMouseLeave={e => e.currentTarget.style.color='rgba(255,255,255,0.7)'}>
                {l}
              </a>
            ))}
          </div>
          {/* col 3 */}
          <div style={{ flex:'1 1 30%', minWidth:220 }}>
            <h4 style={{ fontWeight:600, fontSize:16, marginBottom:16 }}>Contact</h4>
            <p style={{ color:'rgba(255,255,255,0.7)', fontSize:13, lineHeight:2 }}>
              📍 42, 12th Main Rd, Indiranagar<br/>
              📞 +91 98400 22345<br/>
              🕗 Mon–Sat 7:30 AM – 9:00 PM<br/>
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Sun 9:00 AM – 6:00 PM
            </p>
          </div>
        </div>
        {/* bottom bar */}
        <div style={{ borderTop:'1px solid rgba(255,255,255,0.15)', padding:'18px 0', display:'flex', flexWrap:'wrap', justifyContent:'space-between', maxWidth:1200, margin:'0 auto' }}>
          <p style={{ color:'rgba(255,255,255,0.55)', fontSize:13 }}>© 2025 Verdant &amp; Co. Café · Built with ♥ for Indiranagar</p>
          <p style={{ color:'rgba(255,255,255,0.4)', fontSize:13 }}>Designed with 🌿</p>
        </div>
      </footer>

      {/* ─── SCROLL TO TOP ─────────────────────────────────── */}
      {showTop && (
        <button onClick={() => window.scrollTo({ top:0, behavior:'smooth' })}
          style={{
            position:'fixed', bottom:30, right:30, width:48, height:48, borderRadius:'50%',
            background:'var(--tropical-teal)', color:'#fff', border:'none', fontSize:22,
            cursor:'pointer', boxShadow:'0 4px 20px rgba(52,160,164,0.35)', zIndex:999,
            transition:'all .3s', display:'flex', alignItems:'center', justifyContent:'center',
          }}
          onMouseEnter={e => e.currentTarget.style.transform='scale(1.1)'} onMouseLeave={e => e.currentTarget.style.transform='scale(1)'}>
          ↑
        </button>
      )}
    </>
  );
}

/* ═══════════════════════════════════════════════════════════════
   SUB-COMPONENTS
   ═══════════════════════════════════════════════════════════════ */

// ─── STATS BAR ────────────────────────────────────────────────
function StatsBar() {
  const stats = [
    { emoji:'🏆', label:'Rating', end:4.9, suffix:'★' },
    { emoji:'☕', label:'Specialty Drinks', end:15, suffix:'+' },
    { emoji:'🌿', label:'Local', end:100, suffix:'%' },
    { emoji:'🪑', label:'Seats Available', end:50, suffix:'' },
  ];
  return (
    <div style={{ display:'flex', flexWrap:'wrap', justifyContent:'center', alignItems:'center', background:'var(--tropical-teal)', padding:'28px 24px' }}>
      {stats.map((s, i) => (
        <StatItem key={s.label} stat={s} last={i === stats.length - 1} />
      ))}
    </div>
  );
}

function StatItem({ stat, last }) {
  const [ref, val] = useCountUp(stat.end, 1600);
  const display = stat.end % 1 !== 0 ? val.toFixed(1) : Math.round(val);
  return (
    <>
      <div ref={ref} style={{ textAlign:'center', padding:'8px 32px', minWidth:140 }}>
        <div style={{ fontSize:22, marginBottom:4 }}>{stat.emoji}</div>
        <div style={{ fontWeight:700, fontSize:28, color:'#fff' }}>{display}{stat.suffix}</div>
        <div style={{ fontSize:13, fontWeight:300, color:'rgba(255,255,255,0.85)', marginTop:2 }}>{stat.label}</div>
      </div>
      {!last && <div style={{ width:1, height:44, background:'rgba(255,255,255,0.3)', flexShrink:0 }} />}
    </>
  );
}

// ─── MENU CARD ────────────────────────────────────────────────
function MenuCard({ item, delay }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        background:'var(--surface)', borderRadius:20, boxShadow: hov ? 'var(--card-shadow-hover)' : 'var(--card-shadow)',
        overflow:'hidden', cursor:'pointer', transition:'all .35s', transform: hov ? 'translateY(-4px)' : 'none',
        borderTop: hov ? '3px solid var(--accent-light)' : '3px solid transparent',
        animation: `fadeUp .5s ease ${delay}s both`,
      }}>
      <style>{`@keyframes fadeUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}`}</style>
      {/* emoji area */}
      <div style={{ background:'var(--surface-tint)', height:80, display:'flex', alignItems:'center', justifyContent:'center', fontSize:40 }}>
        {item.emoji}
      </div>
      <div style={{ padding:'20px 22px' }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:8 }}>
          <h4 style={{ fontFamily:"'Playfair Display',serif", fontWeight:600, color:'var(--accent-deep)', fontSize:17 }}>{item.name}</h4>
          <span style={{ background:'var(--hero-grad)', color:'#fff', borderRadius:100, padding:'4px 14px', fontSize:13, fontWeight:700, whiteSpace:'nowrap', flexShrink:0, marginLeft:8 }}>{item.price}</span>
        </div>
        <p style={{ fontSize:14, color:'var(--text-muted)', lineHeight:1.5 }}>{item.desc}</p>
      </div>
    </div>
  );
}

// ─── GALLERY SECTION ──────────────────────────────────────────
function GallerySection() {
  const ref = useReveal();
  return (
    <div ref={ref} className="reveal">
      <h2 style={{ fontFamily:"'Playfair Display',serif", fontWeight:700, fontSize:'clamp(28px,4vw,42px)', color:'var(--accent-deep)', textAlign:'center', marginBottom:48 }}>A Peek Inside</h2>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(280px,1fr))', gap:20, gridAutoRows:'auto' }}>
        {GALLERY.map((g, i) => (
          <GalleryCard key={i} g={g} tall={i % 3 === 1} />
        ))}
      </div>
    </div>
  );
}

function GalleryCard({ g, tall }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        background: g.grad, borderRadius:24, height: tall ? 280 : 200,
        display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center',
        cursor:'pointer', transition:'all .35s', overflow:'hidden',
        transform: hov ? 'scale(1.03)' : 'scale(1)',
        boxShadow: hov ? 'var(--card-shadow-hover)' : 'var(--card-shadow)',
      }}>
      <div style={{ fontSize:80, marginBottom:12, transition:'transform .3s', transform: hov ? 'scale(1.1)' : 'scale(1)' }}>{g.emoji}</div>
      <p style={{ fontSize:15, fontWeight:600, color: g.dark ? '#fff' : 'var(--accent-deep)', fontFamily:"'DM Sans',sans-serif" }}>{g.label}</p>
    </div>
  );
}

// ─── TESTIMONIALS ─────────────────────────────────────────────
function TestimonialsSection() {
  const scrollRef = useRef(null);
  const [active, setActive] = useState(0);
  const rev = useReveal();

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const h = () => {
      const idx = Math.round(el.scrollLeft / (el.scrollWidth / TESTIMONIALS.length));
      setActive(Math.min(idx, TESTIMONIALS.length - 1));
    };
    el.addEventListener('scroll', h, { passive: true });
    return () => el.removeEventListener('scroll', h);
  }, []);

  return (
    <section id="testimonials" ref={rev} className="reveal" style={{ background:'var(--hero-grad)', padding:'80px 24px' }}>
      <div style={{ maxWidth:1200, margin:'0 auto' }}>
        <h2 style={{ fontFamily:"'Playfair Display',serif", fontWeight:700, fontSize:'clamp(28px,4vw,42px)', color:'#fff', textAlign:'center', marginBottom:48 }}>What Our Regulars Say</h2>
        <div ref={scrollRef} style={{ display:'flex', gap:24, overflowX:'auto', scrollSnapType:'x mandatory', paddingBottom:24, scrollbarWidth:'thin' }}>
          {TESTIMONIALS.map((t, i) => (
            <div key={i} style={{
              background:'#fff', borderRadius:20, padding:'32px 28px', minWidth:300, maxWidth:340,
              flexShrink:0, borderLeft:'4px solid var(--emerald)', boxShadow:'var(--card-shadow)',
              scrollSnapAlign:'start',
            }}>
              <p style={{ fontFamily:"'Playfair Display',serif", fontStyle:'italic', color:'var(--text-body)', fontSize:15, lineHeight:1.7, marginBottom:20 }}>{t.quote}</p>
              <div style={{ color:'var(--tropical-teal)', fontSize:16, marginBottom:8 }}>⭐⭐⭐⭐⭐</div>
              <p style={{ fontWeight:600, color:'var(--text-dark)', fontSize:15 }}>{t.name}</p>
              <p style={{ color:'var(--text-muted)', fontSize:13 }}>{t.role}</p>
            </div>
          ))}
        </div>
        {/* dots */}
        <div style={{ display:'flex', justifyContent:'center', gap:8, marginTop:20 }}>
          {TESTIMONIALS.map((_, i) => (
            <div key={i} style={{
              width:10, height:10, borderRadius:'50%', transition:'all .3s',
              background: i === active ? '#fff' : 'rgba(255,255,255,0.4)',
            }} />
          ))}
        </div>
      </div>
    </section>
  );
}
