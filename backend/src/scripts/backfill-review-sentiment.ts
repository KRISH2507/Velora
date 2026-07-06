import prisma from '../prisma/client';
import { backfillReviewSentiment } from '../services/review.service';

async function main() {
  const reviews = await prisma.review.findMany({ orderBy: { created_at: 'asc' } });
  console.log(`Backfilling sentiment for ${reviews.length} review(s)...\n`);

  for (const review of reviews) {
    const updated = await backfillReviewSentiment(review.id);
    const row = updated ?? review;
    console.log(
      `- ${row.guest_name} (${row.rating}★): sentiment=${row.sentiment ?? 'null'}, theme=${row.sentimentTheme ?? 'null'}, confidence=${row.sentimentConfidence ?? 'null'}`
    );
  }

  console.log('\nBackfill complete.');
}

main()
  .catch((e) => {
    console.error(e);
  })
  .finally(() => prisma.$disconnect());
