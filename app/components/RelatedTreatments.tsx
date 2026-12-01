import Link from 'next/link'

const ALL: Record<string, { title: string; desc: string }> = {
  'rhinoplasty-istanbul': { title: 'Rhinoplasty', desc: 'Nose surgery: primary and revision' },
  'plastic-surgery-istanbul': { title: 'Plastic & cosmetic surgery', desc: 'Breast, body contouring, facial procedures' },
  'hair-transplant-istanbul': { title: 'Hair transplant', desc: 'FUE and DHI techniques' },
  'dental-istanbul': { title: 'Dental treatment', desc: 'Crowns, veneers, smile design' },
  'dental-implants-turkey': { title: 'Dental implants', desc: 'Single implants to full arch' },
  'knee-replacement-turkey': { title: 'Knee replacement', desc: 'Orthopaedic joint surgery' },
  'lasik-istanbul': { title: 'LASIK', desc: 'Laser vision correction' },
  'ophthalmology-istanbul': { title: 'Eye surgery', desc: 'Cataract, lens replacement, LASIK' },
  'neurosurgery-istanbul': { title: 'Neurosurgery', desc: 'Spine, tumour and functional neurosurgery' },
  'deep-brain-stimulation-turkey': { title: 'Deep brain stimulation', desc: "For Parkinson's disease" },
  'urology-istanbul': { title: "Urology & men's health", desc: 'Specialist urological care' },
  'breast-augmentation-istanbul': { title: 'Breast augmentation', desc: 'Implant-based breast enlargement' },
  'liposuction-istanbul': { title: 'Liposuction', desc: 'Targeted fat removal' },
  'tummy-tuck-istanbul': { title: 'Tummy tuck', desc: 'Abdominoplasty, mini to extended' },
  'bbl-istanbul': { title: 'Brazilian butt lift', desc: 'Fat transfer to the buttocks' },
  'mini-facelift-istanbul': { title: 'Mini facelift', desc: 'Lower-face and jowl rejuvenation' },
  'blepharoplasty-istanbul': { title: 'Eyelid surgery', desc: 'Upper and lower eyelid correction' },
  'breast-reduction-istanbul': { title: 'Breast reduction', desc: 'Reduction and lift' },
  'mastopexy-istanbul': { title: 'Breast lift', desc: 'Mastopexy, with or without implants' },
  'brow-lift-istanbul': { title: 'Brow lift', desc: 'Forehead and brow lifting' },
  'otoplasty-istanbul': { title: 'Ear surgery', desc: 'Otoplasty for prominent ears' },
  'arm-lift-istanbul': { title: 'Arm lift', desc: 'Brachioplasty for loose upper-arm skin' },
  'thigh-lift-istanbul': { title: 'Thigh lift', desc: 'Removal of loose thigh skin' },
  'labioplasty-istanbul': { title: 'Labiaplasty', desc: 'Labia minora reshaping' },
  'aesthetic-medicine-istanbul': { title: 'Aesthetic medicine', desc: 'Hydrafacial, mesotherapy, Scarlet X' },
  'lumbar-disc-istanbul': { title: 'Lumbar disc surgery', desc: 'Decompression for sciatica' },
  'cervical-disc-istanbul': { title: 'Cervical disc surgery', desc: 'ACDF or disc replacement' },
  'health-check-up-istanbul': { title: 'Health check-up', desc: 'Check-up packages with an English report' },
}

const RELATED: Record<string, string[]> = {
  'rhinoplasty-istanbul': ['plastic-surgery-istanbul', 'hair-transplant-istanbul', 'dental-istanbul'],
  'plastic-surgery-istanbul': ['rhinoplasty-istanbul', 'hair-transplant-istanbul', 'urology-istanbul'],
  'hair-transplant-istanbul': ['rhinoplasty-istanbul', 'plastic-surgery-istanbul', 'dental-istanbul'],
  'dental-istanbul': ['dental-implants-turkey', 'rhinoplasty-istanbul', 'hair-transplant-istanbul'],
  'dental-implants-turkey': ['dental-istanbul', 'knee-replacement-turkey', 'rhinoplasty-istanbul'],
  'knee-replacement-turkey': ['neurosurgery-istanbul', 'dental-implants-turkey', 'ophthalmology-istanbul'],
  'lasik-istanbul': ['ophthalmology-istanbul', 'dental-istanbul', 'rhinoplasty-istanbul'],
  'ophthalmology-istanbul': ['lasik-istanbul', 'knee-replacement-turkey', 'health-check-up-istanbul'],
  'neurosurgery-istanbul': ['lumbar-disc-istanbul', 'cervical-disc-istanbul', 'deep-brain-stimulation-turkey'],
  'deep-brain-stimulation-turkey': ['neurosurgery-istanbul', 'knee-replacement-turkey', 'ophthalmology-istanbul'],
  'urology-istanbul': ['plastic-surgery-istanbul', 'neurosurgery-istanbul', 'health-check-up-istanbul'],
  'health-check-up-istanbul': ['urology-istanbul', 'ophthalmology-istanbul', 'dental-istanbul'],
}

export default function RelatedTreatments({ current, related }: { current: string; related?: string[] }) {
  const slugs = (related ?? RELATED[current] ?? []).filter(s => ALL[s])
  if (!slugs.length) return null
  return (
    <section className="rt">
      <style>{`
        .rt{padding:56px 0;background:var(--band,#F3F7FE)}
        .rt .rt-in{max-width:1280px;margin:0 auto;padding:0 2.5rem}
        .rt h2{font-size:24px;font-weight:500;color:var(--ink,#14213D);margin:0 0 1.25rem}
        .rt .rt-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
        .rt a.rt-card{display:block;background:#fff;border:1px solid var(--line,#DCE6F5);border-radius:14px;padding:20px 22px;text-decoration:none;color:inherit}
        .rt a.rt-card:hover{border-color:var(--green,#0559F0)}
        .rt .rt-t{font-size:16px;font-weight:600;color:var(--ink,#14213D)}
        .rt .rt-d{font-size:14px;color:var(--muted,#475569);margin-top:4px}
        .rt .rt-more{margin-top:1.25rem;font-size:14px}
        .rt .rt-more a{color:var(--green,#0559F0);text-decoration:underline}
        @media(max-width:900px){.rt .rt-grid{grid-template-columns:1fr}.rt .rt-in{padding:0 1.25rem}}
      `}</style>
      <div className="rt-in">
        <h2>Related treatments</h2>
        <div className="rt-grid">
          {slugs.map(s => (
            <Link key={s} href={`/treatments/${s}`} className="rt-card">
              <div className="rt-t">{ALL[s].title}</div>
              <div className="rt-d">{ALL[s].desc}</div>
            </Link>
          ))}
        </div>
        <div className="rt-more"><Link href="/#services">All treatments</Link> · <Link href="/faq">Frequently asked questions</Link></div>
      </div>
    </section>
  )
}
