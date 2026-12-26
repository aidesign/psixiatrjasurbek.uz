import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  Check,
  ChevronDown,
  Copy,
  Download,
  FileText,
  X,
} from 'lucide-react';
import { withBase, type Locale, type Publication } from '../data/profile';

interface ResearchArchiveProps {
  locale: Locale;
  publications: Publication[];
  labels: {
    expandAbstract: string;
    collapseAbstract: string;
    copyCitation: string;
    copiedLabel: string;
    viewJournal: string;
    viewZenodo: string;
    viewOpenAire: string;
    viewCertificate: string;
    downloadCertificate: string;
    closeDialog: string;
    certificateTitle: string;
    abstractLabel: string;
    findingLabel: string;
  };
}

export default function ResearchArchive({
  locale,
  publications,
  labels,
}: ResearchArchiveProps) {
  const [expandedId, setExpandedId] = useState<string | null>(publications[0]?.id ?? null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activeCert, setActiveCert] = useState<Publication | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeCert) {
      if (!dialog.open) {
        dialog.showModal();
        window.__lenis?.stop();
      }
    } else if (dialog.open) {
      dialog.close();
      window.__lenis?.start();
    }
  }, [activeCert]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const handleClose = () => {
      setActiveCert(null);
      window.__lenis?.start();
    };
    dialog.addEventListener('close', handleClose);
    return () => dialog.removeEventListener('close', handleClose);
  }, []);

  const handleCopy = async (pub: Publication) => {
    try {
      await navigator.clipboard.writeText(pub.citationApa);
      setCopiedId(pub.id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === pub.id ? null : prev));
      }, 2400);
    } catch {
      // Fallback ignored gracefully
    }
  };

  return (
    <>
      <div className="divide-y divide-[#DED9CE] border-y border-[#DED9CE]">
        {publications.map((pub) => {
          const isOpen = expandedId === pub.id;
          const isCopied = copiedId === pub.id;

          return (
            <article key={pub.id} className="py-8 sm:py-10" data-reveal>
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10">
                {/* Metadata column */}
                <div className="lg:col-span-4">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#435266] tabular-nums">
                    <span className="rounded-full border border-[#DED9CE] bg-[#EFECE5] px-2.5 py-1 font-medium text-[#101B2D]">
                      {pub.journalShort}
                    </span>
                    <span>{pub.publishedDate}</span>
                    {pub.issn && <span>· ISSN {pub.issn}</span>}
                  </div>
                  <p className="mt-3 text-sm font-semibold text-[#1C4B73]">{pub.journal}</p>
                  <p className="mt-1 font-mono text-xs text-[#435266] tabular-nums">
                    {pub.volumeIssue} · {pub.pages}
                  </p>
                  {pub.doi && (
                    <p className="mt-2 font-mono text-xs text-[#7F571B]">
                      DOI: {pub.doi}
                    </p>
                  )}
                </div>

                {/* Main monograph body */}
                <div className="lg:col-span-8">
                  <h3 className="font-serif text-2xl font-medium leading-snug text-[#101B2D] sm:text-[1.85rem]">
                    <span lang="en">{pub.title}</span>
                  </h3>
                  <p className="mt-2 text-sm text-[#435266]">
                    {pub.authors.join(' · ')}
                  </p>

                  <div className="mt-4 rounded-xl bg-[#EFECE5]/75 p-4 text-sm leading-relaxed text-[#101B2D]">
                    <span className="font-semibold text-[#7F571B]">{labels.findingLabel}: </span>
                    {pub.keyFinding[locale]}
                  </div>

                  {/* Verified Links + Certificate + Citation actions */}
                  <div className="mt-5 flex flex-wrap items-center gap-2.5">
                    <a
                      href={pub.articleUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[#0E1A2B] px-4 py-2 text-xs font-semibold text-[#F7F6F2] transition hover:bg-[#1C4B73]"
                    >
                      <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{labels.viewJournal}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>

                    {pub.doiUrl && (
                      <a
                        href={pub.doiUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#C6C0B4] bg-white px-4 py-2 text-xs font-semibold text-[#101B2D] transition hover:border-[#101B2D]"
                      >
                        <span>{labels.viewZenodo}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}

                    {pub.openAireUrl && (
                      <a
                        href={pub.openAireUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#C6C0B4] bg-white px-4 py-2 text-xs font-semibold text-[#101B2D] transition hover:border-[#101B2D]"
                      >
                        <span>{labels.viewOpenAire}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={() => setActiveCert(pub)}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#B8873D]/55 bg-[#FBF7EE] px-4 py-2 text-xs font-semibold text-[#7F571B] transition hover:bg-[#F3E9D2]"
                    >
                      <Award className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{labels.viewCertificate}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleCopy(pub)}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-transparent px-3.5 py-2 text-xs font-medium text-[#435266] transition hover:bg-[#EFECE5] hover:text-[#101B2D]"
                    >
                      {isCopied ? (
                        <Check className="h-3.5 w-3.5 text-[#285F4E]" aria-hidden="true" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      <span>{isCopied ? labels.copiedLabel : labels.copyCitation}</span>
                    </button>

                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`abstract-${pub.id}`}
                      onClick={() => setExpandedId(isOpen ? null : pub.id)}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold text-[#1C4B73] transition hover:bg-[#EFECE5]"
                    >
                      <span>{isOpen ? labels.collapseAbstract : labels.expandAbstract}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  {/* Expandable abstract & keywords */}
                  {isOpen && (
                    <div
                      id={`abstract-${pub.id}`}
                      className="mt-5 rounded-xl border border-[#DED9CE] bg-white p-5 sm:p-6"
                    >
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#435266]">
                        {labels.abstractLabel}
                      </p>
                      <p lang="en" className="mt-2.5 text-sm leading-relaxed text-[#101B2D]">
                        {pub.abstract}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {pub.keywords.map((kw) => (
                          <span
                            key={kw}
                            lang="en"
                            className="rounded-md bg-[#F7F6F2] px-2.5 py-1 font-mono text-[11px] text-[#435266]"
                          >
                            {kw}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Screen-reader live announcement for copied citation */}
      <div className="sr-only-clean" aria-live="polite" role="status">
        {copiedId ? labels.copiedLabel : ''}
      </div>

      {/* Native accessible modal <dialog> for official PDF certificates */}
      <dialog
        ref={dialogRef}
        className="clinical-dialog"
        aria-labelledby="certificate-dialog-title"
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            setActiveCert(null);
          }
        }}
      >
        {activeCert && (
          <div className="flex max-h-[90dvh] flex-col">
            <div className="flex items-start justify-between gap-4 border-b border-[#DED9CE] bg-white px-5 py-4 sm:px-6">
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#7F571B]">
                  {labels.certificateTitle} · {activeCert.journalShort}
                </p>
                <h2
                  id="certificate-dialog-title"
                  lang="en"
                  className="mt-1 font-serif text-xl font-medium leading-snug text-[#101B2D] sm:text-2xl"
                >
                  {activeCert.title}
                </h2>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <a
                  href={withBase(activeCert.certificatePdf)}
                  download
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#C6C0B4] bg-[#F7F6F2] px-3.5 py-2 text-xs font-semibold text-[#101B2D] transition hover:border-[#101B2D]"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">{labels.downloadCertificate}</span>
                </a>
                <button
                  type="button"
                  onClick={() => setActiveCert(null)}
                  aria-label={labels.closeDialog}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#DED9CE] text-[#101B2D] transition hover:bg-[#EFECE5]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="flex-1 bg-[#EFECE5] p-3 sm:p-5">
              <iframe
                title={`${labels.certificateTitle}: ${activeCert.title}`}
                src={`${withBase(activeCert.certificatePdf)}#view=FitH`}
                className="h-[68dvh] w-full rounded-xl border border-[#DED9CE] bg-white"
              />
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
