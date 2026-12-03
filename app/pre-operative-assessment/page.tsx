import type { Metadata } from 'next'
import Link from 'next/link'
import Nav from '@/app/components/Nav'
import TreatmentTheme from '@/app/components/TreatmentTheme'
import Footer from '@/app/components/Footer'

export const metadata: Metadata = {
  alternates: { canonical: '/pre-operative-assessment' },
  title: 'Pre-Operative Assessment | Ocean Health & Travel',
  description: 'A short pre-operative questionnaire for plastic surgery patients travelling to Istanbul. Your answers go to your treating surgeon before you travel, through SurgiCheck, our pre-operative questionnaire.',
}

const WA_URL = 'https://wa.me/447441904858?text=Hello%2C%20I%20have%20a%20question%20about%20the%20pre-operative%20assessment%20process'
const START_URL = 'https://www.surgicheck.net/patient?lang=en&clinic=oht&src=ocean'

export default function PreOpAssessmentPage() {
  return (
    <div className="tp">
      <TreatmentTheme />
      <style>{`
        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
        html{scroll-behavior:smooth;-webkit-font-smoothing:antialiased}
        body{font-family:'Inter',sans-serif;color:#1a1a1a;background:#fff}
        a{text-decoration:none;color:inherit}
        .inner{max-width:1160px;margin:0 auto;padding:0 2.5rem}
        .hero{background:linear-gradient(135deg,#0A2150 0%,#0559F0 50%,#0438A6 100%);padding:80px 0 60px;position:relative;overflow:hidden}
        .hero::before{content:'';position:absolute;width:400px;height:400px;border-radius:50%;background:radial-gradient(circle,rgba(5,89,240,.2) 0%,transparent 70%);top:-100px;right:-100px;pointer-events:none}
        .hero-inner{position:relative;z-index:1;max-width:700px}
        .kicker{font-size:12px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:#E6EFFE;margin-bottom:1rem}
        h1{font-family:'DM Serif Display',serif;font-size:clamp(30px,4vw,48px);line-height:1.1;letter-spacing:-.025em;color:#fff;margin-bottom:1rem;font-weight:400}
        h1 em{font-style:italic;color:#8FD8FF}
        .hero-sub{font-size:16px;color:rgba(255,255,255,.92);line-height:1.75;font-weight:300;max-width:560px;margin-bottom:2rem}
        .trust-row{display:flex;gap:1.5rem;flex-wrap:wrap}
        .trust-item{display:flex;align-items:center;gap:7px;font-size:13px;color:rgba(255,255,255,.92)}
        .trust-dot{width:7px;height:7px;border-radius:50%;background:#8FD8FF;flex-shrink:0}
        .sec{padding:5rem 0}
        .sec.bg{background:#F3F7FE}
        h2{font-family:'DM Serif Display',serif;font-size:clamp(24px,3vw,36px);font-weight:400;color:#1a1a1a;letter-spacing:-.02em;line-height:1.2;margin-bottom:1rem}
        h3{font-family:'DM Serif Display',serif;font-size:20px;font-weight:400;color:#1a1a1a;margin-bottom:.75rem}
        .two-col{display:grid;grid-template-columns:1fr 1fr;gap:3rem;align-items:start}
        .prose p{font-size:15px;color:#444;line-height:1.85;margin-bottom:1.25rem;font-weight:300}
        .prose h3{margin-top:2rem;margin-bottom:.75rem}
        .next-steps{padding-left:1.25rem;margin-bottom:1.25rem}
        .next-steps li{font-size:15px;color:#444;line-height:1.75;margin-bottom:.5rem;font-weight:300}
        .feature-list{display:flex;flex-direction:column;gap:.75rem;margin-top:1.5rem}
        .feature-item{display:flex;align-items:flex-start;gap:12px;padding:1rem 1.25rem;background:#fff;border:1px solid #DCE6F5;border-radius:12px}
        .feature-icon{width:36px;height:36px;border-radius:9px;background:#E6EFFE;display:flex;align-items:center;justify-content:center;flex-shrink:0;color:#0559F0}
        .feature-t{font-size:14px;font-weight:600;color:#1a1a1a;margin-bottom:3px}
        .feature-d{font-size:13px;color:#777;line-height:1.6;font-weight:300}
        .cta-card{background:linear-gradient(135deg,#0A2150,#0559F0);border-radius:20px;padding:2.5rem;text-align:center}
        .cta-card h2{color:#fff;margin-bottom:.75rem}
        .cta-card p{font-size:15px;color:rgba(255,255,255,.92);font-weight:300;line-height:1.7;margin-bottom:2rem;max-width:480px;margin-left:auto;margin-right:auto}
        .btn-start{background:#fff;color:#0559F0;border:none;padding:15px 32px;border-radius:10px;font-size:15px;font-weight:600;display:inline-flex;align-items:center;gap:9px;cursor:pointer;font-family:'Inter',sans-serif;transition:all .2s;text-decoration:none}
        .btn-start:hover{background:#E6EFFE;transform:translateY(-2px)}
        .surgicheck-box{background:#fff;border:1px solid #DCE6F5;border-radius:16px;padding:2rem;margin-top:2rem}
        .surgicheck-logo{display:flex;align-items:center;gap:10px;margin-bottom:1.25rem}
        .surgicheck-name{font-family:'DM Serif Display',serif;font-size:20px;color:#0d1b2a;font-weight:400}
        .surgicheck-tag{font-size:11px;font-weight:600;letter-spacing:.07em;text-transform:uppercase;color:#0559F0;background:#E6EFFE;border-radius:4px;padding:3px 8px}
        .disclaimer{background:#fffbeb;border:1px solid #fde68a;border-radius:12px;padding:1.25rem 1.5rem;font-size:13px;color:#92400e;line-height:1.75;margin-top:1.5rem}
        footer{background:#111;padding:3rem 0 2rem}
        .footer-legal{font-size:11.5px;color:#444;line-height:1.8}
        .footer-legal em{color:#333;font-style:normal;font-size:11px}
        @media(max-width:900px){.two-col{grid-template-columns:1fr}}
        @media(max-width:600px){.inner{padding:0 1.25rem}.hero{padding:60px 0 50px}}
      `}</style>

      <Nav hidePrices />

      <section className="hero">
        <div className="inner">
          <div className="hero-inner">
            <div className="kicker">Pre-operative assessment</div>
            <h1>Prepare for your consultation<br /><em>before you travel.</em></h1>
            <p className="hero-sub">
              Ocean Health &amp; Travel offers SurgiCheck, a structured pre-operative questionnaire for patients planning plastic surgery in Istanbul. Your answers go to your treating surgeon before you travel, at no charge.
            </p>
            <div style={{background:'rgba(10,33,80,.5)',border:'1px solid rgba(255,255,255,.3)',borderRadius:'12px',padding:'1rem 1.25rem',color:'#fff',fontSize:'15px',lineHeight:1.65,maxWidth:'560px',marginBottom:'1.75rem'}}>
              <strong>Who is this for?</strong> This pre-operative assessment is for aesthetic (plastic) surgery patients. For any other treatment, <Link href="/contact" style={{color:'#fff',textDecoration:'underline',fontWeight:600}}>contact us</Link> and we will advise how to start.
            </div>
            <a href={START_URL} target="_blank" rel="noopener noreferrer" className="btn-start">
              Start pre-operative assessment &rarr;
            </a>
            <p style={{fontSize:'13px',color:'rgba(255,255,255,.92)',margin:'.75rem 0 0'}}>
              Opens SurgiCheck (surgicheck.net) in a new tab.
            </p>
            <p style={{fontSize:'14px',color:'rgba(255,255,255,.92)',margin:'1rem 0 1.75rem'}}>
              Considering deep brain stimulation? Use the <Link href="/treatments/dbs-assessment" style={{color:'#fff',textDecoration:'underline',fontWeight:600}}>DBS pre-assessment</Link>.
            </p>
            <div className="trust-row">
              {['Free for plastic surgery patients','No login required','Short online form'].map(t => (
                <div key={t} className="trust-item"><div className="trust-dot"></div>{t}</div>
              ))}
              <div className="trust-item"><div className="trust-dot"></div><span>UK GDPR: see our <Link href="/privacy-policy" style={{color:'#fff',textDecoration:'underline'}}>privacy policy</Link></span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="inner">
          <div className="two-col">
            <div className="prose">
              <h2>Why a pre-operative assessment matters</h2>
              <p>
                Answering questions about your health and medicines in advance means your surgeon knows about you before you arrive in Istanbul. Your surgeon can consider your suitability for surgery before you travel and tell you if anything needs to be checked or discussed first. The final decision is always made by your surgeon.
              </p>

              <h3>What the assessment covers</h3>
              <div className="feature-list">
                {[
                  {
                    icon: <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="2"/><path d="M9 12h6M9 16h4"/></svg>,
                    t: 'Medical history & medications',
                    d: 'Current medications, supplements, allergies, and relevant medical conditions — including GLP-1 agonists, anticoagulants, and hormonal therapy.'
                  },
                  {
                    icon: <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
                    t: 'Information for your surgeon',
                    d: 'Your answers are organised so your surgeon can see which points to discuss with you, with reference to published guidance (ASA, ISAPS, BAPRAS, RCOG).'
                  },
                  {
                    icon: <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14,2 14,8 20,8"/></svg>,
                    t: 'Consent documents for your procedure',
                    d: 'Your answers help prepare the consent documents for your procedure. Your surgeon goes through them with you; consent is given in that discussion, not by this form.'
                  },
                  {
                    icon: <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/></svg>,
                    t: 'A short online form',
                    d: 'The form is short and can be completed from home. Only your treating surgeon reviews your answers clinically, before your consultation.'
                  },
                ].map(f => (
                  <div key={f.t} className="feature-item">
                    <div className="feature-icon">{f.icon}</div>
                    <div>
                      <div className="feature-t">{f.t}</div>
                      <div className="feature-d">{f.d}</div>
                    </div>
                  </div>
                ))}
              </div>

              <h3>What happens next</h3>
              <ol className="next-steps">
                <li>You complete the SurgiCheck questionnaire.</li>
                <li>Your treating surgeon reviews your answers and tells you if anything needs to be checked or discussed before you travel.</li>
                <li>We aim to send your package quote within 48 hours of receiving the information we need.</li>
              </ol>
              <p>Would you like a price first? <Link href="/quote?procedure=plastic-surgery-istanbul" style={{color:'#0559F0',fontWeight:500,textDecoration:'underline'}}>Request a package quote</Link>.</p>
            </div>

            <div>
              <div className="surgicheck-box">
                <div className="surgicheck-logo">
                  <div className="surgicheck-name">SurgiCheck</div>
                  <div className="surgicheck-tag">Our tool</div>
                </div>
                <p style={{fontSize:'14px',color:'#666',lineHeight:1.75,fontWeight:300,marginBottom:'1.25rem'}}>
                  SurgiCheck is a pre-operative questionnaire and consent documentation platform developed and operated by Ocean Health &amp; Travel Ltd. It collects your answers in a structured way, helps prepare the consent documents for your surgeon, and supports follow-up after surgery.
                </p>
                <p style={{fontSize:'14px',color:'#666',lineHeight:1.75,fontWeight:300,marginBottom:'1.25rem'}}>
                  Ocean Health &amp; Travel runs SurgiCheck and also coordinates your treatment. Our commercial arrangements are with partner hospitals, and we charge patients no coordination fee. Clinical decisions are made only by your surgeon.
                </p>
                <p style={{fontSize:'14px',color:'#666',lineHeight:1.75,fontWeight:300,marginBottom:'1.5rem'}}>
                  The assessment is free for aesthetic (plastic) surgery patients of Ocean Health &amp; Travel. With your consent, your answers are sent to your treating surgeon in Istanbul. Only your surgeon reviews them clinically; our team handles them only to run the system.
                </p>
                <a href={START_URL} target="_blank" rel="noopener noreferrer" style={{display:'inline-flex',alignItems:'center',gap:'8px',background:'#0559F0',color:'#fff',padding:'13px 24px',borderRadius:'10px',fontSize:'14px',fontWeight:600,fontFamily:'Inter,sans-serif',transition:'all .2s'}}>
                  Start pre-operative assessment &rarr;
                </a>
                <p style={{fontSize:'13px',color:'#475569',lineHeight:1.6,margin:'.75rem 0 0'}}>
                  Opens SurgiCheck (surgicheck.net) in a new tab. See the <a href="https://www.surgicheck.net/privacy-en.html" target="_blank" rel="noopener noreferrer" style={{color:'#0559F0',textDecoration:'underline'}}>SurgiCheck privacy notice</a>.
                </p>
                <div className="disclaimer">
                  <strong>Important:</strong> SurgiCheck collects information for your surgeon. It does not give you a diagnosis or treatment advice, and it does not decide whether you are suitable for surgery: your treating surgeon reviews your answers and makes all clinical decisions. Ocean Health &amp; Travel does not provide medical advice.
                </div>
              </div>

              <div style={{background:'#F3F7FE',border:'1px solid #DCE6F5',borderRadius:'16px',padding:'1.75rem',marginTop:'1rem'}}>
                <div style={{fontSize:'13px',fontWeight:600,textTransform:'uppercase',letterSpacing:'.07em',color:'#475569',marginBottom:'1rem'}}>Questions about the process?</div>
                <p style={{fontSize:'14px',color:'#666',lineHeight:1.7,fontWeight:300,marginBottom:'1.25rem'}}>
                  Ask us about how the assessment works, booking or travel. Medical questions are answered by your surgeon.
                </p>
                <a href={WA_URL} target="_blank" rel="noopener noreferrer" style={{display:'inline-flex',alignItems:'center',gap:'8px',background:'transparent',color:'#0559F0',border:'1px solid #0559F0',padding:'11px 20px',borderRadius:'9px',fontSize:'13px',fontWeight:500,fontFamily:'Inter,sans-serif'}}>
                  💬 Ask via WhatsApp
                </a>
                <p style={{fontSize:'14px',color:'#475569',lineHeight:1.7,margin:'1rem 0 0'}}>
                  Or call <a href="tel:+447441904858" style={{color:'#0559F0',fontWeight:600}}>+44 7441 904858</a> or email <a href="mailto:info@oceanhealthtravel.com" style={{color:'#0559F0',fontWeight:600}}>info@oceanhealthtravel.com</a>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec bg">
        <div className="inner">
          <div className="cta-card">
            <h2>Ready to start your assessment?</h2>
            <p>Free for aesthetic (plastic) surgery patients of Ocean Health &amp; Travel. A short online form, reviewed clinically only by your treating surgeon before your consultation.</p>
            <a href={START_URL} target="_blank" rel="noopener noreferrer" className="btn-start">
              Start pre-operative assessment &rarr;
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
