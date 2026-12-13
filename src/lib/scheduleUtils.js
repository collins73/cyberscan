export const FREQUENCIES = [
  { value: 'daily', label: 'Daily' },
  { value: 'weekly', label: 'Weekly' },
  { value: 'monthly', label: 'Monthly' },
];

// Next run after `from` for a frequency (matches the server's schedule logic).
export function nextRunFrom(frequency, from) {
  const d = new Date(from);
  if (frequency === 'hourly') d.setHours(d.getHours() + 1);
  else if (frequency === 'weekly') d.setDate(d.getDate() + 7);
  else if (frequency === 'monthly') d.setMonth(d.getMonth() + 1);
  else d.setDate(d.getDate() + 1);
  return d.toISOString();
}