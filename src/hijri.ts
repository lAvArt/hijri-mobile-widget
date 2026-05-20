export type HijriParts = {
  day: number;
  month: number;
  year: number;
  monthName: string;
  weekday: string;
  formattedFull: string;
  formattedFullAr: string;
};

const enLong = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});
const enNumeric = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', {
  day: 'numeric',
  month: 'numeric',
  year: 'numeric',
});
const arLong = new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

export function getHijri(date: Date = new Date()): HijriParts {
  const numericParts = enNumeric.formatToParts(date);
  const longParts = enLong.formatToParts(date);
  const pick = (parts: Intl.DateTimeFormatPart[], type: Intl.DateTimeFormatPartTypes) =>
    parts.find((p) => p.type === type)?.value ?? '';

  return {
    day: Number(pick(numericParts, 'day')) || 0,
    month: Number(pick(numericParts, 'month')) || 0,
    year: Number(pick(numericParts, 'year')) || 0,
    monthName: pick(longParts, 'month'),
    weekday: pick(longParts, 'weekday'),
    formattedFull: enLong.format(date),
    formattedFullAr: arLong.format(date),
  };
}
