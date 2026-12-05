import { getCountries, getCountryCallingCode, parsePhoneNumberFromString, type CountryCode } from "libphonenumber-js/max";
import metadata from "libphonenumber-js/metadata.max.json";

export type EnquiryCountry = CountryCode;

const names = new Intl.DisplayNames(["en"], { type: "region" });
const plans = metadata.countries;

export function enquiryPhoneCountry(country: EnquiryCountry, mobileOnly = true) {
  const callingCode = getCountryCallingCode(country);
  // In the library's numbering-plan format, the second number type is mobile.
  const plan = plans[country];
  const mobileLengths = plan?.[11]?.[1]?.[1];
  const lengths = mobileOnly && Array.isArray(mobileLengths) && mobileLengths.length ? mobileLengths : plan?.[3] ?? [];
  return {
    country,
    name: names.of(country) ?? country,
    code: `+${callingCode}`,
    maxDigits: Math.min(15 - callingCode.length, Math.max(...lengths, 0) || 15),
  };
}

export const enquiryPhoneCountries = getCountries().map((country) => enquiryPhoneCountry(country))
  .sort((a, b) => a.name.localeCompare(b.name, "en"));

function parseEnquiryNumber(country: EnquiryCountry, nationalPhone: string, mobileOnly: boolean) {
  const { code, maxDigits } = enquiryPhoneCountry(country, mobileOnly);
  if (!/^\d+$/.test(nationalPhone) || nationalPhone.length > maxDigits) return;
  const phone = parsePhoneNumberFromString(code + nationalPhone);
  if (phone?.country !== country || !phone.isValid()) return;
  return phone;
}

export function enquiryContactNumber(country: EnquiryCountry, nationalPhone: string): string | undefined {
  return parseEnquiryNumber(country, nationalPhone, false)?.number;
}

export function enquiryMobileNumber(country: EnquiryCountry, nationalPhone: string): string | undefined {
  const phone = parseEnquiryNumber(country, nationalPhone, true);
  if (!phone) return;
  const type = phone.getType();
  if (type === "MOBILE" || type === "FIXED_LINE_OR_MOBILE") return phone.number;
}
