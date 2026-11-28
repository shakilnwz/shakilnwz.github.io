import { PrintSheet } from '@/shared/ui';
import { getProfileOverview, getResumeContent } from '../data';

export function ResumeSheet() {
    const profile = getProfileOverview();
    const resume = getResumeContent();

    return (
        <PrintSheet documentLabel="CURRICULUM VITAE · A4">
            <header className="border-border-strong border-b pb-5">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                    <div>
                        <p className="font-technical text-ink-muted text-[11px] font-medium tracking-[0.09em] uppercase">
                            CURRICULUM VITAE
                        </p>
                        <h1 className="text-ink-primary mt-1 font-sans text-[28px] leading-tight font-bold tracking-[-0.03em] print:text-[20pt]">
                            {profile.name}
                        </h1>
                        <p className="text-ink-secondary mt-0.5 text-sm font-medium print:text-[10pt]">
                            {profile.role} · {profile.location}
                        </p>
                    </div>

                    <div className="font-technical text-ink-secondary space-y-0.5 text-xs sm:text-right print:text-[8.5pt]">
                        <p>{profile.email}</p>
                        <p>{profile.website.label}</p>
                        <p>{profile.github.label}</p>
                        <p>{profile.linkedin.label}</p>
                    </div>
                </div>
                <p className="text-ink-secondary mt-4 text-[15px] leading-[1.55] print:text-[9.25pt] print:leading-[1.45]">
                    {resume.summary}
                </p>
            </header>

            <section className="mt-6">
                <h2 className="font-technical text-ink-muted border-border-structural border-b pb-1.5 text-xs font-medium tracking-[0.09em] uppercase print:text-[9pt]">
                    Experience
                </h2>
                <div className="mt-4 space-y-5">
                    {resume.workExp.map((job) => (
                        <div
                            key={`${job.company}-${job.startdate}`}
                            className="print-avoid-break"
                        >
                            <div className="flex flex-wrap items-baseline justify-between gap-2">
                                <h3 className="text-ink-primary font-sans text-base font-semibold print:text-[10.5pt]">
                                    {job.jobtitle} ·{' '}
                                    <span className="font-medium">
                                        {job.company}
                                    </span>
                                </h3>
                                <span className="font-technical text-ink-muted text-xs print:text-[8.5pt]">
                                    {job.startdate} - {job.enddate} ·{' '}
                                    {job.location}
                                </span>
                            </div>
                            <ul className="text-ink-secondary mt-2 list-disc space-y-1 pl-5 text-sm leading-[1.55] print:text-[8.75pt] print:leading-[1.4]">
                                {job.achievements.map((bullet) => (
                                    <li key={bullet}>{bullet}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </section>

            <section className="print-avoid-break mt-6">
                <h2 className="font-technical text-ink-muted border-border-structural border-b pb-1.5 text-xs font-medium tracking-[0.09em] uppercase print:text-[9pt]">
                    Technical Stack &amp; Capabilities
                </h2>
                <div className="mt-3 flex flex-wrap gap-1.5">
                    {resume.skills.map((skill) => (
                        <span
                            key={skill}
                            className="code-chip text-ink-primary"
                        >
                            {skill}
                        </span>
                    ))}
                </div>
            </section>

            <section className="print-avoid-break mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                    <h2 className="font-technical text-ink-muted border-border-structural border-b pb-1.5 text-xs font-medium tracking-[0.09em] uppercase print:text-[9pt]">
                        Education
                    </h2>
                    <ul className="mt-3 space-y-2.5 text-sm print:text-[8.75pt]">
                        {resume.education.map((edu) => (
                            <li key={`${edu.class}-${edu.passYear}`}>
                                <p className="text-ink-primary font-medium">
                                    {edu.class} in {edu.major} ({edu.passYear})
                                </p>
                                <p className="text-ink-secondary text-xs print:text-[8.25pt]">
                                    {edu.institute}
                                </p>
                            </li>
                        ))}
                    </ul>
                </div>

                <div>
                    <h2 className="font-technical text-ink-muted border-border-structural border-b pb-1.5 text-xs font-medium tracking-[0.09em] uppercase print:text-[9pt]">
                        Languages &amp; Focus Areas
                    </h2>
                    <ul className="text-ink-secondary mt-3 space-y-1.5 text-sm print:text-[8.75pt]">
                        {resume.language.map((lang) => (
                            <li key={lang.name}>
                                <strong className="text-ink-primary font-medium">
                                    {lang.name}:
                                </strong>{' '}
                                {lang.fluency}
                            </li>
                        ))}
                    </ul>
                    <p className="text-ink-secondary mt-3 text-xs print:text-[8.25pt]">
                        <strong className="text-ink-primary font-medium">
                            Interests:
                        </strong>{' '}
                        {resume.interests.join(', ')}
                    </p>
                </div>
            </section>
        </PrintSheet>
    );
}
