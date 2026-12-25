import React from 'react';
import { Link } from 'react-router-dom';
import SilentVideo from '../../common/SilentVideo.jsx';

// "How to swing a spectacle blind": 70-second animation without sound. Its source, checks and
// export script are in content-plan/videos/spectacle-blind/.
// SAFETY: the order of work in the video and in swingSteps (SpectacleBlind.jsx) must stay the same.
// Locks go on before pressure is released, and no stud comes out until the flanges are spread and
// seen to be clear. Change one, change the other.
const SRC = '/videos/how-to-swing-a-spectacle-blind.mp4';
const POSTER = '/images/how-to-swing-a-spectacle-blind-video.webp';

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
const SpectacleBlindVideo = ({ stepsLink = false }) => (
  <SilentVideo
    src={SRC}
    poster={POSTER}
    name="how to swing a spectacle blind from open to closed"
    seconds={70}
    size="6 MB"
    schema={schemas}
    play={[84.4, 44.3, 10]} // on the red disc
    quote={{ product: 'Spectacle Blind Flange', message: 'Spectacle blind: NPS __, Class __, facing __, material __, qty __', label: 'Quote for a spectacle blind' }}
  >
    70 seconds, no sound. Drawn for a 6 inch Class 150 joint.
    {stepsLink && (
      <>{' '}<Link to="/products/flanges/spectacle-blind-flange/#procedure" className="text-[#B91C1C] font-bold hover:underline">Read the six steps</Link></>
    )}
  </SilentVideo>
);

export default SpectacleBlindVideo;
