'use client'
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { addDoc, collection, doc, serverTimestamp, setDoc } from 'firebase/firestore'
import { db } from '@/app/lib/firebase'
import { makeCaseRef } from '@/app/lib/caseRef'
import { DBS_SLUG, NEURO_SLUGS, QUOTE_GROUPS, findQuoteOption } from '@/app/lib/quoteProcedures'

declare global {
  interface Window { gtag?: (...args: unknown[]) => void }
}

/* ---------- constants ---------- */
const DRAFT_KEY = 'oht-quote-draft'
const WA_NUMBER = '447441904858'
const STEP_NAMES = ['treatment', 'dates', 'companions', 'records', 'details'] as const
const TITLES = [
  'Which treatment are you interested in?',
  'When would you like to travel?',
  'Will anyone travel with you?',
  'Do you have any scans or medical reports?',
  'Your details',
]
const COMPANIONS: [string, string][] = [['0', 'No, just me'], ['1', '1 person'], ['2', '2 people'], ['3', '3 or more']]
const RECORDS: [Records, string][] = [['yes', 'I have scans or reports'], ['not_yet', 'Not yet'], ['not_sure', 'Not sure']]
const RECORDS_TR: Record<Records, string> = { yes: 'Var', not_yet: 'Henüz yok', not_sure: 'Emin değil' }

type Records = 'yes' | 'not_yet' | 'not_sure'
type Draft = {
  step: number
  procedure: string
  flexible: boolean
  from: string
  to: string
  companions: string
  records: '' | Records
  fullName: string
  email: string
  whatsapp: string
  country: string
}
const EMPTY: Draft = {
  step: 0, procedure: '', flexible: false, from: '', to: '', companions: '', records: '',
  fullName: '', email: '', whatsapp: '', country: '',
}

/* ---------- helpers ---------- */
function monthOptions(): { value: string; label: string }[] {
  const now = new Date()
  return Array.from({ length: 18 }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth() + i, 1)
    const value = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
    return { value, label: d.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' }) }
  })
}

function track(name: 'quote_step_view' | 'quote_step_complete' | 'quote_submit', step: number) {
  // gtag exists only after analytics consent (CookieConsent.tsx). Step number and name only.
  window.gtag?.('event', name, { step_number: step + 1, step_name: STEP_NAMES[step] })
}

function loadDraft(pre: string): Draft {
  let d: Draft = EMPTY
  try {
    const raw = window.sessionStorage.getItem(DRAFT_KEY)
    if (raw) d = { ...EMPTY, ...JSON.parse(raw) }
  } catch { /* storage blocked or bad JSON: start empty */ }
  if (!Number.isInteger(d.step) || d.step < 0 || d.step > 4) d = { ...d, step: 0 }
  if (d.procedure && !findQuoteOption(d.procedure)) d = { ...d, procedure: '', step: 0 }
  if (pre && findQuoteOption(pre) && pre !== d.procedure) d = { ...d, procedure: pre, step: 0 }
  return d
}

const subscribeNoop = () => () => {}

/* ---------- static fallback (Suspense / before hydration) ---------- */
export function QuickEnquiryFallback() {
  return (
    <div className="qe">
      <style>{CSS}</style>
      <h2 className="qe-h">Step 1 of 5: {TITLES[0]}</h2>
      <div className="qe-f">
        <label htmlFor="qe-procedure-static">Treatment<span aria-hidden="true">*</span></label>
        <select id="qe-procedure-static" disabled defaultValue="">
          <option value="">Loading…</option>
        </select>
      </div>
      <div className="qe-nav"><button type="button" className="qe-btn" disabled>Next</button></div>
    </div>
  )
}

/* ---------- entry ---------- */
export default function QuickEnquiry() {
  const sp = useSearchParams()
  // false on the server and during hydration, true afterwards: lets the form read sessionStorage safely.
  const hydrated = useSyncExternalStore(subscribeNoop, () => true, () => false)
  if (!hydrated) return <QuickEnquiryFallback />
  return <Form pre={sp.get('procedure') ?? ''} />
}

