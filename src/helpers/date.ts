export type DateInput = Date | number | string;

const toDate = (input: DateInput): Date => {
  return input instanceof Date ? input : new Date(input);
};

export const formatDate = (
  input: DateInput,
  locale: string = "en-US",
  options: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "short",
    day: "2-digit",
  }
): string => {
  const d = toDate(input);
  return new Intl.DateTimeFormat(locale, options).format(d);
};
