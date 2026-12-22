import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Play } from 'lucide-react';
import { useQuotePopup } from '../../../context/QuotePopupContext';
import usePageSchema from '../../common/usePageSchema.js';

// "How to swing a spectacle blind": 70-second animation without sound. Its source, checks and
// export script are in content-plan/videos/spectacle-blind/.
// SAFETY: the order of work in the video and in swingSteps (SpectacleBlind.jsx) must stay the same.
// Locks go on before pressure is released, and no stud comes out until the flanges are spread and
// seen to be clear. Change one, change the other.
const SRC = '/videos/how-to-swing-a-spectacle-blind.mp4';
const POSTER = '/images/how-to-swing-a-spectacle-blind-video.webp';

// Google shows a video result only for pages made mainly to show one video, so this markup only
// describes the video; don't expect a video result for a product page or an article.
const schemas = [{
  '@context': 'https://schema.org',
  '@type': 'VideoObject',
  'name': 'How to Swing a Spectacle Blind: Open to Closed in 6 Steps',
  'description': 'A 70-second animation, without sound, of a spectacle blind (figure-8 blind) being swung from open to closed: isolate and lock, loosen every stud, spread the flanges, swing on the pivot stud, fit new gaskets, then tighten and test.',
  'thumbnailUrl': `https://remaxforge.com${POSTER}`,
  'uploadDate': '2026-12-23T00:00:00+05:30',
  'duration': 'PT1M10S',
  'contentUrl': `https://remaxforge.com${SRC}`,
}];

// stepsLink: for pages that do not print the six steps next to the video (it has no spoken text)
const SpectacleBlindVideo = ({ stepsLink = false }) => {
  const { openQuotePopup } = useQuotePopup();
  const video = useRef(null);
  const [started, setStarted] = useState(false);
  usePageSchema(schemas);

  const play = () => {
    video.current.focus();
    video.current.play().catch(() => {}); // the browser's own controls stay available
  };

  return (
    <figure className="-mx-8 md:mx-auto max-w-4xl">
      <div className="relative">
        {/* preload="none": nothing of the 6 MB file loads until someone presses play.
            No playsInline: iPhones then open it full screen, where the captions are easy to read. */}
        <video
          ref={video}
          controls
          preload="none"
          loading="lazy"
          poster={POSTER}
          width="1920"
          height="1080"
          onPlay={() => setStarted(true)}
          aria-label="Video: how to swing a spectacle blind from open to closed, 70 seconds, no sound"
          className="block w-full h-auto aspect-video bg-white border-y md:border border-slate-200 md:rounded-xl"
        >
          <source src={SRC} type="video/mp4" />
          <a href={SRC}>Download the video (MP4, 6 MB)</a>
        </video>
        {/* Sits on the red disc in the thumbnail. Only for a mouse: phones and tablets show their own large play button. */}
        {!started && (
          <button
            type="button"
            onClick={play}
            aria-label="Play the video: how to swing a spectacle blind"
            className="hidden [@media(hover:hover)]:flex absolute left-[84.4%] top-[44.3%] -translate-x-1/2 -translate-y-1/2 w-[10%] aspect-square rounded-full bg-white text-[#D71920] items-center justify-center shadow-lg hover:scale-110 transition-transform cursor-pointer"
          >
            <Play fill="currentColor" className="w-[46%] h-[46%] ml-[7%]" aria-hidden="true" />
          </button>
        )}
      </div>
      <figcaption className="mt-4 px-8 md:px-0 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm text-slate-600">
        <span>
          70 seconds, no sound. Drawn for a 6 inch Class 150 joint.
          {stepsLink && (
            <>{' '}<Link to="/products/flanges/spectacle-blind-flange/#procedure" className="text-[#B91C1C] font-bold hover:underline">Read the six steps</Link></>
          )}
        </span>
        <button
          type="button"
          onClick={() => openQuotePopup('Spectacle Blind Flange', 'Spectacle blind: NPS __, Class __, facing __, material __, qty __')}
          className="self-start sm:self-auto shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0F172A] hover:bg-[#D71920] text-white font-bold transition-colors"
        >
          Quote for a spectacle blind <ArrowRight size={14} aria-hidden="true" />
        </button>
      </figcaption>
    </figure>
  );
};

export default SpectacleBlindVideo;
