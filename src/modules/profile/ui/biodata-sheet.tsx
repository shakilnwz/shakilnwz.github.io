import { CopyButton, PrintSheet } from '@/shared/ui';
import { getBiodataContent } from '../data';

export function BiodataSheet() {
    const bio = getBiodataContent();

    return (
        <PrintSheet
            documentLabel="PROFILE BIO · A4"
            toolbarExtra={
                <CopyButton
                    text={bio.longBio}
                    label="Copy Plain Bio"
                    copiedLabel="Bio Copied"
                    announcedText="Plain text bio copied to clipboard."
                />
            }
        >
            <header className="border-border-strong border-b pb-4">
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                    <div>
                        <p className="font-technical text-ink-muted text-[11px] font-medium tracking-[0.09em] uppercase">
                            PROFILE &amp; BIO-DATA SHEET
                        </p>
                        <h1 className="text-ink-primary mt-1 font-sans text-[26px] leading-tight font-bold tracking-[-0.03em] print:text-[19pt]">
                            {bio.name}
                        </h1>
                        <p className="text-ink-secondary text-sm font-medium print:text-[9.5pt]">
                            {bio.title} · {bio.address.present}
                        </p>
                    </div>
                    <div className="font-technical text-ink-secondary space-y-0.5 text-xs sm:text-right print:text-[8.25pt]">
                        <p>{bio.website.label}</p>
                        <p>{bio.contact.email}</p>
                        <p>{bio.contact.phone}</p>
                    </div>
                </div>
            </header>

            <section className="print-avoid-break mt-4 space-y-3">
                <div>
                    <h2 className="font-technical text-ink-muted text-[11px] font-medium tracking-[0.09em] uppercase print:text-[8pt]">
                        Short Bio (Speaker / Directory)
                    </h2>
                    <p className="text-ink-primary mt-1 text-sm leading-[1.55] print:text-[8.75pt] print:leading-[1.38]">
                        {bio.shortBio}
                    </p>
                </div>

                <div>
                    <h2 className="font-technical text-ink-muted text-[11px] font-medium tracking-[0.09em] uppercase print:text-[8pt]">
                        Full Profile Narrative
                    </h2>
                    <p className="text-ink-secondary mt-1 text-sm leading-[1.55] print:text-[8.75pt] print:leading-[1.38]">
                        {bio.longBio}
                    </p>
                </div>
            </section>

            <section className="print-avoid-break mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                    <h2 className="font-technical text-ink-muted border-border-structural border-b pb-1 text-[11px] font-medium tracking-[0.09em] uppercase print:text-[8pt]">
                        Career Snapshot
                    </h2>
                    <ul className="mt-2.5 space-y-2 text-xs print:text-[8.25pt]">
                        {bio.workHistory.map((item) => (
                            <li key={`${item.company}-${item.startdate}`}>
                                <p className="text-ink-primary font-medium">
                                    {item.jobtitle} · {item.company}
                                </p>
                                <p className="font-technical text-ink-muted text-[11px]">
                                    {item.startdate} - {item.enddate} ·{' '}
                                    {item.location}
                                </p>
                            </li>
                        ))}
                    </ul>
                </div>

                <div>
                    <h2 className="font-technical text-ink-muted border-border-structural border-b pb-1 text-[11px] font-medium tracking-[0.09em] uppercase print:text-[8pt]">
                        Education
                    </h2>
                    <ul className="mt-2.5 space-y-2 text-xs print:text-[8.25pt]">
                        {bio.education.map((edu) => (
                            <li key={`${edu.class}-${edu.passYear}`}>
                                <p className="text-ink-primary font-medium">
                                    {edu.class} in {edu.major} ({edu.passYear})
                                </p>
                                <p className="text-ink-secondary">
                                    {edu.institute}
                                </p>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            <section className="print-avoid-break mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                    <h2 className="font-technical text-ink-muted border-border-structural border-b pb-1 text-[11px] font-medium tracking-[0.09em] uppercase print:text-[8pt]">
                        Personal &amp; Family Particulars
                    </h2>
                    <dl className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1 text-xs print:text-[8.25pt]">
                        {bio.personalInfo.map((row) => (
                            <div key={row.label} className="contents">
                                <dt className="text-ink-muted">{row.label}</dt>
                                <dd className="text-ink-primary font-medium">
                                    {row.value}
                                </dd>
                            </div>
                        ))}
                        <dt className="text-ink-muted">Father</dt>
                        <dd className="text-ink-primary font-medium">
                            {bio.family.fatherName}
                        </dd>
                        <dt className="text-ink-muted">Mother</dt>
                        <dd className="text-ink-primary font-medium">
                            {bio.family.motherName}
                        </dd>
                    </dl>
                </div>

                <div>
                    <h2 className="font-technical text-ink-muted border-border-structural border-b pb-1 text-[11px] font-medium tracking-[0.09em] uppercase print:text-[8pt]">
                        Location &amp; Direct Links
                    </h2>
                    <dl className="mt-2 space-y-1.5 text-xs print:text-[8.25pt]">
                        <div>
                            <dt className="text-ink-muted inline">Present: </dt>
                            <dd className="text-ink-primary inline font-medium">
                                {bio.address.present}
                            </dd>
                        </div>
                        <div>
                            <dt className="text-ink-muted inline">
                                Permanent:{' '}
                            </dt>
                            <dd className="text-ink-primary inline font-medium">
                                {bio.address.permanent}
                            </dd>
                        </div>
                        <div>
                            <dt className="text-ink-muted inline">GitHub: </dt>
                            <dd className="text-ink-primary inline font-medium">
                                {bio.contact.github}
                            </dd>
                        </div>
                        <div>
                            <dt className="text-ink-muted inline">
                                LinkedIn:{' '}
                            </dt>
                            <dd className="text-ink-primary inline font-medium">
                                {bio.contact.linkedin}
                            </dd>
                        </div>
                        <div>
                            <dt className="text-ink-muted inline">
                                WhatsApp:{' '}
                            </dt>
                            <dd className="text-ink-primary inline font-medium">
                                {bio.contact.whatsapp}
                            </dd>
                        </div>
                    </dl>
                </div>
            </section>
        </PrintSheet>
    );
}
