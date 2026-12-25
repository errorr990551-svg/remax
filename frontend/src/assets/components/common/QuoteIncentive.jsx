// Shared form incentive badge, shown on every quote/contact form. Two short lines, so the fields stay in the first
// screen of a phone. IncentiveTerms belongs in the same form, under the button.
export default function QuoteIncentive({ className = '' }) {
  return (
    <div data-incentive className={`flex flex-wrap gap-x-5 gap-y-0.5 rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-2 text-left text-[13px] font-bold leading-snug tracking-tight text-slate-900 sm:px-3 sm:text-sm sm:tracking-normal ${className}`}>
      <span>⚡ Written quote in 30 minutes</span>
      <span>🎁 Free Amazon gift card on every qualified RFQ*</span>
    </div>
  );
}

export const IncentiveTerms = () => <p>*Include product, grade, size &amp; quantity. One per company.</p>;
