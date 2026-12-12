import { base44 } from '@/api/base44Client';

export const UPGRADE_REQUIRED_EVENT = 'codeguard:upgrade-required';

// Calls the threat intelligence function. When the plan check refuses (403),
// broadcasts the upgrade message for the page to show and returns null.
export async function invokeThreatIntel(payload) {
  try {
    return await base44.functions.invoke('threatIntelligence', payload);
  } catch (error) {
    if (error.response?.status === 403) {
      const message = error.response?.data?.error || 'Upgrade required to use Threat Intelligence.';
      window.dispatchEvent(new CustomEvent(UPGRADE_REQUIRED_EVENT, { detail: message }));
      return null;
    }
    throw error;
  }
}