// Right-hand hero card for treatment pages that have no price card.
// Items must repeat the page's own "What's included" list: no new claims here.
// Layout: <div className="hero-split"><div className="hero-inner">…hero text…</div><HeroPackageCard /></div>
// Hidden below 900px, like the price cards on other treatment pages.

const DEFAULT_ITEMS = [
  'Airport transfers in Istanbul',
  'Hotel accommodation near the hospital',
  'A professional interpreter at your appointments',
  'Coordination with the hospital from enquiry to discharge',
  'English-language discharge documentation, sent to your GP on request',
]

export default function HeroPackageCard({
  items = DEFAULT_ITEMS,
  href = '#whats-included',
  linkText = 'What can change your price',
}: { items?: string[]; href?: string; linkText?: string }) {
  return (
    <aside className="hero-pkg" aria-label="A typical package">
      <style>{`
        .hero-split{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,.8fr);gap:3rem;align-items:center}
        .hero-pkg{background:#fff;border:1px solid var(--line,#DCE6F5);border-radius:18px;padding:1.75rem}
        .hero-pkg-t{font-size:13px;font-weight:600;text-transform:uppercase;letter-spacing:.06em;color:var(--muted,#475569);margin-bottom:.5rem}
        .hero-pkg ul{list-style:none;margin:0;padding:0}
        .hero-pkg li{display:flex;gap:10px;padding:.7rem 0;border-bottom:1px solid var(--line,#DCE6F5);font-size:14.5px;line-height:1.5;color:var(--ink,#14213D)}
        .hero-pkg li:last-child{border-bottom:none}
        .hero-pkg li::before{content:'';width:7px;height:7px;border-radius:50%;background:var(--green,#0559F0);margin-top:.55em;flex-shrink:0}
        .hero-pkg-note{font-size:12.5px;color:var(--muted,#475569);margin-top:.5rem;padding-top:.75rem;border-top:1px solid var(--line,#DCE6F5)}
        .hero-pkg-link{display:inline-block;margin-top:.6rem;font-size:13px;font-weight:600;color:var(--green,#0559F0)}
        .hero-pkg-link:hover{text-decoration:underline}
        @media(max-width:900px){.hero-split{grid-template-columns:1fr}.hero-pkg{display:none}}
      `}</style>
      <div className="hero-pkg-t">A typical package</div>
      <ul>{items.map(i => <li key={i}>{i}</li>)}</ul>
      <p className="hero-pkg-note">Flights are not included. Your package quote states what is included.</p>
      <a href={href} className="hero-pkg-link">{linkText} &darr;</a>
    </aside>
  )
}
