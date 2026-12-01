import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import Nav from '@/app/components/Nav'
import TreatmentTheme from '@/app/components/TreatmentTheme'
import TreatmentBase from '@/app/components/TreatmentBase'
import RelatedTreatments from '@/app/components/RelatedTreatments'
import Footer from '@/app/components/Footer'
import HeroPackageCard from '@/app/components/HeroPackageCard'

export const metadata: Metadata = {
  alternates: { canonical: '/treatments/health-check-up-istanbul' },
  title: 'Health Check-up in Istanbul | Ocean Health & Travel',
  description: 'Health check-up coordination in Istanbul for UK patients. Essential and comprehensive packages at JCI-accredited partner hospitals, with an English-language report. Request a package quote.',
}

const WA_URL = 'https://wa.me/447441904858?text=Hello%2C%20I%27d%20like%20to%20request%20a%20package%20quote%20for%20a%20health%20check-up%20in%20Istanbul'

// Prices: set when the partner hospital confirms its international package prices in writing.
// Keep 'Package price on request' until then. Use the 'from' format, e.g. 'From GBP X (package)', written with the pound sign.
const PRICE_ESSENTIAL = 'Package price on request'
const PRICE_COMPREHENSIVE = 'Package price on request'

const packages = [
  {
    name: 'Essential Health Check',
    desc: 'A core set of blood tests, heart tracing and imaging, reviewed with an internal medicine doctor.',
    groups: [
      { title: null as string | null, items: [
        'Consultation with an internal medicine doctor',
        'Full blood count',
        'Fasting glucose and HbA1c',
        'Cholesterol and lipid profile',
        'Liver and kidney function tests',
        'Thyroid function (TSH, free T3, free T4)',
        'Vitamin B12 and vitamin D',
        'Urine test',
        'Resting ECG',
        'Chest X-ray',
        'Abdominal ultrasound',
      ] },
    ],
    price: PRICE_ESSENTIAL,
  },
  {
    name: 'Comprehensive Health Check',
    desc: 'Everything in the Essential check, with specialist consultations, heart imaging and a module chosen by sex.',
    groups: [
      { title: null as string | null, items: [
        'Everything in the Essential Health Check',
        'Cardiology consultation with echocardiogram',
        'Exercise stress test, if the cardiologist considers it suitable',
        'Eye and ENT examinations',
        'Thyroid ultrasound',
      ] },
      { title: 'Women', items: [
        'Gynaecology consultation and cervical smear',
        'Breast ultrasound',
        'Mammography from age 40, as advised by the doctor',
      ] },
      { title: 'Men', items: [
        'Urology consultation',
        'Optional PSA blood test, after discussing its benefits and limitations with the doctor',
      ] },
    ],
    price: PRICE_COMPREHENSIVE,
  },
  {
    name: 'Additional tests on request',
    desc: 'Arranged only if the hospital\u2019s doctor considers them appropriate after reviewing your medical history. Quoted separately.',
    groups: [
      { title: null as string | null, items: [
        'Coronary CT angiography',
        'Gastroscopy and colonoscopy (sedation and bowel preparation required)',
        'Sleep study',
      ] },
    ],
    price: 'Quoted after the doctor\u2019s review',
  },
]

const timeline: [string, string][] = [
  ['Your request', 'Tell us your age, sex, the package you are interested in and your travel dates. We aim to send your package quote within 48 hours.'],
  ['Before you book', 'The hospital confirms the final test list, the schedule and the price in writing. Preparation instructions, such as fasting before blood tests, come with your booking.'],
  ['Arrival', 'Airport transfer and hotel. An interpreter is available at your appointments.'],
  ['Check-up', 'Tests and consultations at the hospital, following the schedule the hospital has confirmed.'],
  ['Results', 'The hospital\u2019s doctor reviews your results with you. Timing depends on the tests; your quote states when results are expected.'],
  ['At home', 'Your English-language report is yours to keep and is sent to your GP on request.'],
]