function Form({ pre }: { pre: string }) {
  const [d, setD] = useState<Draft>(() => loadDraft(pre))
  const [months] = useState(monthOptions)
  const [consent, setConsent] = useState(false)
  const [trap, setTrap] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitting, setSubmitting] = useState(false)
  const [submitErr, setSubmitErr] = useState('')
  const [done, setDone] = useState<{ ref: string | null; records: string; procedure: string } | null>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const moved = useRef(false)

  const step = d.step

  // Save the draft (not consent, not the honeypot) for this tab.
  useEffect(() => {
    if (done) return
    try { window.sessionStorage.setItem(DRAFT_KEY, JSON.stringify(d)) } catch { /* ignore */ }
  }, [d, done])

  // Analytics + focus on step change. Focus is not moved on first load.
  useEffect(() => {
    if (done) return
    track('quote_step_view', step)
    if (moved.current) headingRef.current?.focus()
  }, [step, done])

  useEffect(() => {
    if (done) headingRef.current?.focus()
  }, [done])

  const set = <K extends keyof Draft>(k: K, v: Draft[K]) => {
    setD(prev => {
      const n = { ...prev, [k]: v }
      if (k === 'from' && n.to && n.to < (v as string)) n.to = ''
      return n
    })
    setErrors(e => {
      if (!e[k as string]) return e
      const n = { ...e }; delete n[k as string]; return n
    })
  }

  // Validation per step: key = element id to focus, value = message.
  const validate = (s: number): Record<string, string> => {
    const e: Record<string, string> = {}
    if (s === 0 && !findQuoteOption(d.procedure)) e['qe-procedure'] = 'Please choose a treatment, or "Not sure yet".'
    if (s === 1 && !d.flexible) {
      if (!months.some(m => m.value === d.from)) e['qe-from'] = 'Please choose your earliest month, or tick "I\'m flexible".'
      if (!months.some(m => m.value === d.to) || (d.from && d.to < d.from)) e['qe-to'] = 'Please choose your latest month, or tick "I\'m flexible".'
    }
    if (s === 2 && !['0', '1', '2', '3'].includes(d.companions)) e['qe-comp-0'] = 'Please choose one option.'
    if (s === 3 && !RECORDS.some(([v]) => v === d.records)) e['qe-rec-yes'] = 'Please choose one option.'
    if (s === 4) {
      if (!d.fullName.trim()) e['qe-name'] = 'Please enter your name.'
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email.trim())) e['qe-email'] = 'Please enter a valid email address.'
      if (d.whatsapp.trim() && !/^\+?[\d\s()-]{6,25}$/.test(d.whatsapp.trim())) e['qe-wa'] = 'Please enter a phone number using digits, spaces and an optional +.'
      if (!d.country.trim()) e['qe-country'] = 'Please enter your country.'
      if (!consent) e['qe-consent'] = 'Please tick the consent box to send your enquiry.'
    }
    return e
  }

  const fail = (e: Record<string, string>) => {
    setErrors(e)
    const first = Object.keys(e)[0]
    if (first) document.getElementById(first)?.focus()
  }

  const next = () => {
    const e = validate(step)
    if (Object.keys(e).length) { fail(e); return }
    setErrors({})
    track('quote_step_complete', step)
    moved.current = true
    setD(prev => ({ ...prev, step: prev.step + 1 }))
  }

  const back = () => {
    setErrors({})
    setSubmitErr('')
    moved.current = true
    setD(prev => ({ ...prev, step: Math.max(0, prev.step - 1) }))
  }

  const submit = async () => {
    const e = validate(4)
    if (Object.keys(e).length) { fail(e); return }
    setErrors({})
    if (trap) { setDone({ ref: null, records: '', procedure: '' }); return }

    setSubmitErr('')
    setSubmitting(true)
    const opt = findQuoteOption(d.procedure)!
    const records = d.records as Records
    const travel = d.flexible
      ? { flexible: true, from: null, to: null }
      : { flexible: false, from: d.from, to: d.to }
    const companions = Number(d.companions)
    const contact: { fullName: string; email: string; whatsapp?: string; country: string } = {
      fullName: d.fullName.trim().slice(0, 150),
      email: d.email.trim().slice(0, 200),
      country: d.country.trim().slice(0, 80),
    }
    const wa = d.whatsapp.trim()
    if (wa) contact.whatsapp = wa.slice(0, 30)

    const payload = (caseRef: string) => ({
      status: 'new',
      caseRef,
      sourceChannel: 'quick-enquiry',
      procedure: opt.slug,
      procedureName: opt.name.slice(0, 119),
      travel,
      companions,
      recordsStatus: records,
      contact,
      consentGiven: true,
      createdAt: serverTimestamp(),
    })

    try {
      let caseRef = makeCaseRef()
      try {
        await setDoc(doc(db, 'enquiries', caseRef), payload(caseRef))
      } catch (err) {
        // An existing ID is an update, which the rules deny: same error code as an invalid payload.
        // Retry once with a new ref; an invalid payload fails again and reaches the outer catch.
        if ((err as { code?: string })?.code !== 'permission-denied') throw err
        caseRef = makeCaseRef()
        await setDoc(doc(db, 'enquiries', caseRef), payload(caseRef))
      }

      try {
        const dates = travel.flexible ? 'Esnek' : `${travel.from} – ${travel.to}`
        const text = [
          'Yeni hızlı teklif talebi (quick-enquiry).',
          '',
          `Ref: ${caseRef}`,
          `İşlem: ${opt.name}`,
          `Tarih: ${dates}`,
          `Refakatçi: ${companions === 3 ? '3 veya daha fazla' : companions}`,
          `Tetkik/rapor: ${RECORDS_TR[records]}`,
          '',
          'Detaylar Firebase panelinde (enquiries).',
        ].join('\n').slice(0, 499)
        await addDoc(collection(db, 'mail'), {
          to: 'kemalper@gmail.com',
          message: { subject: `Yeni OHT talebi — Ref: ${caseRef}`, text },
        })
      } catch (mailErr) {
        console.error('mail notification failed', mailErr)
      }

      try { window.sessionStorage.removeItem(DRAFT_KEY) } catch { /* ignore */ }
      track('quote_submit', 4)
      setDone({ ref: caseRef, records, procedure: opt.slug })
    } catch {
      setSubmitErr('We could not send your enquiry. Please check your connection and try again, or message us on WhatsApp.')
    } finally {
      setSubmitting(false)
    }
  }

  /* ---------- success ---------- */
  if (done) {
    const openWhatsApp = () => {
      // A button, not a link: GA outbound-click tracking would record the URL, which contains the ref.
      const text = `Hello, my reference is ${done.ref}. I'd like to send my scans/reports.`
      window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer')
    }
    return (
      <div className="qe">
        <style>{CSS}</style>
        <div className="qe-done">
          <h2 className="qe-h" ref={headingRef} tabIndex={-1}>Thank you. Your enquiry has been received.</h2>
          {done.ref && <p>Your reference is <b className="qe-ref">{done.ref}</b>. Please keep it if you contact us.</p>}
          <p>We aim to send your package quote within 48 hours of receiving the information we need.</p>
          {done.ref && done.records === 'yes' && (done.procedure === DBS_SLUG ? (
            <>
              <p>For deep brain stimulation, please also complete the DBS pre-assessment so the neurosurgical team has the details it needs.</p>
              <Link className="qe-btn" href="/treatments/dbs-assessment">Go to the DBS pre-assessment</Link>
            </>
          ) : (
            <>
              <p>You can send your scans or reports to us on WhatsApp. Please quote your reference.</p>
              <button type="button" className="qe-btn" onClick={openWhatsApp}>Send them on WhatsApp</button>
            </>
          ))}
          <p className="qe-small">This is not a medical consultation. If you need urgent care, contact your local emergency services.</p>
        </div>
      </div>
    )
  }

  /* ---------- steps ---------- */
  const err = (id: string) => errors[id]
  const fieldProps = (id: string) => ({
    id,
    'aria-invalid': err(id) ? true : undefined,
    'aria-describedby': err(id) ? `${id}-err` : undefined,
  })
  const errText = (id: string) => err(id) ? <div className="qe-msg" id={`${id}-err`}>{err(id)}</div> : null
  const hasErrors = Object.keys(errors).length > 0
  const isNeuro = NEURO_SLUGS.has(d.procedure)

  return (
    <div className="qe">
      <style>{CSS}</style>
      <form noValidate onSubmit={e => { e.preventDefault(); if (step < 4) next(); else submit() }}>
        <h2 className="qe-h" ref={headingRef} tabIndex={-1}>Step {step + 1} of 5: {TITLES[step]}</h2>

        {hasErrors && <div className="qe-alert" role="alert">Please check the highlighted {Object.keys(errors).length === 1 ? 'answer' : 'answers'}.</div>}

        {step === 0 && (
          <div className={'qe-f' + (err('qe-procedure') ? ' bad' : '')}>
            <label htmlFor="qe-procedure">Treatment<span aria-hidden="true">*</span></label>
            <select {...fieldProps('qe-procedure')} required value={d.procedure} onChange={e => set('procedure', e.target.value)}>
              <option value="">Select…</option>
              {QUOTE_GROUPS.map(g => (
                <optgroup key={g.label} label={g.label}>
                  {g.options.map(o => <option key={o.slug} value={o.slug}>{o.name}</option>)}
                </optgroup>
              ))}
            </select>
            {errText("qe-procedure")}
            {d.procedure === DBS_SLUG && (
              <p className="qe-note">For deep brain stimulation the neurosurgical team needs more detail. You can also complete the <Link href="/treatments/dbs-assessment">DBS pre-assessment</Link>.</p>
            )}
          </div>
        )}

        {step === 1 && (
          <>
            <label className="qe-check">
              <input type="checkbox" checked={d.flexible} onChange={e => { set('flexible', e.target.checked); if (e.target.checked) setErrors({}) }} />
              <span>I&apos;m flexible</span>
            </label>
            {!d.flexible && (
              <div className="qe-two">
                <div className={'qe-f' + (err('qe-from') ? ' bad' : '')}>
                  <label htmlFor="qe-from">Earliest month<span aria-hidden="true">*</span></label>
                  <select {...fieldProps('qe-from')} required value={d.from} onChange={e => set('from', e.target.value)}>
                    <option value="">Select…</option>
                    {months.map(m => <option key={m.value} value={m.value}>{m.label}</option>)}
                  </select>
                  {errText("qe-from")}
                </div>
                <div className={'qe-f' + (err('qe-to') ? ' bad' : '')}>
                  <label htmlFor="qe-to">Latest month<span aria-hidden="true">*</span></label>
                  <select {...fieldProps('qe-to')} required value={d.to} onChange={e => set('to', e.target.value)}>
                    <option value="">Select…</option>
                    {months.filter(m => !d.from || m.value >= d.from).map(m => <option key={m.value} value={m.value}>{m.label}</option>)}
                  </select>
                  {errText("qe-to")}
                </div>
              </div>
            )}
          </>
        )}

        {step === 2 && (
          <fieldset className={'qe-f' + (err('qe-comp-0') ? ' bad' : '')} aria-describedby={err('qe-comp-0') ? 'qe-comp-0-err' : 'qe-comp-hint'}>
            <legend>Travel companions<span aria-hidden="true">*</span></legend>
            <div className="qe-radios">
              {COMPANIONS.map(([v, l]) => (
                <label key={v} className="qe-radio">
                  <input type="radio" name="companions" id={`qe-comp-${v}`} value={v} checked={d.companions === v} onChange={() => set('companions', v)} />
                  <span>{l}</span>
                </label>
              ))}
            </div>
            {errText("qe-comp-0")}
            <p className="qe-note" id="qe-comp-hint">A travel companion&apos;s costs are added to your quote.</p>
          </fieldset>
        )}

        {step === 3 && (
          <fieldset className={'qe-f' + (err('qe-rec-yes') ? ' bad' : '')} aria-describedby={err('qe-rec-yes') ? 'qe-rec-yes-err' : undefined}>
            <legend>Scans or reports<span aria-hidden="true">*</span></legend>
            <div className="qe-radios">
              {RECORDS.map(([v, l]) => (
                <label key={v} className="qe-radio">
                  <input type="radio" name="records" id={`qe-rec-${v}`} value={v} checked={d.records === v} onChange={() => set('records', v)} />
                  <span>{l}</span>
                </label>
              ))}
            </div>
            {errText("qe-rec-yes")}
            {isNeuro && <p className="qe-note">For neurosurgery, MRI and clinical reports will be needed.</p>}
            <p className="qe-note">You do not need to send anything now.</p>
          </fieldset>
        )}

        {step === 4 && (
          <>
            <div className={'qe-f' + (err('qe-name') ? ' bad' : '')}>
              <label htmlFor="qe-name">Full name<span aria-hidden="true">*</span></label>
              <input {...fieldProps('qe-name')} type="text" required autoComplete="name" maxLength={150} value={d.fullName} onChange={e => set('fullName', e.target.value)} />
              {errText("qe-name")}
            </div>
            <div className={'qe-f' + (err('qe-email') ? ' bad' : '')}>
              <label htmlFor="qe-email">Email<span aria-hidden="true">*</span></label>
              <input {...fieldProps('qe-email')} type="email" required autoComplete="email" inputMode="email" maxLength={200} value={d.email} onChange={e => set('email', e.target.value)} />
              {errText("qe-email")}
            </div>
            <div className={'qe-f' + (err('qe-wa') ? ' bad' : '')}>
              <label htmlFor="qe-wa">WhatsApp number (optional)</label>
              <input {...fieldProps('qe-wa')} type="tel" autoComplete="tel" inputMode="tel" maxLength={30} placeholder="+44 …" value={d.whatsapp} onChange={e => set('whatsapp', e.target.value)} />
              {errText("qe-wa")}
            </div>
            <div className={'qe-f' + (err('qe-country') ? ' bad' : '')}>
              <label htmlFor="qe-country">Country of residence<span aria-hidden="true">*</span></label>
              <input {...fieldProps('qe-country')} type="text" required autoComplete="country-name" maxLength={80} value={d.country} onChange={e => set('country', e.target.value)} />
              {errText("qe-country")}
            </div>

            <div className="qe-trap" aria-hidden="true">
              <label>Leave this empty<input tabIndex={-1} autoComplete="off" value={trap} onChange={e => setTrap(e.target.value)} /></label>
            </div>

            <div className={'qe-consent' + (err('qe-consent') ? ' bad' : '')}>
              <label>
                <input {...fieldProps('qe-consent')} type="checkbox" required checked={consent}
                  onChange={e => { setConsent(e.target.checked); setErrors(x => { const n = { ...x }; delete n['qe-consent']; return n }) }} />
                <span>I explicitly consent to Ocean Health &amp; Travel Ltd processing the information I give in this form, including the treatment I am interested in, and sharing it with the partner hospital so that I can receive a package quote. I am 18 or over. I understand this is not a medical consultation. See the <a href="/privacy-policy" target="_blank" rel="noopener noreferrer">privacy policy<span className="qe-sr"> (opens in a new tab)</span></a>.</span>
              </label>
              {errText("qe-consent")}
            </div>
          </>
        )}

        {submitErr && <div className="qe-alert" role="alert">{submitErr}</div>}

        <div className="qe-nav">
          {step > 0 && <button type="button" className="qe-btn qe-sec" onClick={back} disabled={submitting}>Back</button>}
          <button type="submit" className="qe-btn" disabled={submitting}>
            {step < 4 ? 'Next' : submitting ? 'Sending…' : 'Send enquiry'}
          </button>
        </div>
      </form>
    </div>
  )
}

