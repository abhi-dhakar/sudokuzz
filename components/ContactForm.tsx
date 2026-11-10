'use client';

import { useState, type FormEvent } from 'react';
import type { Locale } from '@/lib/i18n/config';
import type { ContactFormCopy } from '@/lib/i18n/legal/types';
import { ACCENT_SURFACE, FOCUS_RING } from './uiClasses';

/** Web3Forms submission endpoint (public form backend). */
const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

/**
 * Public Web3Forms access key, inlined at build time. Configure it via
 * `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` (see .env.example).
 */
const ACCESS_KEY = (process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ?? '').trim();

type Status = 'idle' | 'sending' | 'success' | 'error';

const inputClass = `${FOCUS_RING} tw:w-full tw:rounded-[10px] tw:border tw:border-solid tw:border-(--panel-border) tw:bg-(--panel-bg) tw:px-3.5 tw:py-2.5 tw:text-sm tw:text-(--text) tw:placeholder:text-(--muted-2)`;
const labelClass = 'tw:mb-1.5 tw:block tw:text-[13px] tw:font-semibold tw:text-(--text)';

/**
 * Contact form that posts to Web3Forms. All copy is localized and passed in
 * from the server-rendered page, so this component stays presentation-only.
 */
export default function ContactForm({ locale, copy }: { locale: Locale; copy: ContactFormCopy }) {
    const [status, setStatus] = useState<Status>('idle');

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        if (status === 'sending') return;
        const form = event.currentTarget;
        const data = new FormData(form);
        const name = String(data.get('name') ?? '').trim();
        const email = String(data.get('email') ?? '').trim();
        const subject = String(data.get('subject') ?? '').trim();
        const message = String(data.get('message') ?? '').trim();

        setStatus('sending');
        try {
            const response = await fetch(WEB3FORMS_ENDPOINT, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
                body: JSON.stringify({
                    access_key: ACCESS_KEY,
                    subject: subject ? `Sudokuzz (${locale}) — ${subject}` : `Sudokuzz contact form (${locale})`,
                    from_name: name,
                    name,
                    email,
                    message,
                    // Honeypot field: bots that fill it are rejected by Web3Forms.
                    botcheck: String(data.get('botcheck') ?? ''),
                }),
            });
            const result: { success?: boolean } | null = await response.json().catch(() => null);
            if (response.ok && result?.success) {
                setStatus('success');
                form.reset();
            } else {
                setStatus('error');
            }
        } catch {
            setStatus('error');
        }
    }

    const sending = status === 'sending';

    return (
        <form onSubmit={handleSubmit} className="tw:flex tw:flex-col tw:gap-4" noValidate={false}>
            <div>
                <label htmlFor="contact-name" className={labelClass}>{copy.nameLabel} <span aria-hidden="true" className="tw:text-(--accent)">*</span></label>
                <input id="contact-name" name="name" type="text" required autoComplete="name" placeholder={copy.namePlaceholder} className={inputClass} />
            </div>
            <div>
                <label htmlFor="contact-email" className={labelClass}>{copy.emailLabel} <span aria-hidden="true" className="tw:text-(--accent)">*</span></label>
                <input id="contact-email" name="email" type="email" required autoComplete="email" placeholder={copy.emailPlaceholder} className={inputClass} />
            </div>
            <div>
                <label htmlFor="contact-subject" className={labelClass}>{copy.subjectLabel}</label>
                <input id="contact-subject" name="subject" type="text" placeholder={copy.subjectPlaceholder} className={inputClass} />
            </div>
            <div>
                <label htmlFor="contact-message" className={labelClass}>{copy.messageLabel} <span aria-hidden="true" className="tw:text-(--accent)">*</span></label>
                <textarea id="contact-message" name="message" required rows={6} placeholder={copy.messagePlaceholder} className={`${inputClass} tw:resize-y`} />
            </div>
            {/* Honeypot: hidden from users, filled by bots. */}
            <input type="text" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" className="tw:absolute tw:-left-[9999px] tw:opacity-0 tw:h-0 tw:w-0" />

            <div className="tw:flex tw:flex-wrap tw:items-center tw:gap-3">
                <button
                    type="submit"
                    disabled={sending}
                    className={`${FOCUS_RING} ${ACCENT_SURFACE} tw:inline-flex tw:cursor-pointer tw:items-center tw:gap-2 tw:rounded-[10px] tw:px-5 tw:py-3 tw:text-[13px] tw:font-bold tw:text-white tw:shadow-[0_10px_24px_color-mix(in_srgb,var(--accent)_28%,transparent)] tw:transition-[transform_.15s,filter_.15s] tw:hover:-translate-y-0.5 tw:hover:brightness-110 tw:disabled:tw:cursor-not-allowed tw:disabled:tw:opacity-60 tw:disabled:tw:hover:translate-y-0 tw:disabled:tw:hover:brightness-100`}
                >
                    {sending ? copy.sending : copy.submit}
                </button>
                <span className="tw:text-xs tw:text-(--muted-2)">{copy.requiredNote}</span>
            </div>

            <div aria-live="polite">
                {status === 'success' && (
                    <div role="status" className="tw:rounded-[10px] tw:border tw:border-solid tw:border-(--accent) tw:bg-(--panel-bg) tw:px-4 tw:py-3">
                        <strong className="tw:block tw:text-sm tw:font-semibold tw:text-(--text)">{copy.successTitle}</strong>
                        <p className="tw:mt-1 tw:text-sm tw:leading-[1.7] tw:text-(--muted)">{copy.successBody}</p>
                    </div>
                )}
                {status === 'error' && (
                    <div role="alert" className="tw:rounded-[10px] tw:border tw:border-solid tw:border-(--panel-border) tw:bg-(--panel-bg) tw:px-4 tw:py-3">
                        <strong className="tw:block tw:text-sm tw:font-semibold tw:text-(--text)">{copy.errorTitle}</strong>
                        <p className="tw:mt-1 tw:text-sm tw:leading-[1.7] tw:text-(--muted)">{copy.errorBody}</p>
                    </div>
                )}
            </div>
        </form>
    );
}
