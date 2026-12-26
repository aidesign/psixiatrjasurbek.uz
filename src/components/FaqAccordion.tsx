import { useId, useState } from 'react';
import { Plus } from 'lucide-react';
import type { FaqItem } from '../data/translations';

interface FaqAccordionProps {
  items: FaqItem[];
}

export default function FaqAccordion({ items }: FaqAccordionProps) {
  const baseId = useId();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#DED9CE] border-y border-[#DED9CE]">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `${baseId}-panel-${idx}`;
        const buttonId = `${baseId}-btn-${idx}`;

        return (
          <div key={item.question} className="py-1">
            <h3 className="font-serif text-xl font-medium text-[#101B2D] sm:text-2xl">
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex min-h-[64px] w-full items-center justify-between gap-6 py-4 text-left transition-colors hover:text-[#1C4B73]"
              >
                <span>{item.question}</span>
                <span
                  aria-hidden="true"
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#DED9CE] transition-all duration-200 ${
                    isOpen ? 'rotate-45 border-[#0E1A2B] bg-[#0E1A2B] text-[#F7F6F2]' : 'bg-white text-[#101B2D]'
                  }`}
                >
                  <Plus className="h-4 w-4" />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              hidden={!isOpen}
              className="pb-6 pr-2 sm:pr-12"
            >
              <p className="max-w-[68ch] text-base leading-relaxed text-[#435266]">
                {item.answer}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
