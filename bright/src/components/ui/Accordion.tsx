import { useState, type ReactNode } from "react";
import classNames from "classnames";
import { FiChevronDown } from "react-icons/fi";
import { AnimatePresence, motion } from "motion/react";

interface AccordionProps {
  title: ReactNode;
  children: ReactNode;
  defaultOpen?: boolean;
  className?: string;
}

const Accordion = ({ title, children, defaultOpen = false, className }: AccordionProps) => {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className={classNames("rounded-lg border border-gray-200", className)}>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between px-4 py-3 text-left font-medium text-gray-800"
      >
        {title}
        <FiChevronDown className={classNames("transition-transform", open && "rotate-180")} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 text-sm text-gray-600">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Accordion;
