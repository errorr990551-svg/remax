import React, { useRef, useState } from 'react';
import { ArrowRight, Play } from 'lucide-react';
import { useQuotePopup } from '../../context/QuotePopupContext';
import usePageSchema from './usePageSchema.js';

/**
 * Our short animations without sound. Their sources, checks and export scripts are in content-plan/videos/.
 * src, poster: files in public/   seconds, size: for the text next to the video, such as "6 MB"
 * schema: the VideoObject block. Google shows a video result only for pages made mainly to show one video,
 *         so this markup only describes the video; don't expect a video result for a product page or an article.
 * play: where the mouse play button sits on the thumbnail, in percent [left, top, width]
 * quote: { product, message, label }   children: the caption
 * box, inset: outer margins and caption padding, to fit the page around it
 */
const SilentVideo = ({ src, poster, name, seconds, size, schema, play: [left, top, width], quote, children, box = '-mx-8 md:mx-auto max-w-4xl', inset = 'px-8 md:px-0' }) => {
  const { openQuotePopup } = useQuotePopup();
  const video = useRef(null);
  const [started, setStarted] = useState(false);
  usePageSchema(schema);

  const play = () => {
    video.current.focus();
    video.current.play().catch(() => {}); // the browser's own controls stay available
  };

  return (
    <figure className={box}>
      <div className="relative">
        {/* preload="none": nothing of the file loads until someone presses play.
            No playsInline: iPhones then open it full screen, where the captions are easy to read. */}
        <video
          ref={video}
          controls
          preload="none"
          loading="lazy"
          poster={poster}
          width="1920"
          height="1080"
          onPlay={() => setStarted(true)}
          aria-label={`Video: ${name}, ${seconds} seconds, no sound`}
          className="block w-full h-auto aspect-video bg-white border-y md:border border-slate-200 md:rounded-xl"
        >
          <source src={src} type="video/mp4" />
          <a href={src}>Download the video (MP4, {size})</a>
        </video>
        {/* Only for a mouse: phones and tablets show their own large play button. */}
        {!started && (
          <button
            type="button"
            onClick={play}
            aria-label={`Play the video: ${name}`}
            style={{ left: `${left}%`, top: `${top}%`, width: `${width}%` }}
            className="hidden [@media(hover:hover)]:flex absolute -translate-x-1/2 -translate-y-1/2 aspect-square rounded-full bg-white text-[#D71920] items-center justify-center shadow-lg hover:scale-110 transition-transform cursor-pointer"
          >
            <Play fill="currentColor" className="w-[46%] h-[46%] ml-[7%]" aria-hidden="true" />
          </button>
        )}
      </div>
      <figcaption className={`mt-4 ${inset} flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm text-slate-600`}>
        <span>{children}</span>
        <button
          type="button"
          onClick={() => openQuotePopup(quote.product, quote.message)}
          className="self-start sm:self-auto shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0F172A] hover:bg-[#D71920] text-white font-bold transition-colors"
        >
          {quote.label} <ArrowRight size={14} aria-hidden="true" />
        </button>
      </figcaption>
    </figure>
  );
};

export default SilentVideo;
