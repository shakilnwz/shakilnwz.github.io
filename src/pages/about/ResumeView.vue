<script setup>
import { inject } from 'vue';
import Button from '../../components/atoms/Button.vue';
import Section from '../../components/atoms/Section.vue';
import SocialLink from '../../components/atoms/SocialLink.vue';
import avatar from '../../assets/images/avatar-formal.webp';
import resumeContent from '../../assets/resumeContent.json';
import allProjects from '../../assets/projects.json';

const projects = allProjects.slice(0, 2);
const iconList = inject('icons');

const printPage = () => window.print();
</script>

<template>
    <Section contained class="print:max-w-5xl print:p-0">
        <div class="flex flex-wrap justify-between gap-4 pb-6 items-center print:hidden">
            <h1 class="font-sans text-3xl sm:text-4xl font-semibold tracking-tight text-ink">
                Résumé
            </h1>
            <Button
                secondary
                :svgd="iconList.pdf"
                text="Print / Save PDF"
                @click="printPage"
            />
        </div>

        <div class="resume glass-panel-strong rounded-2xl print:rounded-none">
            <!-- Aside Section -->
            <aside class="px-6 space-y-6">
                <div class="grid place-items-center pb-2">
                    <div class="relative h-36 w-36 overflow-hidden rounded-full border border-brand-y/35 bg-gradient-to-b from-brand-y/25 to-base-x print:border-indigo-900/20 print:bg-indigo-50">
                        <img
                            class="h-full w-full object-contain object-bottom"
                            :src="avatar"
                            alt="Shakil Nawaz"
                        />
                    </div>
                </div>

                <div>
                    <h2 class="resume-section-heading">Skills</h2>
                    <ul class="skills">
                        <li
                            v-for="(skill, index) in resumeContent.skills"
                            :key="index"
                            class="glass-pill rounded-md px-2 py-1 font-mono text-xs text-brand-x print:bg-indigo-50 print:text-[#0e2f73] print:border print:border-indigo-200"
                        >
                            {{ skill }}
                        </li>
                    </ul>
                </div>

                <div>
                    <h2 class="resume-section-heading">Interests</h2>
                    <ul class="interests">
                        <li v-for="(interest, index) in resumeContent.interests" :key="index">
                            {{ interest }}
                        </li>
                    </ul>
                </div>

                <div>
                    <h2 class="resume-section-heading">Education</h2>
                    <ul class="education">
                        <li v-for="(education, index) in resumeContent.education" :key="index">
                            <strong class="text-ink print:text-slate-900">{{ education.class }} - {{ education.major }}</strong>
                            <p class="text-ink-muted print:text-slate-700">{{ education.institute }}</p>
                            <p class="font-mono text-xs text-ink-muted print:text-slate-600">{{ education.passYear }} {{ education.result }}</p>
                        </li>
                    </ul>
                </div>

                <div>
                    <h2 class="resume-section-heading">Languages</h2>
                    <ul class="language">
                        <li v-for="(language, index) in resumeContent.language" :key="index">
                            <strong class="text-ink print:text-slate-900">{{ language.name }}</strong>
                            <p class="text-ink-muted print:text-slate-700">{{ language.fluency }}</p>
                        </li>
                    </ul>
                </div>
            </aside>

            <!-- Main Column -->
            <div class="md:col-span-2 print:col-span-2 px-6 space-y-5">
                <div>
                    <h2 class="font-sans text-3xl sm:text-4xl font-bold text-brand-x print:text-[#0e2f73]">
                        Shakil Nawaz
                    </h2>
                    <p class="font-medium text-brand-y print:text-[#485cc7]">
                        Web Developer, Tech Nerd
                    </p>
                    <a
                        class="inline-block mt-1 text-sm text-ink-muted hover:text-brand-x underline underline-offset-2 print:text-slate-800"
                        href="https://shakilnwz.pages.dev"
                    >
                        shakilnwz.pages.dev
                    </a>
                </div>

                <p class="text-sm text-ink-muted leading-relaxed print:text-slate-800">
                    Driven and goal-oriented web developer with over 3 years of experience creating responsive, optimized, and user-focused websites. Committed to leveraging modern web technologies to build fast, feature-rich, and accessible online experiences.
                </p>

                <ul class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <li>
                        <SocialLink
                            textHighlight="shakilnwz@gmail.com"
                            href="mailto:shakilnwz@gmail.com"
                            :svgd="iconList.email"
                            ariaLabel="Email shakilnwz@gmail.com"
                        />
                    </li>
                    <li>
                        <SocialLink
                            textHighlight="+880 179 190 7711"
                            href="https://wa.me/8801791907711"
                            :svgd="iconList.whatsapp"
                            ariaLabel="Connect on WhatsApp"
                        />
                    </li>
                    <li>
                        <SocialLink
                            textHighlight="linkedin.com/in/shakilnwz"
                            href="https://linkedin.com/in/shakilnwz"
                            :svgd="iconList.linkedin"
                            ariaLabel="Connect on LinkedIn"
                        />
                    </li>
                    <li>
                        <SocialLink
                            textHighlight="@me/shakilnwz"
                            href="https://discord.com/channels/@me/shakilnwz"
                            :svgd="iconList.discord"
                            ariaLabel="Find me on Discord"
                        />
                    </li>
                </ul>

                <div>
                    <h2 class="resume-section-heading">Recent Projects</h2>
                    <ul class="projects">
                        <li v-for="(project, index) in projects" :key="index">
                            <a target="_blank" rel="noopener noreferrer" :href="project.link" class="hover:text-brand-x transition-colors">
                                <p><strong class="text-ink print:text-slate-900">{{ project.title }}</strong></p>
                                <p class="text-xs text-brand-y print:text-[#485cc7] break-all">{{ project.link }}</p>
                                <p class="font-mono text-xs text-ink-muted print:text-slate-600">
                                    {{ project.startDate ? project.startDate + ' - ' : '' }}{{ project.endDate }}
                                </p>
                            </a>
                        </li>
                    </ul>
                </div>

                <div>
                    <h2 class="resume-section-heading">Work Experience</h2>
                    <ul class="workexp">
                        <li v-for="(wexp, index) in resumeContent.workExp" :key="index">
                            <p><strong class="text-base text-ink print:text-slate-900">{{ wexp.jobtitle }}</strong></p>
                            <div class="flex flex-row justify-between pb-1 text-sm">
                                <div>
                                    <p class="text-brand-x print:text-[#0e2f73]" v-html="wexp.company" />
                                    <p class="font-mono text-xs text-ink-muted print:text-slate-600">
                                        {{ wexp.startdate ? wexp.startdate + ' - ' : '' }}{{ wexp.enddate }}
                                    </p>
                                </div>
                                <p class="text-right text-ink-muted print:text-slate-600" v-html="wexp.location" />
                            </div>
                            <p class="font-mono text-xs text-brand-y print:text-[#485cc7] pt-1">Highlights:</p>
                            <ul class="tasks">
                                <li v-for="(task, tIndex) in wexp.achievements" :key="tIndex">
                                    {{ task }}
                                </li>
                            </ul>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    </Section>
