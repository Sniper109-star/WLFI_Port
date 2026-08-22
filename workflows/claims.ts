import { sleep } from 'workflow'

async function recordClaimReview(claimId: string) {
  'use step'
  return { claimId, reviewedAt: new Date().toISOString() }
}

export async function claimReviewWorkflow(claimId: string) {
  'use workflow'
  const review = await recordClaimReview(claimId)
  await sleep('1s')
  return review
}
