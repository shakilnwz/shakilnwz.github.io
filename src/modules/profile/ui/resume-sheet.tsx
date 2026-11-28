import Image from 'next/image';
import avatarFormal from '@/assets/images/avatar-formal.webp';
import { splitHtmlLineBreaks } from '@/modules/profile/data';
import type { BiodataContent, ResumeContent } from '@/modules/profile/schemas';
import { sanitizeExternalHref } from '@/shared/lib/urls';
import { GlassPanel } from '@/shared/ui';
import { PrintTrigger } from './print-trigger';

type ResumeProjectItem = {
    title: string;
    startDate: string;
    endDate: string;
    summary: string;
};

type ResumeSheetProps = {
    resume: ResumeContent;
    biodata: BiodataContent;
    projects: readonly ResumeProjectItem[];
};

export function ResumeSheet({ resume, biodata, projects }: ResumeSheetProps) {
    const websiteHref = sanitizeExternalHref(biodata.website.url);
    const githubHref = sanitizeExternalHref(biodata.contact.githubUrl);
    const linkedinHref = sanitizeExternalHref(biodata.contact.linkedinUrl);

    return (
        <div className="space-y-6 print:space-y-0">
            <div className="flex flex-wrap items-center justify-between gap-4 print:hidden">
                <h1 className="font-sans text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                    Resume
                </h1>
                <PrintTrigger />
            </div>

            <GlassPanel
                variant="strong"
                className="grid grid-cols-1 gap-8 p-6 sm:p-8 md:grid-cols-3 print:grid-cols-3 print:gap-6 print:rounded-none print:border-0 print:p-0 print:text-slate-900"
            >
                <aside className="space-y-6 border-b border-white/[0.08] pb-6 md:border-r md:border-b-0 md:pr-6 md:pb-0 print:border-r print:border-b-0 print:border-slate-300 print:pr-5 print:pb-0">
                    <div className="grid place-items-center pb-2">
                        <div className="border-brand-y/35 bg-base-x relative h-36 w-36 overflow-hidden rounded-full border print:border-indigo-900/20 print:bg-slate-100">
                            <Image
                                data-testid="formal-portrait"
                                src={avatarFormal}
                                alt="Shakil Nawaz"
                                fill
                                priority
                                sizes="144px"
                                className="object-cover object-top"
                            />
                        </div>
                    </div>

                    <section className="break-inside-avoid space-y-2.5">
                        <h2 className="text-brand-x print:text-brand-primary text-sm font-semibold tracking-wide uppercase">
                            Skills
                        </h2>
                        <ul className="flex flex-wrap gap-1.5">
                            {resume.skills.map((skill) => (
                                <li
                                    key={skill}
                                    className="print:text-brand-primary rounded-md border border-white/[0.12] bg-white/[0.06] px-2 py-1 font-mono text-xs text-white print:border-indigo-200 print:bg-indigo-50"
                                >
                                    {skill}
                                </li>
                            ))}
                        </ul>
                    </section>

                    <section className="break-inside-avoid space-y-2">
                        <h2 className="text-brand-x print:text-brand-primary text-sm font-semibold tracking-wide uppercase">
                            Interests
                        </h2>
                        <ul className="text-ink-muted space-y-1 text-xs print:text-slate-700">
                            {resume.interests.map((interest) => (
                                <li key={interest}>{interest}</li>
                            ))}
                        </ul>
                    </section>

                    <section className="break-inside-avoid space-y-2.5">
                        <h2 className="text-brand-x print:text-brand-primary text-sm font-semibold tracking-wide uppercase">
                            Education
                        </h2>
                        <ul className="space-y-2.5 text-xs">
                            {resume.education.map((edu) => (
                                <li key={`${edu.class}-${edu.passYear}`}>
                                    <strong className="text-white print:text-slate-900">
                                        {edu.class} - {edu.major}
                                    </strong>
                                    <p className="text-ink-muted print:text-slate-700">
                                        {edu.institute}
                                    </p>
                                    <p className="text-ink-muted font-mono print:text-slate-600">
                                        {edu.passYear} {edu.result}
                                    </p>
                                </li>
                            ))}
                        </ul>
                    </section>

                    <section className="break-inside-avoid space-y-2">
                        <h2 className="text-brand-x print:text-brand-primary text-sm font-semibold tracking-wide uppercase">
                            Languages
                        </h2>
                        <ul className="space-y-1.5 text-xs">
                            {resume.language.map((lang) => (
                                <li key={lang.name}>
                                    <strong className="text-white print:text-slate-900">
                                        {lang.name}
                                    </strong>
                                    <p className="text-ink-muted print:text-slate-700">
                                        {lang.fluency}
                                    </p>
                                </li>
                            ))}
                        </ul>
                    </section>
                </aside>

                <div className="space-y-6 md:col-span-2 print:col-span-2">
                    <header className="space-y-1 border-b border-white/[0.08] pb-4 print:border-slate-300">
                        <h2 className="print:text-brand-primary font-sans text-3xl font-bold text-white">
                            {biodata.name}
                        </h2>
                        <p className="text-brand-y font-medium print:text-indigo-900">
                            {biodata.title}
                        </p>
                        <div className="text-ink-muted flex flex-wrap gap-x-4 gap-y-1 pt-1 text-xs print:text-slate-700">
                            <span>{biodata.contact.email}</span>
                            {websiteHref ? (
                                <a
                                    href={websiteHref}
                                    className="underline underline-offset-2"
                                >
                                    {biodata.website.label}
                                </a>
                            ) : null}
                            {githubHref ? (
                                <a
                                    href={githubHref}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="underline underline-offset-2"
                                >
                                    {biodata.contact.github}
                                </a>
                            ) : null}
                            {linkedinHref ? (
                                <a
                                    href={linkedinHref}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="underline underline-offset-2"
                                >
                                    {biodata.contact.linkedin}
                                </a>
                            ) : null}
                        </div>
                    </header>

                    <p className="text-ink-muted text-sm leading-relaxed print:text-slate-700">
                        {biodata.bio}
                    </p>

                    <section className="space-y-4">
                        <h3 className="text-brand-x print:text-brand-primary text-sm font-semibold tracking-wide uppercase">
                            Work Experience
                        </h3>
                        <div className="space-y-4">
                            {resume.workExp.map((work) => (
                                <article
                                    key={`${work.jobtitle}-${work.startdate}`}
                                    className="break-inside-avoid space-y-1.5"
                                >
                                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                                        <h4 className="font-semibold text-white print:text-slate-900">
                                            {work.jobtitle}
                                        </h4>
                                        <span className="text-ink-muted font-mono text-xs print:text-slate-600">
                                            {work.startdate} - {work.enddate}
                                        </span>
                                    </div>
                                    <p className="text-brand-x/90 text-xs print:text-slate-800">
                                        {splitHtmlLineBreaks(work.company).join(
                                            ', '
                                        )}{' '}
                                        (
                                        {splitHtmlLineBreaks(
                                            work.location
                                        ).join(', ')}
                                        )
                                    </p>
                                    <ul className="text-ink-muted list-disc space-y-1 pl-4 text-xs leading-relaxed print:text-slate-700">
                                        {work.achievements.map((item) => (
                                            <li key={item}>{item}</li>
                                        ))}
                                    </ul>
                                </article>
                            ))}
                        </div>
                    </section>

                    {projects.length > 0 ? (
                        <section className="break-inside-avoid space-y-3">
                            <h3 className="text-brand-x print:text-brand-primary text-sm font-semibold tracking-wide uppercase">
                                Selected Projects
                            </h3>
                            <div className="space-y-2.5">
                                {projects.map((project) => (
                                    <article
                                        key={project.title}
                                        className="space-y-0.5 text-xs"
                                    >
                                        <div className="flex flex-wrap justify-between gap-2">
                                            <strong className="text-white print:text-slate-900">
                                                {project.title}
                                            </strong>
                                            <span className="text-ink-muted font-mono print:text-slate-600">
                                                {project.startDate} -{' '}
                                                {project.endDate}
                                            </span>
                                        </div>
                                        <p className="text-ink-muted print:text-slate-700">
                                            {project.summary}
                                        </p>
                                    </article>
                                ))}
                            </div>
                        </section>
                    ) : null}
                </div>
            </GlassPanel>
        </div>
    );
}
