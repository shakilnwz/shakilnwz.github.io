'use client';

import { useRef, useState } from 'react';
import { cn } from '@/shared/lib/cn';
import {
    ContactFormSchema,
    type ContactFormValues,
    INQUIRY_TOPICS,
    type InquiryTopic,
} from '../schemas';
import { submitContactInquiry } from '../transport';

type FormFieldKey = 'name' | 'email' | 'topic' | 'message';
type FieldErrors = Partial<Record<FormFieldKey, string>>;

function extractFieldErrors(
    issues: ReadonlyArray<{ path: PropertyKey[]; message: string }>
): FieldErrors {
    const errors: FieldErrors = {};
    for (const issue of issues) {
        const key = issue.path[0];
        if (
            (key === 'name' ||
                key === 'email' ||
                key === 'topic' ||
                key === 'message') &&
            !errors[key]
        ) {
            errors[key] = issue.message;
        }
    }
    return errors;
}

type StatusBannerProps = {
    status: { kind: 'success' | 'error'; message: string } | null;
};

function StatusBanner({ status }: StatusBannerProps) {
    if (!status) return null;
    return (
        <div
            role={status.kind === 'error' ? 'alert' : 'status'}
            aria-live="polite"
            className={cn(
                'rounded-[2px] border p-4 text-sm',
                status.kind === 'success'
                    ? 'border-drafting bg-elevated text-ink-primary'
                    : 'border-signal bg-elevated text-signal'
            )}
        >
            {status.message}
        </div>
    );
}

type FieldErrorTextProps = {
    id: string;
    message?: string;
};

function FieldErrorText({ id, message }: FieldErrorTextProps) {
    if (!message) return null;
    return (
        <p id={id} className="text-signal mt-1.5 text-xs font-medium">
            {message}
        </p>
    );
}

