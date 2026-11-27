import { BaseButton, SectionFrame } from '@/shared/ui';

export default function HomePage() {
    return (
        <SectionFrame wide>
            <div className="flex min-h-[68vh] flex-col justify-center py-12">
                <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-6xl">
                    Shakil Nawaz
                </h1>
                <p className="text-ink-muted mt-5 max-w-xl text-base sm:text-lg">
                    Software engineer crafting responsive interfaces, full stack
                    applications, and real-time 3D web experiences.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                    <BaseButton href="/projects">Projects</BaseButton>
                    <BaseButton variant="glass" href="/contact">
                        Contact
                    </BaseButton>
                </div>
            </div>
        </SectionFrame>
    );
}