const faqs = [
  {
    q: 'Does a check-up replace NHS screening?',
    a: 'No. A check-up is a set of tests chosen by age and sex. Keep attending your NHS screening invitations, such as cervical, breast and bowel screening. If you have symptoms, see your GP rather than waiting for a check-up.',
  },
  {
    q: 'Is this a full body check-up?',
    a: 'Not in the sense of a whole-body scan. People often use "full body check-up" to mean a broad set of tests, and that is what these packages are: blood and urine tests, a heart tracing, a chest X-ray, an abdominal ultrasound and doctor consultations, with more in the Comprehensive package. They do not include whole-body MRI or CT scans or genetic tests. Each package’s tests are listed above, and your quote confirms the final list.',
  },
  {
    q: 'Who explains my results?',
    a: 'A doctor at the hospital reviews your results with you and explains them. You receive an English-language report, and we can send it to your GP on request. Ocean Health & Travel is a coordinator: we do not interpret results or give medical advice.',
  },
  {
    q: 'What happens if a test shows something that needs follow-up?',
    a: 'The hospital\u2019s doctor explains what was found and what the options are. Further tests or treatment are not part of the check-up package. You can take the report to your GP, or ask us for a separate quote if you would like follow-up arranged in Istanbul. Normal results do not rule out every condition, and some findings turn out to be harmless after further tests.',
  },
  {
    q: 'Can I choose which tests I have?',
    a: 'You can ask for a package to be adjusted. The hospital\u2019s doctor may advise against a test that is not appropriate for your age or history, and some tests, such as colonoscopy or coronary CT, are arranged only after the doctor has reviewed your history.',
  },
  {
    q: 'How long do I need to stay in Istanbul?',
    a: 'The hospital sets the schedule and your quote states it. Check-up appointments are usually grouped together, so a short stay is typically enough. Additional tests such as colonoscopy need extra time for preparation and recovery from sedation.',
  },
  {
    q: 'Do you charge a fee?',
    a: 'No coordination fee is charged to patients. We are paid by the hospital, and we tell you this upfront. The package price is set by the hospital and confirmed in writing before you pay anything.',
  },
  {
    q: 'Is my health information kept confidential?',
    a: 'Yes. Your information is shared only with the treating hospital and is not disclosed to anyone else without your explicit consent. We are registered with the ICO and operate under UK GDPR. Please do not send medical records until we ask for them.',
  },
]