</template>

<style scoped>
@import 'tailwindcss/theme' theme(reference);
@import '../../assets/styles/theme.css' theme(reference);

@media print {
    * {
        -webkit-print-color-adjust: exact;
        print-color-adjust: exact;
    }
    @page {
        size: 210mm 297mm;
        margin: 10px 0px;
    }
}

.resume {
    @apply mx-auto max-w-[211mm] print:max-w-[210mm] grid grid-cols-1 md:grid-cols-3 print:w-[210mm] print:grid-cols-3 gap-6 md:gap-0 divide-y md:divide-y-0 md:divide-x print:divide-y-0 print:divide-x divide-hairline print:divide-indigo-900/20 py-7 print:bg-white print:border-0 print:shadow-none;
}

.resume-section-heading {
    @apply text-base font-semibold text-brand-y print:text-[#0e2f73] mb-2;
}

ul.skills {
    @apply flex flex-row flex-wrap gap-1.5;
}

ul.interests,
ul.education,
ul.language {
    @apply space-y-2 text-sm text-ink-muted print:text-slate-700;
}

ul.projects {
    @apply space-y-3 text-sm;
}

ul.workexp {
    @apply space-y-4;
    & .tasks {
        @apply list-disc pl-4 space-y-1 text-sm text-ink-muted print:text-slate-700;
    }
}
</style>
