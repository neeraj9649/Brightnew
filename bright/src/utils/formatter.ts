import dayjs from "dayjs";

export const formatDate = (value: string | Date | null | undefined, format = "DD MMM YYYY"): string =>
  value ? dayjs(value).format(format) : "-";

export const formatCurrency = (value: number, currency = "INR", locale = "en-IN"): string =>
  new Intl.NumberFormat(locale, { style: "currency", currency }).format(value);

export const fullName = (first?: string | null, last?: string | null): string =>
  [first, last].filter(Boolean).join(" ");
