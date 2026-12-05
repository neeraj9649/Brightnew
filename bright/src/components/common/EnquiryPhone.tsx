import { useId, useRef, useState } from "react";
import { LuChevronDown } from "react-icons/lu";
import { enquiryPhoneCountries, enquiryPhoneCountry, type EnquiryCountry } from "../../services/enquiryPhone";

type Props = {
  country: EnquiryCountry;
  setCountry: (country: EnquiryCountry) => void;
  nationalPhone: string;
  setNationalPhone: (number: string) => void;
  mobileOnly?: boolean;
  label?: string;
  className?: string;
};

export default function EnquiryPhone({ country, setCountry, nationalPhone, setNationalPhone, label = "Phone number", mobileOnly = true, className }: Props) {
  const { name, code, maxDigits } = enquiryPhoneCountry(country, mobileOnly);
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const pickerId = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const phoneInput = useRef<HTMLInputElement>(null);
  const query = search.trim().toLowerCase();
  const countries = enquiryPhoneCountries.filter((option) =>
    option.name.toLowerCase().includes(query) || option.code.includes(query));

  return (
    <div className={className}>
      <div
        className="relative shrink-0"
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape" && open) {
            event.preventDefault();
            event.stopPropagation();
            setOpen(false);
            trigger.current?.focus();
          }
        }}
      >
        <button
          ref={trigger}
          type="button"
          aria-label="Country calling code"
          aria-expanded={open}
          aria-controls={open ? pickerId : undefined}
          title={`${name} (${code})`}
          onClick={() => {
            setSearch("");
            setOpen(!open);
          }}
          className="flex items-center gap-1 border-r border-ink/15 pr-2 text-sm font-semibold text-ink"
        >
          {code}<LuChevronDown aria-hidden />
        </button>
        {open && (
          <div id={pickerId} className="absolute left-0 top-full z-30 mt-2 w-60 max-w-[calc(100vw-4rem)] rounded-xl border border-ink/15 bg-white p-2 text-ink shadow-xl">
            <input
              autoFocus
              aria-label="Search countries or calling codes"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              onKeyDown={(event) => { if (event.key === "Enter") event.preventDefault(); }}
              placeholder="Search countries or codes"
              className="mb-1 w-full rounded-md border border-ink/20 px-2 py-1 text-sm"
            />
            <div className="h-56 overflow-y-auto overscroll-contain">
              {countries.map((option) => (
                <button
                  key={option.country}
                  type="button"
                  aria-pressed={country === option.country}
                  onClick={() => {
                    if (country !== option.country) setCountry(option.country);
                    setOpen(false);
                    phoneInput.current?.focus();
                  }}
                  className="flex w-full items-center justify-between gap-2 rounded-md px-2 py-2 text-left text-sm hover:bg-ink/5 focus-visible:outline-2 focus-visible:outline-gold aria-pressed:bg-ink/10"
                >
                  <span>{option.name}</span><span className="shrink-0">{option.code}</span>
                </button>
              ))}
              {!countries.length && <p className="px-2 py-2 text-sm">No matching countries</p>}
            </div>
          </div>
        )}
      </div>
      <input
        ref={phoneInput}
        aria-label={label}
        name="phone"
        autoComplete="tel-national"
        type="tel"
        inputMode="numeric"
        required
        maxLength={maxDigits}
        value={nationalPhone}
        onChange={(event) => {
          const value = event.target.value.trim();
          const local = value.startsWith(code) ? value.slice(code.length) : value;
          setNationalPhone(local.replace(/\D/g, "").slice(0, maxDigits));
        }}
        placeholder={label}
        className="min-w-0 flex-1 bg-transparent outline-none"
      />
    </div>
  );
}
