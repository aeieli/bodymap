import { z } from 'zod';
import reviewsJson from '../content/reviews.json';

// A clinician's sign-off on one page. The list stays empty until a reviewer exists; pages then show the name and date
// instead of the "not yet reviewed" line, and the page's structured data gains reviewedBy and lastReviewed.
export const ReviewSchema = z.object({
  path: z.string().regex(/^\/([a-z0-9-]+\/)+$/, 'a page path with a trailing slash'),
  name: z.string().trim().min(1),
  /** Title and workplace as the reviewer wants them shown: 主任医师，某某医院急诊科. */
  credential: z.string().trim().min(1),
  date: z.iso.date(),
});
export type Review = z.infer<typeof ReviewSchema>;

export const REVIEWS: ReadonlyMap<string, Review> = new Map(
  z.array(ReviewSchema).parse(reviewsJson).map((review) => [review.path, review]),
);
