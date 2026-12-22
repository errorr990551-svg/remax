import React from 'react';
import ExportHubPage from './ExportHubPage.jsx';

// /export/uae/ is the import guide for UAE buyers; /export/united-arab-emirates/ is the supplier hub.
// Content for both lives in data/exportHubContent.js.
const ExportUAE = () => <ExportHubPage slugOverride="uae" />;

export default ExportUAE;
