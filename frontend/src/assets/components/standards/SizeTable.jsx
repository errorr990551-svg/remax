import React from 'react';
import { useQuotePopup } from '../../context/QuotePopupContext.jsx';

// Size chart of a flange standard, with a Quote button in every row that opens the quote form for that size.
// The size (first column) and the button (last column) stay in view when the chart is wider than the phone.
// head: column titles, with the unit in the title and not in the cells.
// rows: arrays of short cells; a cell can be [main, small print under it].
// swipe: what a phone hides at first, such as 'the thickness'; shows a hint above the chart on phones.
// ask(row): { name, product, message }; name completes the button's label, "Quote for ...". Without ask there are no buttons.

const cell = (c) => (Array.isArray(c) ? <>{c[0]}<small className="block text-xs font-normal text-slate-600">{c[1]}</small></> : c);

// Tight enough for five columns and the button on a 360 px phone
const TABLE = 'w-full text-left text-[13px] leading-tight tabular-nums min-[380px]:text-[14px] sm:text-[15px] '
  + '[&_th]:px-1 [&_td]:px-1 [&_td]:py-1.5 [&_tbody_th]:py-1.5 [&_td]:whitespace-nowrap min-[380px]:[&_th]:px-1.5 min-[380px]:[&_td]:px-1.5 sm:[&_th]:px-3 sm:[&_td]:px-3 '
  + '[&_tr>:first-child]:pl-2.5 sm:[&_tr>:first-child]:pl-4 [&_tr>:last-child]:pr-2.5 sm:[&_tr>:last-child]:pr-4';

const SizeTable = ({ label, head, rows, ask, note, swipe }) => {
  const openQuotePopup = useQuotePopup()?.openQuotePopup;
  // The button column floats over the chart: a shadow shows that more columns pass under it
  const last = `sticky right-0 bg-inherit ${swipe ? 'shadow-[-7px_0_7px_-5px_rgba(15,23,42,0.35)] sm:shadow-none' : ''}`;
  return (
    <div className="py-2">
      {swipe && <p className="mb-2 text-sm text-slate-600 sm:hidden">Swipe the chart sideways to see {swipe}.</p>}
      <div className="overflow-x-auto rounded-lg border border-slate-300" tabIndex={0} role="region" aria-label={label}>
        <table className={TABLE}>
          <caption className="sr-only">{label}</caption>
          <thead>
            <tr className="bg-[#0F172A] text-white">
              {head.map((h, i) => (
                <th key={h} scope="col" className={`py-2.5 align-bottom text-[12px] font-semibold min-[380px]:text-[13px] sm:text-[15px] ${i ? '' : 'sticky left-0 z-10 bg-inherit'}`}>{h}</th>
              ))}
              {ask && <th scope="col" className={`${last} z-10`}><span className="sr-only">Ask for a quote</span></th>}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, n) => {
              const quote = ask?.(r);
              return (
                <tr key={n} className="border-t border-slate-200 odd:bg-white even:bg-slate-50">
                  <th scope="row" className="sticky left-0 bg-inherit whitespace-nowrap font-semibold text-[#0F172A]">{cell(r[0])}</th>
                  {r.slice(1).map((c, i) => <td key={i}>{cell(c)}</td>)}
                  {quote && (
                    <td className={`${last} text-right`}>
                      <button
                        type="button"
                        aria-label={`Quote for ${quote.name}`}
                        onClick={() => openQuotePopup?.(quote.product, quote.message)}
                        className="rounded border border-[#B3141A] bg-white px-1.5 py-1.5 text-[13px] font-bold text-[#B3141A] hover:bg-[#B3141A] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#D71920] sm:px-3"
                      >
                        Quote
                      </button>
                    </td>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {note && <p className="mt-2 max-w-3xl text-sm text-slate-600">{note}</p>}
    </div>
  );
};

export default SizeTable;