const CSS = `
.qe{max-width:640px;color:#14213D}
.qe *{box-sizing:border-box}
.qe-h{font-family:'DM Serif Display',serif;font-weight:400;font-size:clamp(24px,3vw,30px);line-height:1.2;margin:0 0 1.25rem;outline:none}
.qe-h:focus-visible{outline:2px solid #0559F0;outline-offset:4px}
.qe-f{margin:0 0 1.2rem;border:0;padding:0;min-width:0}
.qe label,.qe legend{display:block;font-size:15px;font-weight:600;margin-bottom:.45rem;padding:0;color:#14213D}
.qe label>span[aria-hidden],.qe legend>span[aria-hidden]{color:#b3261e;margin-left:2px}
.qe input[type=text],.qe input[type=email],.qe input[type=tel],.qe select{width:100%;min-height:48px;padding:12px 14px;border:1px solid #94A3B8;border-radius:10px;background:#fff;font:inherit;font-size:16px;color:#14213D}
.qe select:disabled{background:#F3F7FE;color:#475569}
.qe input:focus-visible,.qe select:focus-visible{outline:2px solid #0559F0;outline-offset:1px}
.qe .bad input[type=text],.qe .bad input[type=email],.qe .bad input[type=tel],.qe .bad select{border-color:#b3261e}
.qe .bad legend{color:#b3261e}
.qe-two{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:0 1.25rem}
.qe-radios{display:grid;gap:.5rem}
.qe .qe-radio,.qe .qe-check{display:flex;align-items:center;gap:.75rem;min-height:48px;padding:.5rem .9rem;border:1px solid #DCE6F5;border-radius:10px;font-weight:400;font-size:16px;margin:0;cursor:pointer}
.qe .qe-check{margin-bottom:1.2rem;border:0;padding-left:0}
.qe-radio:has(input:checked){border-color:#0559F0;background:#E6EFFE}
.qe-radio input,.qe-check input,.qe-consent input{width:20px;height:20px;flex:none;margin:0;accent-color:#0559F0}
.qe-note{font-size:14px;color:#475569;margin:.6rem 0 0;line-height:1.5}
.qe-note a,.qe-consent a{color:#0559F0;text-decoration:underline}
.qe-msg{color:#b3261e;font-size:14px;margin-top:.4rem}
.qe-alert{background:#fdecea;color:#8c1d18;border-radius:10px;padding:.8rem 1rem;margin:0 0 1.1rem;font-size:15px}
.qe-consent{border:1px solid #DCE6F5;border-radius:12px;padding:1rem 1.1rem;margin:1.25rem 0}
.qe-consent.bad{border-color:#b3261e}
.qe .qe-consent label{display:flex;gap:.75rem;align-items:flex-start;font-weight:400;font-size:14.5px;line-height:1.55;margin:0}
.qe-consent input{margin-top:2px}
.qe-trap{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}
.qe-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.qe-nav{display:flex;gap:.75rem;flex-wrap:wrap;margin-top:1.5rem}
.qe-btn{display:inline-flex;align-items:center;justify-content:center;min-height:48px;min-width:44px;padding:12px 28px;border:2px solid #0559F0;border-radius:10px;background:#0559F0;color:#fff;font:inherit;font-weight:600;font-size:16px;cursor:pointer;text-decoration:none}
.qe-btn:hover{background:#0438A6;border-color:#0438A6}
.qe-btn:focus-visible{outline:2px solid #14213D;outline-offset:2px}
.qe-btn:disabled{opacity:.6;cursor:default}
.qe-sec{background:#fff;color:#0559F0}
.qe-sec:hover{background:#E6EFFE;color:#0438A6}
.qe-done{border:1px solid #DCE6F5;border-radius:16px;padding:1.75rem}
.qe-done p{font-size:16px;line-height:1.6;margin:0 0 1rem}
.qe-done .qe-btn{margin-bottom:1rem}
.qe-ref{font-size:18px;letter-spacing:.08em}
.qe-small{font-size:14px!important;color:#475569}
@media(max-width:700px){.qe-two{grid-template-columns:minmax(0,1fr)}.qe-nav .qe-btn{flex:1}.qe-done{padding:1.25rem}}
`
