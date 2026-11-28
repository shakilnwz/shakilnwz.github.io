import Image from 'next/image';
import avatarFormal from '@/assets/images/avatar-formal.webp';
import type { BiodataContent } from '@/modules/profile/schemas';
import { sanitizeExternalHref } from '@/shared/lib/urls';
import { GlassPanel } from '@/shared/ui';
import { PrintTrigger } from './print-trigger';

type BiodataSheetProps = {
    biodata: BiodataContent;
};

export function BiodataSheet({ biodata }: BiodataSheetProps) {
    const websiteHref = sanitizeExternalHref(biodata.website.url);

    return (
        <div className="space-y-6 print:space-y-0">
            <div className="flex flex-wrap items-center justify-between gap-4 print:hidden">
                <h1 className="font-sans text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                    Bio-Data
                </h1>
                <PrintTrigger />
            </div>

            <GlassPanel
                variant="strong"
                className="space-y-6 p-6 sm:p-8 print:rounded-none print:border-0 print:p-0 print:text-slate-900"
            >
                <div className="flex flex-col items-start gap-6 border-b border-white/[0.08] pb-6 sm:flex-row sm:items-center print:flex-row print:border-slate-300">
                    <div className="border-brand-y/35 bg-base-x relative h-32 w-32 shrink-0 overflow-hidden rounded-2xl border print:border-indigo-900/20 print:bg-slate-100">
                        <Image
                            data-testid="formal-portrait"
                            src={avatarFormal}
                            alt="Shakil Nawaz"
                            fill
                            priority
                            sizes="128px"
                            className="object-cover object-top"
                        />
                    </div>
                    <div className="space-y-1.5">
                        <h2 className="print:text-brand-primary font-sans text-2xl font-bold text-white sm:text-3xl">
                            {biodata.name}
                        </h2>
                        <p className="text-brand-y text-sm font-medium print:text-indigo-900">
                            {biodata.title}
                        </p>
                        <p className="text-ink-muted max-w-2xl text-xs leading-relaxed print:text-slate-700">
                            {biodata.bio}
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 print:grid-cols-2">
                    <section className="break-inside-avoid space-y-3">
                        <h3 className="text-brand-x print:text-brand-primary text-sm font-semibold tracking-wide uppercase">
                            Personal Details
                        </h3>
                        <dl className="grid grid-cols-2 gap-y-2 text-xs">
                            {biodata.personalInfoLabels.map((label, idx) => (
                                <div key={label} className="contents">
                                    <dt className="text-ink-muted print:text-slate-600">
                                        {label}
                                    </dt>
                                    <dd className="font-medium text-white print:text-slate-900">
                                        {biodata.personalInfoRows[idx] ?? ''}
                                    </dd>
                                </div>
                            ))}
                        </dl>
                    </section>

                    <section className="break-inside-avoid space-y-3">
                        <h3 className="text-brand-x print:text-brand-primary text-sm font-semibold tracking-wide uppercase">
                            Family & Address
                        </h3>
                        <dl className="grid grid-cols-2 gap-y-2 text-xs">
                            <dt className="text-ink-muted print:text-slate-600">
                                Father
                            </dt>
                            <dd className="font-medium text-white print:text-slate-900">
                                {biodata.family.fatherName}
                            </dd>
                            <dt className="text-ink-muted print:text-slate-600">
                                Mother
                            </dt>
                            <dd className="font-medium text-white print:text-slate-900">
                                {biodata.family.motherName}
                            </dd>
                            <dt className="text-ink-muted print:text-slate-600">
                                Present Address
                            </dt>
                            <dd className="font-medium text-white print:text-slate-900">
                                {biodata.address.present}
                            </dd>
                            <dt className="text-ink-muted print:text-slate-600">
                                Permanent Address
                            </dt>
                            <dd className="font-medium text-white print:text-slate-900">
                                {biodata.address.permanent}
                            </dd>
                        </dl>
                    </section>

                    <section className="break-inside-avoid space-y-3">
                        <h3 className="text-brand-x print:text-brand-primary text-sm font-semibold tracking-wide uppercase">
                            Education
                        </h3>
                        <ul className="space-y-2 text-xs">
                            {biodata.education.map((edu) => (
                                <li key={`${edu.class}-${edu.passYear}`}>
                                    <strong className="text-white print:text-slate-900">
                                        {edu.class} - {edu.major} (
                                        {edu.passYear})
                                    </strong>
                                    <p className="text-ink-muted print:text-slate-700">
                                        {edu.institute}
                                    </p>
                                </li>
                            ))}
                        </ul>
                    </section>

                    <section className="break-inside-avoid space-y-3">
                        <h3 className="text-brand-x print:text-brand-primary text-sm font-semibold tracking-wide uppercase">
                            Contact
                        </h3>
                        <dl className="grid grid-cols-2 gap-y-2 text-xs">
                            <dt className="text-ink-muted print:text-slate-600">
                                Email
                            </dt>
                            <dd className="font-medium text-white print:text-slate-900">
                                {biodata.contact.email}
                            </dd>
                            <dt className="text-ink-muted print:text-slate-600">
                                Phone
                            </dt>
                            <dd className="font-medium text-white print:text-slate-900">
                                {biodata.contact.phone}
                            </dd>
                            {websiteHref ? (
                                <>
                                    <dt className="text-ink-muted print:text-slate-600">
                                        Website
                                    </dt>
                                    <dd className="font-medium text-white print:text-slate-900">
                                        <a href={websiteHref}>
                                            {biodata.website.label}
                                        </a>
                                    </dd>
                                </>
                            ) : null}
                        </dl>
                    </section>
                </div>

                <section className="break-inside-avoid space-y-3 border-t border-white/[0.08] pt-5 print:border-slate-300">
                    <h3 className="text-brand-x print:text-brand-primary text-sm font-semibold tracking-wide uppercase">
                        Work History
                    </h3>
                    <div className="space-y-2.5 text-xs">
                        {biodata.workHistory.map((item) => (
                            <div
                                key={`${item.jobtitle}-${item.startdate}`}
                                className="flex flex-wrap justify-between gap-2"
                            >
                                <div>
                                    <strong className="text-white print:text-slate-900">
                                        {item.jobtitle}
                                    </strong>
                                    <span className="text-ink-muted print:text-slate-700">
                                        {' '}
                                        at {item.company} ({item.location})
                                    </span>
                                </div>
                                <span className="text-ink-muted font-mono print:text-slate-600">
                                    {item.startdate} - {item.enddate}
                                </span>
                            </div>
                        ))}
                    </div>
                </section>
            </GlassPanel>
        </div>
    );
}