export default function HealthCheckUpPage() {
  return (
    <div className="tp">
      <TreatmentTheme />
      <TreatmentBase />
      <style>{`
        .hero{padding:100px 0 80px;position:relative;overflow:hidden}
        .hero-inner{position:relative;z-index:1;max-width:720px}
        .breadcrumb{font-size:12px;margin-bottom:1.25rem}
        .kicker{font-size:12px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;margin-bottom:1rem}
        h1{font-family:'DM Serif Display',serif;font-size:clamp(34px,4.5vw,56px);line-height:1.1;letter-spacing:-.025em;margin-bottom:1rem;font-weight:400}
        h1 em{font-style:italic}
        .hero-sub{font-size:16px;line-height:1.75;margin-bottom:2rem;max-width:560px}
        .hero-actions{display:flex;gap:12px;flex-wrap:wrap;align-items:center}
        .btn-primary{border:none;padding:14px 26px;border-radius:10px;font-size:15px;font-weight:600;display:inline-flex;align-items:center;gap:8px;transition:transform .2s;cursor:pointer;font-family:'Inter',sans-serif}
        .btn-ghost{padding:14px 26px;font-size:15px;display:inline-flex;align-items:center;gap:8px;cursor:pointer;font-family:'Inter',sans-serif}
        .trust-item{display:flex;align-items:center;gap:7px;font-size:12.5px}
        .trust-dot{width:7px;height:7px;border-radius:50%;flex-shrink:0}
        h2{font-family:'DM Serif Display',serif;font-size:clamp(26px,3vw,38px);font-weight:400;letter-spacing:-.02em;line-height:1.2;margin-bottom:1rem}
        .lead{font-size:15px;color:var(--muted);line-height:1.7;max-width:640px}
        .note-box{background:var(--soft);border:1px solid var(--line);border-radius:14px;padding:1.5rem;margin-top:2rem}
        .note-box p{font-size:14.5px;color:var(--ink);line-height:1.7;margin:0}
        .note-box p+p{margin-top:.6rem}
        .pkg-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:2rem;align-items:stretch}
        .pkg{background:#fff;border:1px solid var(--line);border-radius:16px;padding:1.6rem;display:flex;flex-direction:column}
        .pkg h3{font-family:'DM Serif Display',serif;font-size:22px;font-weight:400;margin-bottom:.4rem}
        .pkg-desc{font-size:13.5px;color:var(--muted);line-height:1.6;margin-bottom:1rem}
        .pkg-sub{font-size:12px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--green);margin:1rem 0 .4rem}
        .pkg ul{list-style:disc;padding-left:1.2rem;display:flex;flex-direction:column;gap:.35rem;font-size:13.5px;color:#334155;line-height:1.55}
        .pkg-foot{margin-top:auto;padding-top:1.1rem}
        .pkg-price{font-size:14px;font-weight:600;color:var(--ink);padding-top:.9rem;border-top:1px solid var(--line)}
        .pkg-link{font-size:13px;color:var(--green);font-weight:600;margin-top:.6rem;display:inline-flex;gap:4px}
        .pkg-link:hover{text-decoration:underline}
        .small{font-size:12.5px;color:var(--muted);margin-top:1rem;line-height:1.6;max-width:820px}
        .results-photo{margin-top:2rem;border-radius:16px;overflow:hidden;aspect-ratio:16/7}
        .results-photo img{width:100%;height:100%;object-fit:cover;object-position:50% 35%;display:block}
        .two{display:grid;grid-template-columns:repeat(2,1fr);gap:16px;margin-top:2rem}
        .card{background:#fff;border:1px solid var(--line);border-radius:16px;padding:1.5rem}
        .card h3{font-family:'DM Serif Display',serif;font-size:20px;font-weight:400;margin-bottom:.6rem}
        .card p{font-size:14px;color:#334155;line-height:1.7}
        .card ul{list-style:disc;padding-left:1.2rem;display:flex;flex-direction:column;gap:.4rem;font-size:14px;color:#334155;line-height:1.6}
        .tl{list-style:none;margin:2rem 0 0;padding:0;border-left:2px solid var(--green);max-width:760px}
        .tl li{padding:.15rem 0 1rem 1.25rem;font-size:15px;line-height:1.55}
        .tl b{display:block;font-weight:600;color:var(--ink)}
        .tl span{color:var(--muted);font-size:14.5px}
        .faq-list{display:flex;flex-direction:column;border:1px solid var(--line);border-radius:16px;overflow:hidden;margin-top:2.5rem}
        .faq-item{border-bottom:1px solid var(--line)}
        .faq-q{width:100%;text-align:left;padding:1.25rem 1.5rem;background:#fff;cursor:pointer;font-size:15px;font-weight:500;color:var(--ink);display:flex;justify-content:space-between;align-items:center;gap:1rem;list-style:none}
        .faq-q::-webkit-details-marker{display:none}
        .faq-q:hover{background:var(--band)}
        .faq-a{padding:0 1.5rem 1.25rem;font-size:14px;color:#334155;line-height:1.75}
        .cta-box{background:var(--ink);border-radius:20px;padding:3rem;text-align:center}
        .cta-box h2{color:#fff!important;margin-bottom:.75rem}
        .cta-box p{font-size:15px;color:rgba(255,255,255,.8);line-height:1.7;margin:0 auto 2rem;max-width:500px}
        .btn-cta-w{background:#fff;color:var(--ink);padding:14px 28px;border-radius:10px;font-size:15px;font-weight:600;display:inline-flex}
        .btn-cta-o{background:transparent;color:#fff;border:1px solid rgba(255,255,255,.45);padding:14px 28px;border-radius:10px;font-size:15px;display:inline-flex}
        .btn-cta-o:hover{background:rgba(255,255,255,.1)}
        @media(max-width:900px){.pkg-grid{grid-template-columns:1fr}.two{grid-template-columns:1fr}}
        @media(max-width:600px){.results-photo{aspect-ratio:4/3}.results-photo img{object-position:60% 40%}}
        @media(max-width:600px){.inner{padding:0 1.25rem}.hero{padding:80px 0 60px}.cta-box{padding:2rem 1.25rem}.cta-btns{flex-direction:column;align-items:center}}
      `}</style>

      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        'mainEntity': faqs.map(f => ({
          '@type': 'Question',
          'name': f.q,
          'acceptedAnswer': { '@type': 'Answer', 'text': f.a },
        })),
      })}} />

      <Nav />

      <section className="hero">
        <div className="inner">
          <div className="hero-split">
          <div className="hero-inner">
            <div className="breadcrumb">
              <Link href="/">Home</Link><span>&rsaquo;</span>
              <Link href="/#services">Treatments</Link><span>&rsaquo;</span>
              Health check-up Istanbul
            </div>
            <div className="kicker">Health check-up &middot; Istanbul</div>
            <h1>Health check-ups<br />in Istanbul.<br /><em>Tests, consultations and an English report.</em></h1>
            <p className="hero-sub">
              We coordinate health check-up packages at JCI-accredited partner hospitals in Istanbul: the tests, the consultations, your transfers and hotel. The hospital&apos;s doctor reviews your results with you, and you take home an English-language report.
            </p>
            <div className="hero-actions">
              <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="btn-primary">Request a package quote</a>
              <a href="#packages" className="btn-ghost">See the packages &darr;</a>
            </div>
            <div className="trust-row">
              {['English-language report', 'Results reviewed by the hospital\u2019s doctor', 'No coordination fee charged to patients', 'Transfers and hotel arranged'].map(t => (
                <div key={t} className="trust-item"><div className="trust-dot"></div>{t}</div>
              ))}
            </div>
          </div>
            <HeroPackageCard items={[
              'The check-up tests and consultations confirmed in your quote',
              'Airport transfers in Istanbul',
              'Hotel accommodation near the hospital',
              'An interpreter at your appointments',
              'An English-language report, sent to your GP on request',
            ]} href="#results" />
          </div>
        </div>
      </section>

      <section className="sec" id="about-check-ups">
        <div className="inner">
          <div className="kicker">Before you choose</div>
          <h2>What a check-up is, and what it is not</h2>
          <p className="lead">
            A health check-up is a set of tests and consultations chosen by age and sex. It gives you and your doctor a snapshot of measurements such as blood count, cholesterol, blood sugar, organ function and heart tracing.
          </p>
          <div className="note-box">
            <p><strong>It does not replace NHS screening or your GP.</strong> Keep attending your NHS screening invitations. If you have symptoms, see your GP first rather than waiting for a check-up.</p>
            <p>Normal results do not rule out every condition, and tests can show findings that need further investigation, which is not included in the package. Your package quote states exactly what is included.</p>
          </div>
        </div>
      </section>

      <section className="sec bg border" id="packages">
        <div className="inner">
          <div className="kicker">Packages</div>
          <h2>Check-up packages we coordinate</h2>
          <p className="lead">
            Typical contents are shown below. The final test list is confirmed by the hospital in writing before you book, and may vary slightly between hospitals.
          </p>
          <div className="pkg-grid">
            {packages.map(p => (
              <div key={p.name} className="pkg">
                <h3>{p.name}</h3>
                <p className="pkg-desc">{p.desc}</p>
                {p.groups.map((g, i) => (
                  <div key={i}>
                    {g.title && <div className="pkg-sub">{g.title}</div>}
                    <ul>{g.items.map(it => <li key={it}>{it}</li>)}</ul>
                  </div>
                ))}
                <div className="pkg-foot">
                  <div className="pkg-price">{p.price}</div>
                  <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="pkg-link">Request a package quote &rarr;</a>
                </div>
              </div>
            ))}
          </div>
          <p className="small">
            Package prices include the check-up, airport transfers and hotel. Flights are not included. No coordination fee is charged to patients. Ocean Health &amp; Travel is a coordinator, not a medical provider: tests are carried out and results reported by the treating hospital.
          </p>
        </div>
      </section>

      <section className="sec" id="results">
        <div className="inner">
          <div className="kicker">Your results</div>
          <h2>Who explains your results, and what happens next</h2>
          <div className="results-photo">
            <Image src="/photos/health-check-up-consultation.jpg" alt="Illustrative image: a doctor going through results on a tablet with a patient" width={1536} height={864} sizes="(max-width:1280px) 100vw, 1200px" />
          </div>
          <div className="two">
            <div className="card">
              <h3>At the hospital</h3>
              <p>A doctor at the hospital reviews your results with you and explains them. You receive an English-language report covering the tests carried out and the doctor&apos;s comments. We do not interpret results or give medical advice.</p>
            </div>
            <div className="card">
              <h3>If something needs follow-up</h3>
              <p>The hospital&apos;s doctor explains what was found and the options. Further tests or treatment are not part of the check-up package. You can take your report to your GP, or ask us for a separate quote if you would like follow-up arranged in Istanbul.</p>
            </div>
            <div className="card">
              <h3>A typical package includes</h3>
              <ul>
                <li>The check-up tests and consultations confirmed in your quote</li>
                <li>Airport transfers in Istanbul</li>
                <li>Hotel accommodation near the hospital</li>
                <li>An interpreter at your appointments</li>
                <li>An English-language report, sent to your GP on request</li>
              </ul>
            </div>
            <div className="card">
              <h3>What can change your price</h3>
              <ul>
                <li>Additional tests added before or during your visit, with your agreement</li>
                <li>Extra nights, or a travel companion</li>
                <li>Further investigations recommended after your results</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="sec bg border" id="timeline">
        <div className="inner">
          <div className="kicker">How it works</div>
          <h2>Your timeline</h2>
          <ol className="tl">{timeline.map(([t, d]) => <li key={t}><b>{t}</b><span>{d}</span></li>)}</ol>
        </div>
      </section>

      <section className="sec" id="faq">
        <div className="inner">
          <div className="kicker">Common questions</div>
          <h2>Health check-up Istanbul: FAQ</h2>
          <div className="faq-list">
            {faqs.map(f => (
              <details key={f.q} className="faq-item">
                <summary className="faq-q">
                  {f.q}
                  <span aria-hidden="true" style={{fontSize:'18px',color:'var(--green)',flexShrink:0}}>+</span>
                </summary>
                <div className="faq-a">{f.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="sec" style={{paddingTop:0}}>
        <div className="inner">
          <div className="cta-box">
            <h2>Request a package quote</h2>
            <p>Tell us your age, sex, the package you are interested in and your travel dates. We aim to reply within 48 hours.</p>
            <div className="cta-btns">
              <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="btn-cta-w">WhatsApp</a>
              <a href="mailto:info@oceanhealthtravel.com" className="btn-cta-o">Email us</a>
            </div>
          </div>
        </div>
      </section>

      <RelatedTreatments current="health-check-up-istanbul" />
      <Footer />
    </div>
  )
}
