import React from 'react';
import { Link } from 'react-router-dom';
import SilentVideo from '../../common/SilentVideo.jsx';

// "How to read the marking on a flange": 60-second animation without sound. Its source, checks and
// export script are in content-plan/videos/flange-marking/. The same six parts are printed as a table in
// MtcEN10204Guide.jsx (#marking), and the same example is in the picture on the bulk orders page.
const SRC = '/videos/how-to-read-flange-marking.mp4';
const POSTER = '/images/how-to-read-flange-marking-video.webp';

const schemas = [{
  '@context': 'https://schema.org',
  '@type': 'VideoObject',
  'name': 'How to Read the Marking on a Flange and Match It to the Certificate',
  'description': 'A 60-second animation, without sound, that reads the six parts of a flange marking (maker, standard, pipe size, class, steel grade and heat number) and compares them with an EN 10204 3.1 certificate.',
  'thumbnailUrl': `https://remaxforge.com${POSTER}`,
  'uploadDate': '2026-12-25T00:00:00+05:30',
  'duration': 'PT1M',
  'contentUrl': `https://remaxforge.com${SRC}`,
}];

// For pages in the BuyerGuide layout. tableLink: for pages that do not print the six parts next to the video.
const FlangeMarkingVideo = ({ tableLink = false }) => (
  <SilentVideo
    src={SRC}
    poster={POSTER}
    name="how to read the marking on a flange and match it to the certificate"
    seconds={60}
    size="4 MB"
    schema={schemas}
    play={[70.3, 36.3, 9]} // over the bore
    box="-mx-4 sm:mx-0 max-w-3xl py-2"
    inset="px-4 sm:px-0"
    quote={{ product: 'Flanges in bulk', message: 'One line per item: type, size, class, facing, schedule, grade, quantity.\n1. \n2. \n3. \nCertificate: EN 10204 3.1\nDelivery town and date:', label: 'Send your flange list' }}
  >
    60 seconds, no sound. The example is an NPS 6 Class 300 flange in A105.
    {tableLink && (
      <>{' '}<Link to="/blogs/mtc-en10204-explained/#marking" className="text-[#B91C1C] font-bold hover:underline">Read it as a table</Link></>
    )}
  </SilentVideo>
);

export default FlangeMarkingVideo;
