import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { FaPaperPlane } from "react-icons/fa";
import { toast } from "sonner";

/** Newsletter sign-up. Native validation: valid email + privacy consent are both required. */
const FooterNewsletter = () => {
  const [email, setEmail] = useState("");
  const [agreed, setAgreed] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    // ponytail: no newsletter API yet. Call it here, e.g. apiRequest({ url: "/api/newsletter", method: "POST", data: { email } })
    toast.success("Thanks! You're subscribed.");
    setEmail("");
    setAgreed(false);
  };

  return (
    <form onSubmit={onSubmit} className="mt-4">
      <div className="flex overflow-hidden rounded-full bg-[#fbf3e4] shadow-[0_8px_20px_-10px_rgba(0,0,0,0.6)] focus-within:ring-2 focus-within:ring-gold">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Your email address"
          className="min-w-0 flex-1 bg-transparent px-5 py-3 text-[14px] text-ink outline-none placeholder:text-[#6b6b72]"
        />
        <button
          type="submit"
          aria-label="Subscribe"
          className="group grid w-14 shrink-0 cursor-pointer place-items-center rounded-full bg-gold text-ink transition-colors hover:bg-[#f7b54e]"
        >
          <FaPaperPlane className="text-[17px] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </button>
      </div>
      <label className="mt-4 flex cursor-pointer items-center gap-3 text-[14px] text-white/85">
        <input
          type="checkbox"
          required
          checked={agreed}
          onChange={(e) => setAgreed(e.target.checked)}
          className="h-5 w-5 cursor-pointer appearance-none rounded-[5px] border-[1.5px] border-gold bg-transparent transition-colors checked:bg-gold checked:bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 16 16%22><path d=%22M3.5 8.5l3 3 6-7%22 fill=%22none%22 stroke=%22%231c2654%22 stroke-width=%222.2%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22/></svg>')] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        />
        <span>
          I agree to the{" "}
          <Link to="/privacy-policy" className="underline decoration-gold underline-offset-4 hover:text-gold">
            Privacy Policy.
          </Link>
        </span>
      </label>
    </form>
  );
};

export default FooterNewsletter;
