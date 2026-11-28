import Image from 'next/image';
import avatarFormal from '@/assets/images/avatar-formal.webp';
import { splitHtmlLineBreaks } from '@/modules/profile/data';
import type { BiodataContent, ResumeContent } from '@/modules/profile/schemas';
import { BaseButton, GlassPanel, GlassPill } from '@/shared/ui';

type AboutViewProps = {
    biodata: BiodataContent;
    resume: ResumeContent;
};

export function AboutView({ biodata, resume }: AboutViewProps) {
    return (
        <div className="space-y-10 sm:space-y-12">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                <div className="flex justify-center lg:col-span-4 lg:justify-start">
                    <div className="relative h-56 w-56 overflow-hidden rounded-2xl border border-white/[0.14] bg-white/[0.04] sm:h-64 sm:w-64">
                        <Image
                            data-testid="formal-portrait"
                            src={avatarFormal}
                            alt="Shakil Nawaz"
                            fill
                            priority
                            sizes="(min-width: 640px) 256px, 224px"
                            className="object-cover object-top"
                        />
                    </div>
                </div>

                <div className="space-y-5 lg:col-span-8">
                    <GlassPill className="font-mono">About Me</GlassPill>

                    <h1 className="font-sans text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                        {biodata.name}
                    </h1>

                    <p className="text-brand-x/90 max-w-2xl text-base leading-relaxed font-medium sm:text-lg">
                        {biodata.bio}
                    </p>

                    <p className="text-ink-muted max-w-2xl text-sm leading-relaxed sm:text-base">
                        Started in Physics and Quality Assurance, building data
                        collection workflows and debugging production systems,
                        before moving full-time into web engineering across
                        React, Next.js, WordPress, and PHP/Laravel.
                    </p>

                    <div className="flex flex-wrap gap-3 pt-2">
                        <BaseButton href="/resume">View Resume</BaseButton>
                        <BaseButton variant="glass" href="/bio">
                            Bio-Data
                        </BaseButton>
                        <BaseButton variant="ghost" href="/projects">
                            Projects
                        </BaseButton>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2">
                <GlassPanel className="space-y-4 p-6 sm:p-7">
                    <h2 className="text-brand-x text-xl font-semibold sm:text-2xl">
                        Technical Stack
                    </h2>
                    <ul className="flex flex-wrap gap-2">
                        {resume.skills.map((skill) => (
                            <li
                                key={skill}
                                className="glass-pill rounded-lg px-3 py-1.5 font-mono text-xs text-white"
                            >
                                {skill}
                            </li>
                        ))}
                    </ul>
                </GlassPanel>

                <GlassPanel className="space-y-4 p-6 sm:p-7">
                    <h2 className="text-brand-x text-xl font-semibold sm:text-2xl">
                        Beyond Work
                    </h2>
                    <ul className="flex flex-wrap gap-2">
                        {resume.interests.map((interest) => (
                            <li
                                key={interest}
                                className="text-ink-muted rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 font-mono text-xs"
                            >
                                {interest}
                            </li>
                        ))}
                    </ul>
                </GlassPanel>
            </div>

            <GlassPanel className="space-y-6 p-6 sm:p-8">
                <h2 className="text-brand-x text-xl font-semibold sm:text-2xl">
                    Experience
                </h2>
                <div className="divide-y divide-white/[0.08]">
                    {resume.workExp.map((item) => (
                        <article
                            key={`${item.jobtitle}-${item.startdate}`}
                            className="grid grid-cols-1 gap-4 py-5 first:pt-0 last:pb-0 md:grid-cols-12"
                        >
                            <div className="space-y-1 md:col-span-4">
                                <h3 className="font-sans text-base font-semibold text-white sm:text-lg">
                                    {item.jobtitle}
                                </h3>
                                <p className="text-brand-x/90 text-sm">
                                    {splitHtmlLineBreaks(item.company).join(
                                        ', '
                                    )}
                                </p>
                                <p className="text-ink-muted font-mono text-xs">
                                    {item.startdate} - {item.enddate}
                                </p>
                            </div>
                            <ul className="text-ink-muted list-disc space-y-1.5 pl-5 text-sm leading-relaxed md:col-span-8">
                                {item.achievements.map((task) => (
                                    <li key={task}>{task}</li>
                                ))}
                            </ul>
                        </article>
                    ))}
                </div>
            </GlassPanel>
        </div>
    );
}
