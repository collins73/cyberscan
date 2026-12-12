const KEY = 'codeguard_feedback_snooze_until';
const SNOOZE_MS = 14 * 24 * 60 * 60 * 1000;
export const SCAN_COMPLETE_EVENT = 'codeguard:scan-complete';
export const OPEN_FEEDBACK_EVENT = 'codeguard:open-feedback';

export function isSnoozed() {
  return Number(localStorage.getItem(KEY) || 0) > Date.now();
}

export function snooze() {
  localStorage.setItem(KEY, String(Date.now() + SNOOZE_MS));
}

export function notifyScanComplete() {
  window.dispatchEvent(new Event(SCAN_COMPLETE_EVENT));
}