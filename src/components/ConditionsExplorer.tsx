import { useId, useState, type KeyboardEvent } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import type { ConditionItem } from '../data/translations';

interface ConditionsExplorerProps {
  items: ConditionItem[];
  signsLabel: string;
  approachLabel: string;
  whenLabel: string;
  ctaPrefix: string;
}

export default function ConditionsExplorer({
  items,
  signsLabel,
  approachLabel,
  whenLabel,
  ctaPrefix,
}: ConditionsExplorerProps) {
  const baseId = useId();
  const [activeIndex, setActiveIndex] = useState(0);
  const current = items[activeIndex] ?? items[0];

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let next = idx;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      next = (idx + 1) % items.length;
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      next = (idx - 1 + items.length) % items.length;
    } else if (e.key === 'Home') {
      next = 0;
    } else if (e.key === 'End') {
      next = items.length - 1;
    } else {
      return;
    }
    e.preventDefault();
    setActiveIndex(next);
    const btn = document.getElementById(`${baseId}-tab-${next}`);
    btn?.focus();
  };

  const handleInquire = (topicName: string) => {
    window.dispatchEvent(new CustomEvent('select-clinical-topic', { detail: { topic: topicName } }));
    const target = document.getElementById('contact');
    if (target) {
      if (window.__lenis) {
        window.__lenis.scrollTo(target, { offset: -84, duration: 1.0 });
      } else {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
      {/* Left rail: navigable clinical index */}
      <div className="lg:col-span-5">
        <div
          role="tablist"
          aria-orientation="vertical"
          className="flex flex-col divide-y divide-[#DED9CE] border-y border-[#DED9CE]"
        >
          {items.map((item, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={item.id}
                id={`${baseId}-tab-${idx}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`${baseId}-panel`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setActiveIndex(idx)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                className={`group flex min-h-[60px] w-full items-center justify-between gap-4 px-4 py-4 text-left transition-colors ${
                  isSelected
                    ? 'bg-[#0E1A2B] text-[#F7F6F2]'
                    : 'bg-transparent text-[#101B2D] hover:bg-[#EFECE5]'
                }`}
              >
                <span className="font-serif text-2xl font-medium leading-snug tracking-tight sm:text-[1.65rem]">
                  {item.shortLabel}
                </span>
                <ArrowRight
                  aria-hidden="true"
                  className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                    isSelected
                      ? 'translate-x-0.5 text-[#D4A95D]'
                      : 'text-[#435266] group-hover:translate-x-1 group-hover:text-[#101B2D]'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Right panel: full clinical context */}
      <div className="lg:col-span-7">
        <div
          id={`${baseId}-panel`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${activeIndex}`}
          className="flex h-full flex-col justify-between rounded-2xl border border-[#DED9CE] bg-white p-6 shadow-[0_18px_48px_-28px_rgba(16,27,45,0.16)] sm:p-9 lg:p-10"
        >
          <div>
            <h3 className="font-serif text-3xl font-medium leading-[1.15] text-[#101B2D] sm:text-4xl">
              {current.name}
            </h3>
            <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-[#435266] sm:text-[1.0625rem]">
              {current.summary}
            </p>

            <div className="mt-8 border-t border-[#EFECE5] pt-7">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#7F571B]">
                {signsLabel}
              </p>
              <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {current.signs.map((sign) => (
                  <li key={sign} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#101B2D]">
                    <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EFECE5] text-[#1C4B73]">
                      <Check className="h-3 w-3" aria-hidden="true" />
                    </span>
                    <span>{sign}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#EFECE5] pt-7 sm:grid-cols-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#1C4B73]">
                  {approachLabel}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-[#435266]">{current.approach}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#285F4E]">
                  {whenLabel}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-[#435266]">{current.whenToSeek}</p>
              </div>
            </div>
          </div>

          <div className="mt-9 flex flex-wrap items-center justify-between gap-4 border-t border-[#EFECE5] pt-6">
            <button
              type="button"
              onClick={() => handleInquire(current.shortLabel)}
              className="btn-primary w-full sm:w-auto"
            >
              <span>{ctaPrefix}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
