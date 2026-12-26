import { useEffect, useRef, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { DOCTOR_CONTACTS, LOCALE_PATHS, withBase, type Locale } from '../data/profile';
import type { SiteContent } from '../data/translations';
import { BrandMonogram } from './BrandMark';

interface HeaderNavProps {
  locale: Locale;
  nav: SiteContent['nav'];
}

const LOCALE_OPTIONS: Array<{ code: Locale; label: string; name: string }> = [
  { code: 'uz', label: 'UZ', name: 'O‘zbekcha' },
  { code: 'ru', label: 'RU', name: 'Русский' },
  { code: 'en', label: 'EN', name: 'English' },
];

const BRAND_SUBTITLE: Record<Locale, string> = {
  uz: 'Shox MED · Psixiatriya',
  ru: 'Shox MED · Психиатрия',
  en: 'Shox MED · Psychiatry',
};

export default function HeaderNav({ locale, nav }: HeaderNavProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const drawerRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const dialog = drawerRef.current;
    if (!dialog) return;
    if (menuOpen) {
      if (!dialog.open) {
        dialog.showModal();
        window.__lenis?.stop();
      }
    } else if (dialog.open) {
      dialog.close();
      window.__lenis?.start();
    }
  }, [menuOpen]);

  useEffect(() => {
    const dialog = drawerRef.current;
    if (!dialog) return;
    const onClose = () => {
      setMenuOpen(false);
      window.__lenis?.start();
    };
    dialog.addEventListener('close', onClose);
    return () => dialog.removeEventListener('close', onClose);
  }, []);

  const links = [
    { href: '#specialties', label: nav.specialties },
    { href: '#philosophy', label: nav.philosophy },
    { href: '#biography', label: nav.about },
    { href: '#research', label: nav.research },
    { href: '#faq', label: nav.faq },
  ];

  const handleMobileLink = (href: string) => {
    setMenuOpen(false);
    window.setTimeout(() => {
      const target = document.querySelector<HTMLElement>(href);
      if (target) {
        if (window.__lenis) {
          window.__lenis.scrollTo(target, { offset: -84, duration: 0.9 });
        } else {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }, 60);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-colors duration-200 ${
          scrolled
            ? 'border-b border-[#DED9CE]/90 bg-[#F7F6F2]/94 backdrop-blur-md'
            : 'border-b border-transparent bg-[#F7F6F2]'
        }`}
      >
        <div className="mx-auto flex h-20 max-w-[1320px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
          {/* Brand wordmark */}
          <a
            href={withBase(LOCALE_PATHS[locale])}
            className="flex min-h-[44px] items-center gap-3 text-[#101B2D] no-underline"
          >
            <BrandMonogram className="h-9 w-9 shrink-0" />
            <span className="flex flex-col leading-none">
              <span className="font-serif text-[1.35rem] font-semibold tracking-tight">
                Dr. Jasurbek
              </span>
              <span className="mt-0.5 text-[11px] font-medium text-[#435266]">
                {BRAND_SUBTITLE[locale]}
              </span>
            </span>
          </a>

          {/* Primary desktop nav */}
          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
            {links.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="editorial-link py-2 text-sm font-medium text-[#101B2D] transition-colors hover:text-[#1C4B73]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right actions: trilingual switcher + primary CTA + mobile button */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <nav
              aria-label="Language"
              className="hidden items-center rounded-full border border-[#DED9CE] bg-white p-1 sm:flex"
            >
              {LOCALE_OPTIONS.map((opt) => {
                const active = opt.code === locale;
                return (
                  <a
                    key={opt.code}
                    href={withBase(LOCALE_PATHS[opt.code])}
                    hrefLang={opt.code}
                    aria-current={active ? 'page' : undefined}
                    aria-label={opt.name}
                    className={`inline-flex min-h-[34px] min-w-[38px] items-center justify-center rounded-full px-2.5 text-xs font-semibold transition ${
                      active
                        ? 'bg-[#0E1A2B] text-[#F7F6F2]'
                        : 'text-[#435266] hover:text-[#101B2D]'
                    }`}
                  >
                    {opt.label}
                  </a>
                );
              })}
            </nav>

            <a
              href="#contact"
              className="btn-primary hidden min-h-[44px] px-5 py-2 text-sm md:inline-flex"
            >
              {nav.bookCta}
            </a>

            <button
              type="button"
              aria-label={nav.openMenu}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(true)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#DED9CE] bg-white text-[#101B2D] transition hover:bg-[#EFECE5] lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Native top-layer modal mobile navigation drawer */}
      <dialog
        ref={drawerRef}
        aria-label={nav.openMenu}
        className="m-0 ml-auto h-dvh max-h-dvh w-full max-w-sm border-l border-[#DED9CE] bg-[#F7F6F2] p-0 text-[#101B2D] backdrop:bg-[#0E1A2B]/60 backdrop:backdrop-blur-sm"
        onClick={(e) => {
          if (e.target === drawerRef.current) setMenuOpen(false);
        }}
      >
        <div className="flex h-full flex-col justify-between p-6">
          <div>
            <div className="flex items-center justify-between border-b border-[#DED9CE] pb-5">
              <div className="flex items-center gap-3">
                <BrandMonogram className="h-8 w-8" />
                <span className="font-serif text-xl font-semibold text-[#101B2D]">Dr. Jasurbek</span>
              </div>
              <button
                type="button"
                aria-label={nav.closeMenu}
                onClick={() => setMenuOpen(false)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#DED9CE] bg-white text-[#101B2D]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile" className="mt-6 flex flex-col divide-y divide-[#EFECE5]">
              {links.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleMobileLink(item.href);
                  }}
                  className="flex min-h-[54px] items-center font-serif text-2xl font-medium text-[#101B2D] no-underline transition hover:text-[#1C4B73]"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="mt-7 flex items-center gap-2">
              {LOCALE_OPTIONS.map((opt) => {
                const active = opt.code === locale;
                return (
                  <a
                    key={opt.code}
                    href={withBase(LOCALE_PATHS[opt.code])}
                    hrefLang={opt.code}
                    aria-current={active ? 'page' : undefined}
                    className={`inline-flex min-h-[44px] flex-1 items-center justify-center rounded-xl border text-sm font-semibold ${
                      active
                        ? 'border-[#0E1A2B] bg-[#0E1A2B] text-[#F7F6F2]'
                        : 'border-[#DED9CE] bg-white text-[#101B2D]'
                    }`}
                  >
                    {opt.label}
                  </a>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col gap-3 border-t border-[#DED9CE] pt-6">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleMobileLink('#contact');
              }}
              className="btn-primary w-full"
            >
              {nav.bookCta}
            </a>
            <a
              href={`tel:${DOCTOR_CONTACTS.phoneRaw}`}
              className="btn-secondary w-full tabular-nums"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>{DOCTOR_CONTACTS.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}
