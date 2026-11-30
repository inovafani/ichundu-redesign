"use client";

import Image from "next/image";
import { useEffect, useState, type FormEvent } from "react";
import { FEATURED, GRADES, TILES, type TabKey } from "./data";
import s from "./home.module.css";

export default function Home() {
  const [cart, setCart] = useState(0);
  const [tab, setTab] = useState<TabKey>("classic");
  const [hover, setHover] = useState(-1);
  const [joined, setJoined] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const grade = GRADES[tab];

  // Mobile menu: lock page scroll and close on Escape while open
  useEffect(() => {
    if (!menuOpen) return;
    const close = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", close);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", close);
    };
  }, [menuOpen]);

  const join = (e: FormEvent) => {
    e.preventDefault();
    setJoined(true);
  };

  return (
    <div className={s.root}>
      <header className={s.header}>
        <a href="#" aria-label="Ichundu home">
          <Image src="/assets/logo-oat-milk.png" alt="Ichundu" width={69} height={56} className={s.logo} priority />
        </a>
        <div className={s.headerRight}>
          <nav id="site-nav" className={`${s.nav} ${menuOpen ? s.navOpen : ""}`} onClick={() => setMenuOpen(false)}>
            <a href="#shop">Shop</a>
            <a href="#wholesale">Wholesale</a>
            <a href="#story">About</a>
            <a href="#">Partner login</a>
          </nav>
          <a href="#" aria-label={`Cart, ${cart} items`} className={s.cart}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 8h14l-1.2 11.2a1 1 0 0 1-1 .8H7.2a1 1 0 0 1-1-.8L5 8Z" />
              <path d="M9 10V6.5a3 3 0 0 1 6 0V10" />
            </svg>
            <span className={s.cartBadge}>{cart}</span>
          </a>
          <button
            type="button"
            className={s.menuBtn}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="site-nav"
            onClick={() => setMenuOpen((o) => !o)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
              {menuOpen ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 9h16M4 15h16" />}
            </svg>
          </button>
        </div>
      </header>

      <section className={s.hero}>
        <Image
          src="/assets/hero2.jpg"
          alt="Woman arranging roses beside pouches of ichundu Ceremonial and Latte matcha"
          fill
          priority
          sizes="100vw"
          className={s.heroImg}
        />
        <div className={s.heroShade} />
        <div className={s.heroCopy}>
          <h1 className={s.heroTitle}>
            Matcha,
            <br />
            the old way.
          </h1>
          <p className={s.heroText}>
            First-flush, stone-milled matcha from Japan’s family farms. By the tin for your mornings, by the pound for
            your café.
          </p>
          <div className={s.heroActions}>
            <a href="#shop" className={s.underline}>Shop matcha</a>
            <a href="#wholesale" className={s.pill}>Become a wholesale partner</a>
          </div>
        </div>
      </section>

      <section id="shop" className={s.featured}>
        {FEATURED.map((p, i) => {
          const on = hover === i;
          return (
            <article
              key={p.name}
              className={s.product}
              tabIndex={0}
              aria-label={`${p.name}, showing ${on ? "wholesale" : "retail"}`}
              onPointerEnter={(e) => e.pointerType === "mouse" && setHover(i)}
              onPointerLeave={(e) => e.pointerType === "mouse" && setHover(-1)}
              onClick={() => setHover(on ? -1 : i)}
              onKeyDown={(e) => {
                if (e.target === e.currentTarget && (e.key === "Enter" || e.key === " ")) {
                  e.preventDefault();
                  setHover(on ? -1 : i);
                }
              }}
            >
              <div className={`${s.productImg} ${s.retailImg}`} style={{ opacity: on ? 0 : 1, transform: `scale(${on ? 1.06 : 1})` }}>
                <Image src={p.img} alt={`${p.name} retail pouch`} fill sizes="(max-width: 900px) 80vw, 30vw" className={s.contain} />
              </div>
              <div className={`${s.productImg} ${s.wholesaleImg}`} style={{ opacity: on ? 1 : 0, transform: `scale(${on ? 1 : 0.94})` }}>
                <Image src={p.wImg} alt={`${p.name} 1 lb wholesale pouch`} fill sizes="(max-width: 900px) 90vw, 33vw" className={s.contain} />
              </div>
              <div className={s.productTabs}>
                <span style={{ opacity: on ? 0.35 : 1 }}>Retail</span>
                <span style={{ opacity: on ? 1 : 0.35 }}>Wholesale</span>
              </div>
              <div className={s.productInfo}>
                <div className={s.productText}>
                  <span className={s.productName}>{p.name}</span>
                  {on ? (
                    <span className={s.productMeta}>
                      {p.wMeta} · <span className={s.blurPrice} aria-label="Wholesale price hidden">$000.00</span>
                      <span className={s.saveBadge}>Save up to 25%</span>
                    </span>
                  ) : (
                    <span className={s.productMeta}>{p.meta}</span>
                  )}
                </div>
                <button
                  type="button"
                  aria-label={`Add ${p.name} to cart`}
                  className={s.plus}
                  onClick={(e) => {
                    e.stopPropagation();
                    setCart((c) => c + 1);
                  }}
                >
                  +
                </button>
              </div>
            </article>
          );
        })}
      </section>

      <section id="partner" className={s.partner}>
        <div className={s.partnerCopy}>
          <span className={s.partnerTitle}>Pouring for a café? Save up to 25%.</span>
          <span className={s.partnerText}>
            Every product comes in 1 lb wholesale pouches at partner pricing.
            <br />
            Free samples with your first order.
          </span>
        </div>
        <a href="#wholesale" className={`${s.pill} ${s.pillLg}`}>Become a wholesale partner</a>
      </section>

      <section id="wholesale" className={`${s.split} ${s.gapTop}`}>
        <a href="#" className={`${s.tall} ${s.light}`} style={{ background: "#C98A55" }}>
          <Image src="/assets/og.jpg" alt="Woman in a floral robe holding flowers and a pouch of ichundu matcha" fill sizes="(max-width: 960px) 100vw, 50vw" className={s.cover} />
          <div className={s.shadeBottom} style={{ background: "linear-gradient(180deg,rgba(15,10,5,0) 62%,rgba(15,10,5,.5))" }} />
          <div className={s.tileCopy} style={{ gap: 8, maxWidth: 380 }}>
            <span className={s.tileTitle}>Wholesale for cafés</span>
            <span className={s.tileText}>Partner pricing on every product. Apply once, taste free samples first.</span>
            <span className={s.underline}>Apply for an account</span>
          </div>
        </a>
        <div className={s.stack}>
          <a href="#" className={`${s.half} ${s.light}`} style={{ background: "#7a4a33" }}>
            <Image src="/assets/whisk.jpg" alt="Hands whisking matcha in a ceramic bowl" fill sizes="(max-width: 960px) 100vw, 50vw" className={s.cover} />
            <div className={s.tileCopy}>
              <span className={s.smallTitle}>How to whisk it right</span>
              <span className={s.smallLink}>Read the guide</span>
            </div>
          </a>
          <a href="#" className={s.half} style={{ background: "#E8E6E0" }}>
            <Image src="/assets/kagBowl.jpg" alt="Whisked Imperial Kagoshima matcha beside its tin" fill sizes="(max-width: 960px) 100vw, 50vw" className={s.cover} />
            <div className={s.tileCopy}>
              <span className={s.smallTitle}>Batch 004 · Imperial Kagoshima</span>
              <span className={s.smallLink}>Shop the batch</span>
            </div>
          </a>
        </div>
      </section>

      <section className={s.categories}>
        {TILES.map((t) => (
          <a key={t.label} href="#grades" className={s.category} onClick={() => setTab(t.tab)}>
            <Image src={t.img} alt={t.label} fill sizes="(max-width: 960px) 60vw, 25vw" className={s.categoryImg} />
            <span className={s.categoryLabel}>{t.label}</span>
          </a>
        ))}
      </section>

      <section id="grades" className={s.grades}>
        <div className={s.gradesHead}>
          <div className={s.gradesIntro}>
            <h2 className={s.h2}>Shop by grade</h2>
            <p className={s.blurb}>{grade.blurb}</p>
          </div>
          <div className={s.tabs} role="tablist">
            {(Object.keys(GRADES) as TabKey[]).map((k) => (
              <button
                key={k}
                type="button"
                role="tab"
                aria-selected={k === tab}
                className={`${s.tab} ${k === tab ? s.tabActive : ""}`}
                onClick={() => setTab(k)}
              >
                {GRADES[k].label}
              </button>
            ))}
          </div>
        </div>
        <div className={`${s.row} ${s.tableHead}`}>
          <span>Product</span>
          <span>Best for</span>
          <span className={s.right}>Retail</span>
          <span className={s.right}>Wholesale</span>
        </div>
        {grade.rows.map((r) => (
          <div key={r.name} className={`${s.row} ${s.gradeRow}`}>
            <div className={s.rowName}>
              <span className={s.rowTitle}>{r.name}</span>
              <span className={s.rowSize}>{r.size}</span>
            </div>
            <span className={s.rowUse}>{r.use}</span>
            <span className={`${s.right} ${s.mono} ${s.rowRetail}`}>{r.retail}</span>
            <div className={s.rowWholesale}>
              <span className={s.blurPriceLg} aria-label="Wholesale price hidden">$000.00</span>
              <a href="#wholesale" className={s.unlock}>Unlock</a>
            </div>
          </div>
        ))}
        <p className={s.note}>
          Approved partners see wholesale pricing after login. Your first sample order is free with code{" "}
          <span className={s.code}>TRYICHUNDU</span>.
        </p>
      </section>

      <section id="story" className={s.split}>
        <a href="#" className={`${s.tall} ${s.light}`} style={{ background: "#5a4a3a" }}>
          <Image src="/assets/kyla.jpg" alt="Woman holding a bouquet in front of a tapestry" fill sizes="(max-width: 960px) 100vw, 50vw" className={s.cover} style={{ objectPosition: "50% 30%" }} />
          <div className={s.shadeBottom} style={{ background: "linear-gradient(180deg,rgba(15,10,5,0) 65%,rgba(15,10,5,.5))" }} />
          <div className={s.tileCopy}>
            <span className={s.tileTitle}>Meet the farms</span>
            <span className={s.underline}>Our story</span>
          </div>
        </a>
        <a href="#" className={s.tall} style={{ background: "#F5CDD4" }}>
          <div className={s.smudge}>
            <Image src="/assets/kagSmudge.png" alt="A stroke of matcha powder" fill sizes="(max-width: 960px) 100vw, 50vw" className={s.smudgeImg} />
          </div>
          <div className={s.bouquet}>
            <Image src="/assets/bouquet2.png" alt="Bouquet of ranunculus, roses and fern" fill sizes="(max-width: 960px) 64vw, 32vw" className={s.contain} />
          </div>
          <div className={s.tileCopy}>
            <span className={s.tileTitle}>Authenticity, guaranteed</span>
            <span className={s.underline}>Our promise</span>
          </div>
        </a>
      </section>

      <footer className={s.footer}>
        <div className={s.footerTop}>
          <div className={s.join}>
            <Image src="/assets/logo-oat-milk.png" alt="Ichundu" width={79} height={64} className={s.footerLogo} />
            <span className={s.joinTitle}>Join the community</span>
            {joined ? (
              <div className={s.joined} role="status">Thank you, you’re on the list.</div>
            ) : (
              <form className={s.joinForm} onSubmit={join}>
                <input type="email" required placeholder="Email address" aria-label="Email address" className={s.joinInput} />
                <button type="submit" aria-label="Join" className={s.joinBtn}>→</button>
              </form>
            )}
            <span className={s.fine}>New batches, brewing notes and restock alerts. Unsubscribe anytime.</span>
          </div>
          <div className={s.footerCols}>
            <div className={s.footerCol}>
              <span className={s.footerHead}>Company</span>
              <a href="#">About us</a>
              <a href="#grades">Collection</a>
              <a href="#wholesale">Wholesale</a>
              <a href="#">Buying guide</a>
            </div>
            <div className={s.footerCol}>
              <span className={s.footerHead}>Support</span>
              <a href="#">Contact us</a>
              <a href="#">Shipping</a>
              <a href="#">Terms &amp; conditions</a>
              <a href="#">Privacy</a>
            </div>
            <div className={s.footerCol}>
              <span className={s.footerHead}>Socials</span>
              <a href="https://www.instagram.com/ichundumatcha/">Instagram</a>
              <a href="https://www.tiktok.com/@ichundumatcha">TikTok</a>
            </div>
          </div>
        </div>
        <div className={s.footerBottom}>
          <span className={s.fine}>All rights reserved. © Ichundu Matcha 2026</span>
        </div>
      </footer>
    </div>
  );
}
