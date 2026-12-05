import { LuCircleCheck } from "react-icons/lu";

type Props = { name: string; topic: string; onNewEnquiry: () => void };

export default function EnquiryConfirmation({ name, topic, onNewEnquiry }: Props) {
  return (
    <div className="grid gap-3 py-3 text-white">
      <div role="status" className="flex items-start gap-3 rounded-xl border border-white/20 bg-white/10 p-3">
        <LuCircleCheck className="mt-0.5 shrink-0 text-[#f2b84b]" size={20} aria-hidden />
        <div>
          <p className="font-semibold">Hey, {name}!</p>
          <p>We received your enquiry about {topic}.</p>
        </div>
      </div>
      <button type="button" onClick={onNewEnquiry} className="justify-self-start text-sm underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-gold">
        Send another enquiry
      </button>
    </div>
  );
}
