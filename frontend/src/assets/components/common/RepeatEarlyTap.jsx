import { useEffect } from 'react';

// Repeats the last button tapped before React was ready, such as Get Quote (kept by the script in index.html)
const RepeatEarlyTap = () => {
  useEffect(() => { window.repeatEarlyTap?.(); }, []);
  return null;
};

export default RepeatEarlyTap;
