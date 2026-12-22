import { useState, type FormEvent } from 'react';
import { CheckCircle2, Clock, Star } from 'lucide-react';
import { academyApi } from '../../services/api';
import type { PublicReview, ScheduleDay } from '../../types/academy';
import { getLiveCampusStatus } from '../../utils/schedule';

interface ScheduleAndReviewsSectionProps {
  schedule: ScheduleDay[];
  reviews: PublicReview[];
  averageRating: number;
  totalVotes: number;
  onReviewAdded: (review: PublicReview, avg: number, total: number) => void;
}

function StarRow({ rating, size = 'w-4 h-4' }: { rating: number; size?: string }) {
  return (
    <div className="inline-flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`${size} ${
            star <= Math.round(rating)
              ? 'fill-primary text-primary'
              : 'text-gray-300'
          }`}
        />
      ))}
    </div>
  );
}

export function ScheduleAndReviewsSection({
  schedule,
  reviews,
  averageRating,
  totalVotes,
  onReviewAdded,
}: ScheduleAndReviewsSectionProps) {
  const status = getLiveCampusStatus();
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFeedback(null);

    try {
      const result = await academyApi.submitReview({
        name: name.trim(),
        phone: phone.trim(),
        rating,
        comment: comment.trim(),
      });
      onReviewAdded(result.review, result.averageRating, result.totalVotes);
      setName('');
      setPhone('');
      setRating(5);
      setComment('');
      setFeedback({
        type: 'success',
        message: 'Thank you! Your review has been published.',
      });
      setShowForm(false);
    } catch (err) {
      setFeedback({
        type: 'error',
        message:
          err instanceof Error
            ? err.message
            : 'Unable to submit review right now. Please try again.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="schedule"
      className="bg-cream py-16 sm:py-20 lg:py-24 border-b border-line-warm scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Schedule table */}
          <div className="lg:col-span-5 space-y-5">
            <div className="space-y-2">
              <p className="text-xs font-display font-bold uppercase tracking-[0.14em] text-primary-dark">
                Campus Schedule
              </p>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-charcoal tracking-[-0.02em]">
                Opening Hours
              </h2>
            </div>

            <div className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-md bg-white border border-line-warm text-sm">
              <span
                className={`w-2 h-2 rounded-full ${
                  status.isOpen ? 'bg-green-600' : 'bg-primary'
                }`}
              />
              <span className="font-display font-bold text-charcoal">
                Status: {status.label}
              </span>
              <span className="text-xs text-muted">&middot; {status.detail}</span>
            </div>

            <div className="bg-white rounded-xl border border-line-warm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="bg-charcoal text-white text-[11px] font-display uppercase tracking-wider">
                      <th className="px-4 py-3 font-semibold">Day</th>
                      <th className="px-4 py-3 font-semibold">Hours</th>
                      <th className="px-4 py-3 font-semibold">Lunch</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {schedule.map((row) => {
                      const isToday = row.day === status.todayName;
                      return (
                        <tr
                          key={row.day}
                          className={isToday ? 'bg-cream font-semibold' : 'bg-white'}
                        >
                          <td className="px-4 py-3 text-charcoal whitespace-nowrap">
                            {row.day}
                            {isToday && (
                              <span className="ml-2 text-[10px] font-display font-bold uppercase tracking-wider text-primary-dark">
                                Today
                              </span>
                            )}
                          </td>
                          <td
                            className={`px-4 py-3 whitespace-nowrap ${
                              row.isClosed ? 'text-muted' : 'text-charcoal-soft'
                            }`}
                          >
                            {row.isClosed ? 'Closed' : `${row.open} – ${row.close}`}
                          </td>
                          <td className="px-4 py-3 text-xs text-muted whitespace-nowrap">
                            {row.lunch}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              <div className="px-4 py-3 bg-cream/60 border-t border-line-warm flex items-center gap-2 text-xs text-charcoal-soft">
                <Clock className="w-3.5 h-3.5 text-primary shrink-0" />
                Timings shown in Indian Standard Time (IST)
              </div>
            </div>
          </div>

          {/* Student Reviews column */}
          <div id="reviews" className="lg:col-span-7 space-y-5 scroll-mt-24">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-2">
                <p className="text-xs font-display font-bold uppercase tracking-[0.14em] text-primary-dark">
                  Student Reviews
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-charcoal tracking-[-0.02em]">
                    {averageRating.toFixed(1)} / 5
                  </h2>
                  <StarRow rating={averageRating} size="w-5 h-5" />
                  <span className="text-sm text-charcoal-soft">
                    ({totalVotes} {totalVotes === 1 ? 'vote' : 'votes'})
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setShowForm((prev) => !prev);
                  setFeedback(null);
                }}
                className="shrink-0 inline-flex items-center justify-center px-4 py-2.5 rounded-md border border-charcoal bg-white hover:bg-charcoal hover:text-white text-charcoal font-display font-semibold text-sm transition-colors cursor-pointer"
              >
                {showForm ? 'Cancel' : 'Write a Review'}
              </button>
            </div>

            {feedback?.type === 'success' && (
              <div
                role="status"
                className="flex items-center gap-2 rounded-md px-4 py-3 bg-white border border-line-warm text-sm text-charcoal"
              >
                <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                {feedback.message}
              </div>
            )}

            {showForm && (
              <form
                onSubmit={handleSubmit}
                className="bg-white rounded-xl border border-line-warm p-5 sm:p-6 space-y-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="rev-name"
                      className="block text-xs font-display font-semibold uppercase tracking-wider text-charcoal-soft mb-1"
                    >
                      Name *
                    </label>
                    <input
                      id="rev-name"
                      type="text"
                      required
                      minLength={2}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full px-3 py-2 rounded-md border border-line text-sm focus:border-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="rev-phone"
                      className="block text-xs font-display font-semibold uppercase tracking-wider text-charcoal-soft mb-1"
                    >
                      Phone Number * (kept private)
                    </label>
                    <input
                      id="rev-phone"
                      type="tel"
                      required
                      pattern="[0-9+\s\-]{8,15}"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Not displayed publicly"
                      className="w-full px-3 py-2 rounded-md border border-line text-sm focus:border-primary focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-display font-semibold uppercase tracking-wider text-charcoal-soft mb-1.5">
                    Rating *
                  </span>
                  <div className="flex items-center gap-1.5">
                    {[1, 2, 3, 4, 5].map((value) => (
                      <button
                        key={value}
                        type="button"
                        onClick={() => setRating(value)}
                        aria-label={`Rate ${value} star${value > 1 ? 's' : ''}`}
                        className="p-1 cursor-pointer"
                      >
                        <Star
                          className={`w-6 h-6 transition-colors ${
                            value <= rating
                              ? 'fill-primary text-primary'
                              : 'text-gray-300 hover:text-orange-300'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="rev-comment"
                    className="block text-xs font-display font-semibold uppercase tracking-wider text-charcoal-soft mb-1"
                  >
                    Comment *
                  </label>
                  <textarea
                    id="rev-comment"
                    rows={3}
                    required
                    minLength={3}
                    maxLength={600}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Share your learning experience at SAI Academy..."
                    className="w-full px-3 py-2 rounded-md border border-line text-sm focus:border-primary focus:outline-none resize-none"
                  />
                </div>

                {feedback?.type === 'error' && (
                  <p role="alert" className="text-xs text-red-700 font-medium">
                    {feedback.message}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-md bg-primary hover:bg-primary-dark disabled:opacity-60 text-white font-display font-semibold text-sm transition-colors cursor-pointer"
                >
                  {submitting ? 'Submitting...' : 'Submit Review'}
                </button>
              </form>
            )}

            {/* Review cards grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {reviews.map((review) => (
                <article
                  key={review.id}
                  className="bg-white rounded-xl border border-line-warm p-5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <StarRow rating={review.rating} />
                      <span className="text-xs text-muted">{review.postedOn}</span>
                    </div>
                    <p className="text-[15px] text-charcoal leading-relaxed">
                      &ldquo;{review.comment}&rdquo;
                    </p>
                  </div>
                  <p className="text-xs font-display font-bold text-charcoal-soft border-t border-line pt-3">
                    {review.name}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
