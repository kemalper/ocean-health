// Treatment choices for the /quote quick enquiry, grouped like the Nav treatments menu.
import { PROCEDURES, PLASTIC } from '@/app/lib/procedures'

export type QuoteOption = { slug: string; name: string }
export type QuoteGroup = { label: string; options: QuoteOption[] }

const plastic: QuoteOption[] = [
  ...PROCEDURES.filter(p => (p.category ?? PLASTIC) === PLASTIC).map(p => ({ slug: p.slug, name: p.name })),
  { slug: 'rhinoplasty-istanbul', name: 'Rhinoplasty' },
].sort((a, b) => a.name.localeCompare(b.name))

export const QUOTE_GROUPS: QuoteGroup[] = [
  { label: 'Plastic surgery', options: [...plastic, { slug: 'plastic-surgery-istanbul', name: 'Plastic surgery: not sure which' }] },
  { label: 'Neurosurgery', options: [
    { slug: 'lumbar-disc-istanbul', name: 'Lumbar disc surgery' },
    { slug: 'cervical-disc-istanbul', name: 'Cervical disc surgery' },
    { slug: 'deep-brain-stimulation-turkey', name: 'Deep brain stimulation' },
    { slug: 'neurosurgery-istanbul', name: 'Neurosurgery: other or not sure' },
  ] },
  { label: 'Dental', options: [
    { slug: 'dental-implants-turkey', name: 'Dental implants' },
    { slug: 'dental-istanbul', name: 'Dental treatment' },
  ] },
  { label: 'Aesthetic medicine', options: [
    { slug: 'aesthetic-medicine-istanbul', name: 'Aesthetic medicine (non-surgical)' },
  ] },
  { label: 'More', options: [
    { slug: 'hair-transplant-istanbul', name: 'Hair transplant' },
    { slug: 'ophthalmology-istanbul', name: 'Eye surgery' },
    { slug: 'lasik-istanbul', name: 'LASIK' },
    { slug: 'knee-replacement-turkey', name: 'Knee replacement' },
    { slug: 'urology-istanbul', name: 'Urology' },
    { slug: 'health-check-up-istanbul', name: 'Health check-up' },
  ] },
  { label: 'Not sure yet', options: [{ slug: 'not-sure', name: 'Not sure yet' }] },
]

export const DBS_SLUG = 'deep-brain-stimulation-turkey'

export const NEURO_SLUGS = new Set([
  'lumbar-disc-istanbul', 'cervical-disc-istanbul', DBS_SLUG, 'neurosurgery-istanbul',
])

export function findQuoteOption(slug: string): QuoteOption | undefined {
  for (const g of QUOTE_GROUPS) {
    const o = g.options.find(x => x.slug === slug)
    if (o) return o
  }
  return undefined
}
