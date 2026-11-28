'use client';

import { type FormEvent, type ReactNode, useRef, useState } from 'react';
import {
    ContactFormSchema,
    type ContactFormValues,
} from '@/modules/inquiry/schemas';
import { submitContactInquiry } from '@/modules/inquiry/transport';
import { BaseButton, GlassPanel } from '@/shared/ui';

type FieldName = keyof ContactFormValues;
type FieldErrors = Partial<Record<FieldName, string>>;
type StatusBanner = {
    kind: 'success' | 'error';
    text: string;
} | null;

const FIELD_ORDER: readonly FieldName[] = ['name', 'email', 'message'];

const ERROR_IDS: Record<FieldName, string> = {
    name: 'contact-name-error',
    email: 'contact-email-error',
    message: 'contact-message-error',
};

const INPUT_CLASS =
    'block w-full rounded-xl border border-white/[0.12] bg-white/[0.03] px-3.5 py-2.5 text-sm text-white transition-colors focus:border-brand-y focus:bg-white/[0.06] focus:outline-none aria-[invalid=true]:border-red-400';

function validateField(field: FieldName, value: string): string | undefined {
    const result = ContactFormSchema.shape[field].safeParse(value);
    return result.success ? undefined : result.error.issues[0]?.message;
}

function collectErrors(values: ContactFormValues): FieldErrors {
    const next: FieldErrors = {};
    for (const field of FIELD_ORDER) {
        const message = validateField(field, values[field]);
        if (message) next[field] = message;
    }
    return next;
}

function FieldRow({
    id,
    label,
    errorId,
    error,
    children,
}: {
    id: string;
    label: string;
    errorId: string;
    error?: string;
    children: ReactNode;
}) {
    return (
        <div className="space-y-1.5">
            <label
                htmlFor={id}
                className="block text-sm font-medium text-white"
            >
                {label} <span aria-hidden="true">*</span>
            </label>
            {children}
            <p id={errorId} hidden={!error} className="text-xs text-red-400">
                {error ?? ''}
            </p>
        </div>
    );
}

function StatusToast({
    banner,
    onDismiss,
}: {
    banner: StatusBanner;
    onDismiss: () => void;
}) {
    if (!banner) return null;
    const toneClass =
        banner.kind === 'success'
            ? 'border-brand-y/60 bg-brand-primary/20 text-white'
            : 'border-red-500/70 bg-red-500/10 text-red-200';

    return (
        <div
            role="status"
            className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-sm ${toneClass}`}
        >
            <p>{banner.text}</p>
            <button
                type="button"
                onClick={onDismiss}
                aria-label="Dismiss notification"
                className="text-ink-muted cursor-pointer px-1 text-base leading-none hover:text-white"
            >
                &times;
            </button>
        </div>
    );
}

export function ContactForm() {
    const [values, setValues] = useState<ContactFormValues>({
        name: '',
        email: '',
        message: '',
    });
    const [errors, setErrors] = useState<FieldErrors>({});
    const [announcement, setAnnouncement] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [statusBanner, setStatusBanner] = useState<StatusBanner>(null);

    const nameRef = useRef<HTMLInputElement>(null);
    const emailRef = useRef<HTMLInputElement>(null);
    const messageRef = useRef<HTMLTextAreaElement>(null);

    const focusField = (field: FieldName) => {
        if (field === 'name') nameRef.current?.focus();
        else if (field === 'email') emailRef.current?.focus();
        else messageRef.current?.focus();
    };

    const handleChange = (field: FieldName, value: string) => {
        setValues((prev) => ({ ...prev, [field]: value }));
        if (!errors[field]) return;
        const nextMsg = validateField(field, value);
        setErrors((prev) => ({ ...prev, [field]: nextMsg }));
        if (!nextMsg) setAnnouncement('');
    };

    const handleBlur = (field: FieldName) => {
        const msg = validateField(field, values[field]);
        setErrors((prev) => ({ ...prev, [field]: msg }));
        if (msg) setAnnouncement(msg);
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (isSubmitting) return;
        setStatusBanner(null);

        const parsed = ContactFormSchema.safeParse(values);
        if (!parsed.success) {
            const nextErrors = collectErrors(values);
            setErrors(nextErrors);
            const firstInvalid = FIELD_ORDER.find((field) => nextErrors[field]);
            if (firstInvalid) {
                focusField(firstInvalid);
                setAnnouncement(nextErrors[firstInvalid] ?? '');
            }
            return;
        }

        setIsSubmitting(true);
        const result = await submitContactInquiry(parsed.data);
        setIsSubmitting(false);

        if (!result.ok) {
            setStatusBanner({ kind: 'error', text: result.message });
            return;
        }

        const successText =
            'message' in result.data
                ? result.data.message
                : 'Your message has been sent successfully!';
        setStatusBanner({ kind: 'success', text: successText });
        setValues({ name: '', email: '', message: '' });
        setErrors({});
        setAnnouncement('');
    };

    return (
        <GlassPanel variant="strong" className="p-6 sm:p-8">
            <form
                noValidate
                onSubmit={handleSubmit}
                className="space-y-5"
                aria-busy={isSubmitting}
            >
                <p className="text-ink-muted text-xs">
                    Fields marked <span aria-hidden="true">*</span> are
                    required.
                </p>

                <FieldRow
                    id="contact-name"
                    label="Name"
                    errorId={ERROR_IDS.name}
                    error={errors.name}
                >
                    <input
                        ref={nameRef}
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        value={values.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        onBlur={() => handleBlur('name')}
                        aria-invalid={errors.name ? 'true' : 'false'}
                        aria-describedby={
                            errors.name ? ERROR_IDS.name : undefined
                        }
                        className={INPUT_CLASS}
                    />
                </FieldRow>

                <FieldRow
                    id="contact-email"
                    label="Email"
                    errorId={ERROR_IDS.email}
                    error={errors.email}
                >
                    <input
                        ref={emailRef}
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        value={values.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        onBlur={() => handleBlur('email')}
                        aria-invalid={errors.email ? 'true' : 'false'}
                        aria-describedby={
                            errors.email ? ERROR_IDS.email : undefined
                        }
                        className={INPUT_CLASS}
                    />
                </FieldRow>

                <FieldRow
                    id="contact-message"
                    label="Message"
                    errorId={ERROR_IDS.message}
                    error={errors.message}
                >
                    <textarea
                        ref={messageRef}
                        id="contact-message"
                        name="message"
                        rows={5}
                        required
                        value={values.message}
                        onChange={(e) =>
                            handleChange('message', e.target.value)
                        }
                        onBlur={() => handleBlur('message')}
                        aria-invalid={errors.message ? 'true' : 'false'}
                        aria-describedby={
                            errors.message ? ERROR_IDS.message : undefined
                        }
                        className={INPUT_CLASS}
                    />
                </FieldRow>

                <div className="pt-1">
                    <BaseButton type="submit" disabled={isSubmitting}>
                        {isSubmitting ? 'Sending...' : 'Send Message'}
                    </BaseButton>
                </div>

                <div aria-live="polite" className="visually-hidden">
                    {announcement}
                </div>

                <StatusToast
                    banner={statusBanner}
                    onDismiss={() => setStatusBanner(null)}
                />
            </form>
        </GlassPanel>
    );
}