export function ContactForm() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [topic, setTopic] = useState<InquiryTopic>('Engineering Role');
    const [message, setMessage] = useState('');
    const [website, setWebsite] = useState('');

    const [errors, setErrors] = useState<FieldErrors>({});
    const [submitting, setSubmitting] = useState(false);
    const [status, setStatus] = useState<{
        kind: 'success' | 'error';
        message: string;
    } | null>(null);

    const nameRef = useRef<HTMLInputElement | null>(null);
    const emailRef = useRef<HTMLInputElement | null>(null);
    const messageRef = useRef<HTMLTextAreaElement | null>(null);

    const focusFirstError = (fieldErrors: FieldErrors) => {
        if (fieldErrors.name) {
            nameRef.current?.focus();
        } else if (fieldErrors.email) {
            emailRef.current?.focus();
        } else if (fieldErrors.message) {
            messageRef.current?.focus();
        }
    };

    const clearFieldError = (field: FormFieldKey) => {
        setErrors((prev) => {
            if (!prev[field]) return prev;
            const next = { ...prev };
            delete next[field];
            return next;
        });
    };

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setStatus(null);

        const payload: ContactFormValues = {
            name,
            email,
            topic,
            message,
            website,
        };
        const parsed = ContactFormSchema.safeParse(payload);

        if (!parsed.success) {
            const fieldErrors = extractFieldErrors(parsed.error.issues);
            setErrors(fieldErrors);
            focusFirstError(fieldErrors);
            return;
        }

        setErrors({});
        setSubmitting(true);

        const result = await submitContactInquiry(parsed.data);
        setSubmitting(false);

        if (!result.ok) {
            setStatus({ kind: 'error', message: result.message });
            return;
        }

        if ('error' in result.data) {
            setStatus({ kind: 'error', message: result.data.error });
            return;
        }

        setStatus({ kind: 'success', message: result.data.message });
        setName('');
        setEmail('');
        setMessage('');
        setWebsite('');
    }

    return (
        <form onSubmit={handleSubmit} noValidate className="space-y-6">
            <div className="visually-hidden" aria-hidden="true">
                <label htmlFor="dispatch-website">Website</label>
                <input
                    id="dispatch-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(event) => setWebsite(event.target.value)}
                />
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                    <label
                        htmlFor="dispatch-name"
                        className="font-technical text-ink-primary block text-xs font-medium tracking-[0.08em] uppercase"
                    >
                        Name *
                    </label>
                    <input
                        ref={nameRef}
                        id="dispatch-name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        value={name}
                        onChange={(event) => {
                            setName(event.target.value);
                            clearFieldError('name');
                        }}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={
                            errors.name ? 'dispatch-name-error' : undefined
                        }
                        placeholder="Ada Lovelace"
                        className="border-border-strong bg-elevated text-ink-primary placeholder:text-ink-muted focus:border-ink-primary mt-2 w-full rounded-[2px] border px-3.5 py-2.5 text-sm"
                    />
                    <FieldErrorText
                        id="dispatch-name-error"
                        message={errors.name}
                    />
                </div>

                <div>
                    <label
                        htmlFor="dispatch-email"
                        className="font-technical text-ink-primary block text-xs font-medium tracking-[0.08em] uppercase"
                    >
                        Email *
                    </label>
                    <input
                        ref={emailRef}
                        id="dispatch-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        value={email}
                        onChange={(event) => {
                            setEmail(event.target.value);
                            clearFieldError('email');
                        }}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={
                            errors.email ? 'dispatch-email-error' : undefined
                        }
                        placeholder="ada@analyticalengine.org"
                        className="border-border-strong bg-elevated text-ink-primary placeholder:text-ink-muted focus:border-ink-primary mt-2 w-full rounded-[2px] border px-3.5 py-2.5 text-sm"
                    />
                    <FieldErrorText
                        id="dispatch-email-error"
                        message={errors.email}
                    />
                </div>
            </div>

            <fieldset>
                <legend className="font-technical text-ink-primary text-xs font-medium tracking-[0.08em] uppercase">
                    Topic *
                </legend>
                <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {INQUIRY_TOPICS.map((item) => {
                        const checked = topic === item;
                        return (
                            <label
                                key={item}
                                className={cn(
                                    'flex cursor-pointer items-center gap-2.5 rounded-[2px] border px-3.5 py-2.5 text-sm transition-colors',
                                    checked
                                        ? 'border-ink-primary bg-ink-primary text-elevated'
                                        : 'border-border-strong bg-elevated text-ink-secondary hover:border-ink-primary hover:text-ink-primary'
                                )}
                            >
                                <input
                                    type="radio"
                                    name="topic"
                                    value={item}
                                    checked={checked}
                                    onChange={() => {
                                        setTopic(item);
                                        clearFieldError('topic');
                                    }}
                                    className="accent-signal"
                                />
                                <span className="font-technical font-medium">
                                    {item}
                                </span>
                            </label>
                        );
                    })}
                </div>
            </fieldset>

            <div>
                <div className="flex items-baseline justify-between">
                    <label
                        htmlFor="dispatch-message"
                        className="font-technical text-ink-primary block text-xs font-medium tracking-[0.08em] uppercase"
                    >
                        Message *
                    </label>
                    <span className="font-technical text-ink-muted text-xs">
                        {message.trim().length} / 2000
                    </span>
                </div>
                <textarea
                    ref={messageRef}
                    id="dispatch-message"
                    name="message"
                    required
                    rows={5}
                    value={message}
                    onChange={(event) => {
                        setMessage(event.target.value);
                        clearFieldError('message');
                    }}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                        errors.message
                            ? 'dispatch-message-error dispatch-message-hint'
                            : 'dispatch-message-hint'
                    }
                    placeholder="Scope, timeline, team context, or technical question..."
                    className="border-border-strong bg-elevated text-ink-primary placeholder:text-ink-muted focus:border-ink-primary mt-2 w-full rounded-[2px] border px-3.5 py-2.5 text-sm"
                />
                <p
                    id="dispatch-message-hint"
                    className="text-ink-muted mt-1 text-xs"
                >
                    Minimum 10 characters. Delivered via Cloudflare Pages
                    Function.
                </p>
                <FieldErrorText
                    id="dispatch-message-error"
                    message={errors.message}
                />
            </div>

            <StatusBanner status={status} />

            <div className="flex items-center justify-between gap-4">
                <button
                    type="submit"
                    disabled={submitting}
                    className="font-technical border-ink-primary bg-ink-primary text-elevated hover:bg-signal hover:border-signal rounded-[2px] border px-6 py-2.5 text-sm font-medium tracking-[0.04em] uppercase transition-colors disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {submitting ? 'Sending Dispatch...' : 'Transmit Dispatch →'}
                </button>
            </div>
        </form>
    );
}
