import { base44 } from '@/api/base44Client';

// Must be called directly from a click handler (opens a tab before any await when framed).
export default async function startCheckout(productId) {
  const framed = window.self !== window.top;
  const tab = framed ? window.open('', '_blank') : null;
  if (framed && !tab) throw new Error('Allow popups to continue to checkout.');
  try {
    const res = await base44.functions.invoke('create-checkout', { productId });
    const url = res.data.redirectUrl;
    if (tab) { tab.opener = null; tab.location.replace(url); } else { window.location.assign(url); }
  } catch (err) {
    tab?.close();
    throw err;
  }
}