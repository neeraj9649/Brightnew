import type { FieldError } from "react-hook-form";

export const getErrorMessage = (error?: FieldError): string | undefined => error?.message;

export const requiredRule = (label: string) => ({ required: `${label} is required` });

export const emailRule = {
  required: "Email is required",
  pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Enter a valid email" },
};
