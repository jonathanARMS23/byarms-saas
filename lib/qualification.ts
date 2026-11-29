export const qualificationVersion = '2026-11-build-ai-care-v1'
// Legacy values remain accepted for forms already open during the release.
export const choices = {
  offer: ['build', 'product', 'subscription', 'ai', 'care', 'unsure'],
  size: ['unspecified', 'small', '20-250', 'large', 'funded'],
  budget: ['1-3', '3-10', '10-35', '35plus', 'monthly', 'unknown', 'under15', '15-25', '25-50', '50plus'],
  timing: ['unspecified', '30', '90', 'later'], sponsor: ['unspecified', 'yes', 'no'], readiness: ['unspecified', 'ready', 'partial', 'unknown'],
} as const
export type Answers = { offer: string; size: string; budget: string; timing: string; sponsor: string; readiness: string; problem: string }
export const offerLabels: Record<string, string> = { build: 'Build', product: 'Build', subscription: 'Build Subscription', ai: 'AI', care: 'Care', unsure: 'Orientation' }
export function qualify(a: Answers) {
  // An orientation is not an eligibility decision or a budget promise.
  // Every request is reviewed; low/unknown budgets and company size never exclude a lead.
  const route = a.offer === 'unsure' ? 'clarify' : 'meeting'
  const factors = [a.readiness === 'ready', a.sponsor === 'yes']
  return { score: factors.filter(Boolean).length * 5, route, version: qualificationVersion, factors }
}
