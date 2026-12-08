// Un jour est noté « AAAA-MM-JJ », dans le fuseau horaire du téléphone.
const pad = (value: number) => String(value).padStart(2, '0');

export function toLocalDate(date: Date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function atTime(localDate: string, hours: number, minutes: number) {
  const [year, month, day] = localDate.split('-').map(Number);
  return new Date(year, month - 1, day, hours, minutes);
}

export function addDays(localDate: string, count: number) {
  // Midi évite les erreurs les jours de changement d'heure.
  const date = atTime(localDate, 12, 0);
  date.setDate(date.getDate() + count);
  return toLocalDate(date);
}

/** Lundi de la semaine qui contient ce jour. */
export function startOfWeek(localDate: string) {
  return addDays(localDate, -((atTime(localDate, 12, 0).getDay() + 6) % 7));
}

export function weekDays(monday: string) {
  return Array.from({ length: 7 }, (_, index) => addDays(monday, index));
}

export function formatTime(date: Date) {
  return `${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

const WEEKDAYS = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'];
const MONTHS = [
  'janvier', 'février', 'mars', 'avril', 'mai', 'juin',
  'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre',
];

function formatDate(localDate: string, today: string) {
  const date = atTime(localDate, 12, 0);
  const year = localDate.slice(0, 4) === today.slice(0, 4) ? '' : ` ${date.getFullYear()}`;
  const day = date.getDate() === 1 ? '1er' : date.getDate();
  return `${day} ${MONTHS[date.getMonth()]}${year}`;
}

export function formatWeekday(localDate: string) {
  return WEEKDAYS[atTime(localDate, 12, 0).getDay()];
}

export function formatDay(localDate: string, today: string) {
  if (localDate === today) return 'Aujourd’hui';
  if (localDate === addDays(today, -1)) return 'Hier';
  return `${formatWeekday(localDate)} ${formatDate(localDate, today)}`;
}

export function formatWeek(monday: string, today: string) {
  if (monday === startOfWeek(today)) return 'Cette semaine';
  return `Du ${formatDate(monday, today)} au ${formatDate(addDays(monday, 6), today)}`;
}

/** Ajoute le « : » pendant la saisie : 1430 devient 14:30. */
export function maskTime(text: string) {
  const digits = text.replace(/\D/g, '').slice(0, 4);
  return digits.length > 2 ? `${digits.slice(0, 2)}:${digits.slice(2)}` : digits;
}

export function parseTime(text: string) {
  const match = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(text);
  return match ? { hours: Number(match[1]), minutes: Number(match[2]) } : null;
}
