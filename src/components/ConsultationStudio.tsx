import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { ArrowUpRight, CheckCircle2, Phone, ShieldCheck } from 'lucide-react';
import { DOCTOR_CONTACTS } from '../data/profile';
import type { SiteContent } from '../data/translations';

interface ConsultationStudioProps {
  topics: string[];
  copy: SiteContent['consultation'];
}

export default function ConsultationStudio({ topics, copy }: ConsultationStudioProps) {
  const formId = useId();
  const [selectedTopic, setSelectedTopic] = useState<string>(topics[0] ?? copy.otherTopic);
  const [channel, setChannel] = useState<'telegram' | 'whatsapp' | 'email'>('telegram');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [note, setNote] = useState('');

  const [touched, setTouched] = useState<{ name: boolean; phone: boolean }>({
    name: false,
    phone: false,
  });
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);

  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onTopicSelect = (event: Event) => {
      const detail = (event as CustomEvent<{ topic?: string }>).detail;
      if (detail?.topic) {
        setSelectedTopic(detail.topic);
        setPreparedUrl(null);
      }
    };
    window.addEventListener('select-clinical-topic', onTopicSelect);
    return () => window.removeEventListener('select-clinical-topic', onTopicSelect);
  }, []);

  const validateName = (val: string) =>
    val.trim().length < 2 ? copy.validationName : undefined;

  const validatePhone = (val: string) => {
    const digits = val.replace(/\D/g, '');
    return digits.length < 9 ? copy.validationPhone : undefined;
  };

  const buildDirectHref = () => {
    const lines = [
      `Dr. Jasurbek (Shox MED) — ${selectedTopic}`,
      `${copy.nameLabel}: ${name.trim()}`,
      `${copy.phoneInputLabel}: ${phone.trim()}`,
      ...(note.trim() ? [`${copy.noteLabel}: ${note.trim()}`] : []),
    ];
    const message = lines.join('\n');

    if (channel === 'whatsapp') {
      return `${DOCTOR_CONTACTS.whatsappChatBase}?text=${encodeURIComponent(message)}`;
    }
    if (channel === 'email') {
      const subject = encodeURIComponent(`Consultation Request — ${selectedTopic}`);
      return `mailto:${DOCTOR_CONTACTS.email}?subject=${subject}&body=${encodeURIComponent(message)}`;
    }
    return `${DOCTOR_CONTACTS.telegramUrl}?text=${encodeURIComponent(message)}`;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nameErr = validateName(name);
    const phoneErr = validatePhone(phone);

    setTouched({ name: true, phone: true });
    setErrors({ name: nameErr, phone: phoneErr });

    if (nameErr) {
      nameRef.current?.focus();
      setPreparedUrl(null);
      return;
    }
    if (phoneErr) {
      phoneRef.current?.focus();
      setPreparedUrl(null);
      return;
    }

    const href = buildDirectHref();
    setPreparedUrl(href);
  };

  const selectedChannelLabel =
    copy.channels.find((c) => c.id === channel)?.label ?? 'Telegram';

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby={`${formId}-heading`}
      className="rounded-2xl border border-[#DED9CE] bg-white p-6 shadow-[0_20px_54px_-30px_rgba(16,27,45,0.18)] sm:p-8 lg:p-10"
    >
      <h3
        id={`${formId}-heading`}
        className="font-serif text-3xl font-medium text-[#101B2D]"
      >
        {copy.formTitle}
      </h3>

      {/* Condition select (6+ choices -> native <select> per Modern Web Guidance) */}
      <div className="mt-6">
        <label
          htmlFor={`${formId}-topic`}
          className="block text-sm font-semibold text-[#101B2D]"
        >
          {copy.topicLabel}
        </label>
        <div className="relative mt-2">
          <select
            id={`${formId}-topic`}
            name="topic"
            value={selectedTopic}
            onChange={(e) => {
              setSelectedTopic(e.target.value);
              setPreparedUrl(null);
            }}
            className="clinical-input appearance-none pr-10"
          >
            {topics.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
            <option value={copy.otherTopic}>{copy.otherTopic}</option>
          </select>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-3.5 flex items-center text-[#435266]"
          >
            ▾
          </span>
        </div>
      </div>

      {/* Preferred channel (3 choices -> visible radio buttons per Modern Web Guidance) */}
      <fieldset className="mt-6">
        <legend className="text-sm font-semibold text-[#101B2D]">{copy.channelLabel}</legend>
        <div className="mt-2.5 grid grid-cols-3 gap-2.5">
          {copy.channels.map((ch) => {
            const active = ch.id === channel;
            return (
              <label
                key={ch.id}
                className={`flex min-h-[48px] cursor-pointer items-center justify-center rounded-xl border px-3 text-sm font-semibold transition ${
                  active
                    ? 'border-[#0E1A2B] bg-[#0E1A2B] text-[#F7F6F2]'
                    : 'border-[#C6C0B4] bg-[#F7F6F2] text-[#101B2D] hover:border-[#101B2D]'
                }`}
              >
                <input
                  type="radio"
                  name="channel"
                  value={ch.id}
                  checked={active}
                  onChange={() => {
                    setChannel(ch.id);
                    setPreparedUrl(null);
                  }}
                  className="sr-only-clean"
                />
                <span>{ch.label}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {/* Name input */}
      <div className="mt-6">
        <label htmlFor={`${formId}-name`} className="block text-sm font-semibold text-[#101B2D]">
          {copy.nameLabel} <span aria-hidden="true" className="text-[#B42318]">*</span>
        </label>
        <input
          ref={nameRef}
          id={`${formId}-name`}
          name="full_name"
          type="text"
          required
          autoComplete="name"
          enterKeyHint="next"
          placeholder={copy.namePlaceholder}
          value={name}
          aria-invalid={touched.name && Boolean(errors.name) ? 'true' : undefined}
          aria-describedby={touched.name && errors.name ? `${formId}-name-error` : undefined}
          onChange={(e) => {
            const val = e.target.value;
            setName(val);
            setPreparedUrl(null);
            if (errors.name && !validateName(val)) {
              setErrors((prev) => ({ ...prev, name: undefined }));
            }
          }}
          onBlur={() => {
            if (name.length > 0 || touched.name) {
              setTouched((prev) => ({ ...prev, name: true }));
              setErrors((prev) => ({ ...prev, name: validateName(name) }));
            }
          }}
          className="clinical-input mt-2"
        />
        {touched.name && errors.name && (
          <p id={`${formId}-name-error`} className="mt-1.5 text-sm font-medium text-[#B42318]">
            {errors.name}
          </p>
        )}
      </div>

      {/* Phone input */}
      <div className="mt-5">
        <label htmlFor={`${formId}-phone`} className="block text-sm font-semibold text-[#101B2D]">
          {copy.phoneInputLabel} <span aria-hidden="true" className="text-[#B42318]">*</span>
        </label>
        <p id={`${formId}-phone-hint`} className="mt-1 text-xs text-[#435266]">
          {copy.phoneHint}
        </p>
        <input
          ref={phoneRef}
          id={`${formId}-phone`}
          name="phone"
          type="tel"
          inputMode="tel"
          required
          autoComplete="tel"
          enterKeyHint="next"
          placeholder={copy.phonePlaceholder}
          value={phone}
          aria-invalid={touched.phone && Boolean(errors.phone) ? 'true' : undefined}
          aria-describedby={
            touched.phone && errors.phone
              ? `${formId}-phone-hint ${formId}-phone-error`
              : `${formId}-phone-hint`
          }
          onChange={(e) => {
            const val = e.target.value;
            setPhone(val);
            setPreparedUrl(null);
            if (errors.phone && !validatePhone(val)) {
              setErrors((prev) => ({ ...prev, phone: undefined }));
            }
          }}
          onBlur={() => {
            if (phone.length > 0 || touched.phone) {
              setTouched((prev) => ({ ...prev, phone: true }));
              setErrors((prev) => ({ ...prev, phone: validatePhone(phone) }));
            }
          }}
          className="clinical-input mt-2 tabular-nums"
        />
        {touched.phone && errors.phone && (
          <p id={`${formId}-phone-error`} className="mt-1.5 text-sm font-medium text-[#B42318]">
            {errors.phone}
          </p>
        )}
      </div>

      {/* Optional Note */}
      <div className="mt-5">
        <label htmlFor={`${formId}-note`} className="block text-sm font-semibold text-[#101B2D]">
          {copy.noteLabel}
        </label>
        <textarea
          id={`${formId}-note`}
          name="note"
          rows={3}
          enterKeyHint="done"
          placeholder={copy.notePlaceholder}
          value={note}
          onChange={(e) => {
            setNote(e.target.value);
            setPreparedUrl(null);
          }}
          className="clinical-input mt-2 min-h-[104px] resize-y"
        />
      </div>

      {/* Submit */}
      <div className="mt-7">
        <button type="submit" className="btn-primary w-full">
          <span>{copy.submitLabel}</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Live direct handoff box */}
      <div aria-live="polite" role="status" className="mt-5">
        {preparedUrl && (
          <div className="rounded-xl border border-[#285F4E]/30 bg-[#EEF6F3] p-4 sm:p-5">
            <div className="flex items-start gap-2.5 text-sm font-medium text-[#163D32]">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#285F4E]" aria-hidden="true" />
              <p>{copy.readyBanner}</p>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <a
                href={preparedUrl}
                target={channel === 'email' ? undefined : '_blank'}
                rel={channel === 'email' ? undefined : 'noopener noreferrer'}
                className="btn-primary w-full sm:w-auto"
              >
                <span>
                  {copy.openDirectPrefix} {selectedChannelLabel}
                </span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={`tel:${DOCTOR_CONTACTS.phoneRaw}`}
                className="btn-secondary w-full sm:w-auto tabular-nums"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>{DOCTOR_CONTACTS.phoneDisplay}</span>
              </a>
            </div>
          </div>
        )}
      </div>

      <p className="mt-5 flex items-start gap-2 text-xs leading-relaxed text-[#435266]">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#285F4E]" aria-hidden="true" />
        <span>{copy.privacyNote}</span>
      </p>
    </form>
  );
}
