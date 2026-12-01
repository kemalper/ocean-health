// Base CSS shared by the treatment pages (moved out of each page's own <style> without changing the cascade).
// Render right after <TreatmentTheme /> and before the page's own <style>; page rules still override these.
// Pages keep their own variants; TreatmentTheme (.tp, !important) still re-skins colours on top.
export default function TreatmentBase() {
  return (
    <style>{`
      *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
      html{scroll-behavior:smooth;-webkit-font-smoothing:antialiased}
      body{font-family:'Inter',sans-serif;color:#1a1a1a;background:#fff}
      a{text-decoration:none;color:inherit}
      .inner{max-width:1160px;margin:0 auto;padding:0 2.5rem}
      .hero{background:linear-gradient(135deg,#0A2150 0%,#0A2150 50%,#0A2150 100%);padding:100px 0 80px;position:relative;overflow:hidden}
      .breadcrumb{font-size:12px;color:rgba(255,255,255,.5);margin-bottom:1.25rem}
      .breadcrumb a{color:rgba(255,255,255,.5)}
      .breadcrumb span{margin:0 6px}
      .kicker{font-size:12px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:#8FD8FF;margin-bottom:1rem}
      h1{font-family:'DM Serif Display',serif;font-size:clamp(34px,4vw,54px);line-height:1.1;letter-spacing:-.025em;color:#fff;margin-bottom:1rem;font-weight:400}
      h1 em{font-style:italic;color:#8FD8FF}
      .hero-actions{display:flex;gap:12px;flex-wrap:wrap}
      .btn-primary{background:#fff;color:#0A2150;border:none;padding:14px 26px;border-radius:10px;font-size:15px;font-weight:600;display:inline-flex;align-items:center;gap:8px;transition:transform .2s,box-shadow .2s;cursor:pointer;font-family:'Inter',sans-serif;box-shadow:0 4px 20px rgba(0,0,0,.2)}
      .hero-card{background:rgba(255,255,255,.08);backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,.12);border-radius:20px;padding:1.75rem}
      .price-row{display:flex;justify-content:space-between;align-items:flex-start;padding:.85rem 0;border-bottom:1px solid rgba(255,255,255,.08)}
      .price-row:last-child{border-bottom:none}
      .price-label{font-size:13px;color:rgba(255,255,255,.55)}
      .price-val{font-family:'DM Serif Display',serif;font-size:22px;color:#fff;font-weight:400}
      .price-val.accent{color:#8FD8FF}
      .trust-row{display:flex;gap:1.5rem;flex-wrap:wrap;margin-top:1.5rem}
      .trust-dot{width:7px;height:7px;border-radius:50%;background:#8FD8FF;flex-shrink:0}
      .sec{padding:5rem 0}
      .sec.bg{background:#F3F7FE}
      .sec.border{border-top:1px solid #DCE6F5;border-bottom:1px solid #DCE6F5}
      h2{font-family:'DM Serif Display',serif;font-size:clamp(26px,3vw,38px);font-weight:400;color:#1a1a1a;letter-spacing:-.02em;line-height:1.2;margin-bottom:1rem}
      .content-grid{display:grid;grid-template-columns:1fr 340px;gap:3rem;align-items:start}
      .prose p{font-size:15px;color:#444;line-height:1.8;margin-bottom:1.25rem;font-weight:300}
      .prose h3{margin-top:2rem;margin-bottom:.75rem}
      .prose ul{list-style:none;padding:0;margin-bottom:1.25rem}
      .prose ul li{font-size:15px;color:#444;line-height:1.8;padding-left:16px;position:relative;font-weight:300}
      .sidebar{position:sticky;top:80px}
      .sidebar-card{background:#fff;border:1px solid #DCE6F5;border-radius:16px;padding:1.75rem;margin-bottom:1rem}
      .sidebar-card.dark{background:linear-gradient(135deg,#0A2150,#0A2150);border-color:transparent}
      .sidebar-title{font-size:13px;font-weight:600;text-transform:uppercase;letter-spacing:.06em;color:#bbb;margin-bottom:1.25rem}
      .sidebar-card.dark .sidebar-title{color:rgba(255,255,255,.45)}
      .sidebar-price-row{display:flex;justify-content:space-between;align-items:baseline;padding:.6rem 0;border-bottom:1px solid #F3F7FE}
      .sidebar-price-row:last-of-type{border-bottom:none}
      .sidebar-price-label{font-size:13px;color:#777}
      .btn-full{width:100%;padding:14px;border-radius:10px;font-size:15px;font-weight:600;display:flex;align-items:center;justify-content:center;gap:8px;cursor:pointer;font-family:'Inter',sans-serif;transition:all .2s;margin-top:1rem;border:none}
      .check-item:last-child{border-bottom:none}
      .process-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:0;position:relative;margin-top:2.5rem}
      .proc-step{text-align:center;padding:0 .5rem;position:relative;z-index:1}
      .proc-t{font-size:13px;font-weight:600;margin-bottom:.3rem}
      .proc-d{font-size:11px;color:#888;line-height:1.5}
      .faq-list{display:flex;flex-direction:column;border:1px solid #DCE6F5;border-radius:16px;overflow:hidden;margin-top:2.5rem}
      .faq-item{border-bottom:1px solid #DCE6F5}
      .faq-item:last-child{border-bottom:none}
      .faq-q:hover{background:#F3F7FE}
      .faq-a{padding:0 1.5rem 1.25rem;font-size:14px;color:#666;line-height:1.75;font-weight:300}
      .footer-legal{font-size:11.5px;color:#444;line-height:1.8}
      .footer-legal em{color:#333;font-style:normal;font-size:11px}
      .hero-sub{font-size:16px;color:rgba(255,255,255,.72);line-height:1.75;margin-bottom:2rem;font-weight:300;max-width:500px}
      .trust-item{display:flex;align-items:center;gap:7px;font-size:12.5px;color:rgba(255,255,255,.75)}
      .proc-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:2rem}
      .proc-card:hover{transform:translateY(-3px);box-shadow:0 10px 30px rgba(0,0,0,.08);border-color:#8FD8FF}
      .proc-name{font-size:15px;font-weight:600;color:#1a1a1a;margin-bottom:.4rem}
      .proc-desc{font-size:13px;color:#777;line-height:1.65;font-weight:300;margin-bottom:1rem;flex:1}
      .proc-footer{display:flex;justify-content:space-between;align-items:center;padding-top:.85rem;border-top:1px solid #F3F7FE;margin-top:auto}
      .cta-box h2{color:#fff;margin-bottom:.75rem}
      .cta-btns{display:flex;gap:12px;justify-content:center;flex-wrap:wrap}
    `}</style>
  )
}
