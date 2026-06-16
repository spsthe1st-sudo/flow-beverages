import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PRODUCTS, CHANNELS } from './data';
import './App.css';

/* ---------- shared motion presets ---------- */
const ease = [0.22, 1, 0.36, 1];

const reveal = {
  hidden: { opacity: 0, y: 28 },
  show: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.8, ease, delay: i * 0.08 },
  }),
};

const fadeImg = {
  initial: { opacity: 0, scale: 1.04 },
  animate: { opacity: 1, scale: 1, transition: { duration: 0.7, ease } },
  exit: { opacity: 0, scale: 0.99, transition: { duration: 0.35, ease } },
};

/* Image with graceful placeholder fallback until real photography exists */
function CanImage({ src, alt }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div className="can-ph">
        <div className="can-ph-shape" />
        <small>Photography to follow</small>
      </div>
    );
  }
  return <img src={src} alt={alt} onError={() => setFailed(true)} />;
}

export default function App() {
  const [active, setActive] = useState(0);
  const p = PRODUCTS[active];

  // drive the global accent off the active SKU
  const accentVars = { '--accent': p.accent, '--accent-wash': p.wash };

  return (
    <div style={accentVars}>
      {/* ---------------- NAV ---------------- */}
      <nav className="nav">
        <a href="#top" className="nav-logo">FLOW</a>
        <div className="nav-links">
          <a href="#range">Range</a>
          <a href="#ingredients">Ingredients</a>
          <a href="#story">Story</a>
          <a href="#channels">Where to buy</a>
        </div>
        <button className="nav-cta">Shop</button>
      </nav>

      {/* ---------------- HERO ---------------- */}
      <header className="hero" id="top">
        <div>
          <motion.p
            className="eyebrow hero-eyebrow"
            variants={reveal} initial="hidden" animate="show" custom={0}
          >
            Functional beverages · Made in India
          </motion.p>

          <motion.h1
            className="display hero-title"
            variants={reveal} initial="hidden" animate="show" custom={1}
          >
            Designed for<br />what you <em>actually</em><br />need.
          </motion.h1>

          <motion.p
            className="hero-sub"
            variants={reveal} initial="hidden" animate="show" custom={2}
          >
            Three drinks, pulled from the world’s oldest traditions and made
            clean. A beverage that treats how it looks with the same care as
            what it does for your body.
          </motion.p>

          <motion.div
            className="hero-actions"
            variants={reveal} initial="hidden" animate="show" custom={3}
          >
            <a href="#range" className="btn btn-solid">Explore the range</a>
            <a href="#story" className="link-arrow">Our story →</a>
          </motion.div>
        </div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease, delay: 0.2 }}
        >
          <AnimatePresence mode="wait">
            <motion.div key={p.id} {...fadeImg} style={{ width: '100%', height: '100%' }}>
              <CanImage src={p.img} alt={`FLOW ${p.name}`} />
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </header>

      {/* ---------------- MARQUEE ---------------- */}
      <div className="marquee">
        <motion.div
          className="marquee-track"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 26, ease: 'linear', repeat: Infinity }}
        >
          {[...Array(2)].map((_, dup) => (
            <div className="marquee-item" key={dup}>
              {PRODUCTS.map((x) => <span key={x.id}>{x.name}</span>)}
            </div>
          ))}
        </motion.div>
      </div>

      {/* ---------------- LINEUP BAND ---------------- */}
      <section className="lineup">
        <motion.img
          src="/assets/hero.jpg"
          alt="The FLOW range — five functional cans"
          initial={{ opacity: 0, scale: 1.06 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 1.2, ease }}
        />
        <motion.p
          className="lineup-cap eyebrow"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease, delay: 0.3 }}
        >
          Launching with three. A range built for five.
        </motion.p>
      </section>

      {/* ---------------- RANGE ---------------- */}
      <section className="section" id="range">
        <motion.div
          className="range-head"
          variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-100px' }}
        >
          <p className="eyebrow">The range</p>
          <h2 className="display">Three drinks, pulled from the<br />world’s best traditions.</h2>
        </motion.div>

        {/* product tabs */}
        <div className="range-tabs">
          {PRODUCTS.map((x, i) => (
            <button
              key={x.id}
              className={`range-tab ${i === active ? 'active' : ''}`}
              style={{ '--row-accent': x.accent }}
              onClick={() => setActive(i)}
            >
              <span className="range-dot" />
              {x.name}
            </button>
          ))}
        </div>

        <div className="range-layout">
          <motion.div
            className="range-feature"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.9, ease }}
          >
            <AnimatePresence mode="wait">
              <motion.div key={p.id} {...fadeImg} style={{ width: '100%', height: '100%' }}>
                <CanImage src={p.img} alt={`FLOW ${p.name}`} />
              </motion.div>
            </AnimatePresence>
          </motion.div>

          <div className="range-detail">
            <AnimatePresence mode="wait">
              <motion.div key={p.id} {...fadeImg}>
                <p className="eyebrow" style={{ marginBottom: '0.8rem' }}>{p.tagline}</p>
                <h3 className="display range-detail-name">{p.name}</h3>
                <p className="range-origin">{p.origin}</p>
                <ul className="range-benefits">
                  {p.benefits.map((b) => (
                    <li key={b}><span className="range-dot" /> {b}</li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* ---------------- INGREDIENTS ---------------- */}
      <section className="section ing" id="ingredients">
        <div className="ing-grid">
          <motion.div
            className="ing-head"
            variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }}
          >
            <p className="eyebrow">What goes in</p>
            <h2 className="display">Clean ingredients.<br />Clear labels.</h2>
            <p>No proprietary blends. No hidden doses. Every formula sits on the
              label, exactly as it is in the can.</p>

            <div style={{ marginTop: '2.5rem' }}>
              <AnimatePresence mode="wait">
                <motion.div key={p.id} {...fadeImg}>
                  {p.ingredients.map((ing) => (
                    <div className="ing-row" key={ing.name}>
                      <div />
                      <div>
                        <div className="ing-name">{ing.name}</div>
                        <div className="ing-note">{ing.note}</div>
                      </div>
                      <div className="ing-dose">{ing.dose}</div>
                    </div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>

          <motion.div
            className="ing-stats"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, ease }}
          >
            <div className="ing-stat">
              <div className="ing-stat-num">0</div>
              <div className="ing-stat-lbl">Artificial colours, flavours or preservatives.</div>
            </div>
            <div className="ing-stat">
              <div className="ing-stat-num">3</div>
              <div className="ing-stat-lbl">Functional drinks, each pulled from a real tradition.</div>
            </div>
            <div className="ing-stat">
              <div className="ing-stat-num">100%</div>
              <div className="ing-stat-lbl">FSSAI compliant. Every ingredient, every dose.</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ---------------- STORY ---------------- */}
      <section className="section story" id="story">
        <motion.div
          className="story-inner"
          variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }}
        >
          <p className="eyebrow">The story</p>
          <p className="story-quote">
            “I kept watching what people reached for when they needed something to
            get through the day. Nothing gave them function and design at the same
            time. So we made it.”
          </p>
          <p className="story-body">
            FLOW began behind the counter of a cafe, as a simple question: why does
            a drink that actually works have to look generic? Months of formulation.
            Months more on the can. The result is five beverages for people who care
            about what goes into their body and what sits on their desk.
          </p>
          <p className="story-sign">Built in Dehradun. Designed for every city in India.</p>
        </motion.div>
      </section>

      {/* ---------------- CHANNELS ---------------- */}
      <section className="section channels" id="channels">
        <div className="channels-inner">
          <motion.div
            className="channels-head"
            variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true }}
          >
            <p className="eyebrow">Where to find FLOW</p>
            <h2 className="display">Available where<br />you already shop.</h2>
          </motion.div>

          <motion.div
            className="channel-tags"
            variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true }}
            custom={1}
          >
            {CHANNELS.map((c) => (
              <span key={c.name} className={`channel-tag ${c.live ? '' : 'soon'}`}>
                {c.name}{c.when ? ` · ${c.when}` : ''}
              </span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ---------------- FOOTER ---------------- */}
      <footer className="footer">
        <div className="footer-logo">FLOW</div>
        <div className="footer-links">
          <a href="#">Instagram</a>
          <a href="#">FSSAI</a>
          <a href="#">Privacy</a>
          <a href="#">Contact</a>
        </div>
        <div className="footer-copy">© 2026 FLOW Beverages Pvt Ltd · Made in India</div>
      </footer>
    </div>
  );
}
