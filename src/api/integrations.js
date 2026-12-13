import { base44 } from './base44Client';

// AI, email and other credit-using integrations run only in backend functions.
// File uploads stay available to the browser.
export const UploadFile = base44.integrations.Core.UploadFile;