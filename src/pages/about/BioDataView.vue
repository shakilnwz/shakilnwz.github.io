<script setup>
import { inject } from 'vue';
import Button from '../../components/atoms/Button.vue';
import Section from '../../components/atoms/Section.vue';
import SocialLink from '../../components/atoms/SocialLink.vue';
import avatar from '../../assets/images/avatar-formal.webp';
import bioContent from '../../assets/biodataContent.json';

const iconList = inject('icons');
const printPage = () => window.print();
</script>

<template>
    <Section contained class="print:max-w-5xl print:p-0">
        <div class="flex flex-wrap justify-between gap-4 pb-6 items-center print:hidden">
            <h1 class="font-sans text-3xl sm:text-4xl font-semibold tracking-tight text-ink">
                Bio-Data
            </h1>
            <Button
                secondary
                :svgd="iconList.pdf"
                text="Print / Save PDF"
                @click="printPage"
            />
        </div>

        <div class="biodata glass-panel-strong rounded-2xl print:rounded-none">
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

                <ul class="space-y-2.5">
                    <li>
                        <SocialLink
                            :textHighlight="bioContent.contact.email"
                            :href="'mailto:' + bioContent.contact.email"
                            :svgd="iconList.email"
                            ariaLabel="Email me"
                        />
                    </li>
                    <li>
                        <SocialLink
                            :textHighlight="bioContent.contact.phone"
                            :href="bioContent.contact.whatsappUrl"
                            :svgd="iconList.whatsapp"
                            ariaLabel="Connect on WhatsApp"
                        />
                    </li>
                    <li>
                        <SocialLink
                            :textHighlight="bioContent.contact.linkedin"
                            :href="bioContent.contact.linkedinUrl"
                            :svgd="iconList.linkedin"
                            ariaLabel="LinkedIn profile"
                        />
                    </li>
                    <li>
                        <SocialLink
                            :textHighlight="bioContent.contact.github"
                            :href="bioContent.contact.githubUrl"
                            :svgd="iconList.github"
                            ariaLabel="GitHub profile"
                        />
                    </li>
                </ul>

                <div class="space-y-3 border-t border-hairline print:border-slate-200 pt-4 text-sm">
                    <div>
                        <p class="font-semibold text-brand-x print:text-[#0e2f73]">Present Address</p>
                        <p class="text-ink-muted print:text-slate-700">{{ bioContent.address.present }}</p>
                    </div>
                    <div>
                        <p class="font-semibold text-brand-x print:text-[#0e2f73]">Permanent Address</p>
                        <p class="text-ink-muted print:text-slate-700">{{ bioContent.address.permanent }}</p>
                    </div>
                </div>
            </aside>

            <!-- Main Column -->
            <div class="md:col-span-2 print:col-span-2 px-6 space-y-6">
                <div>
                    <h2 class="font-sans text-3xl sm:text-4xl font-bold text-brand-x print:text-[#0e2f73]">
                        {{ bioContent.name }}
                    </h2>
                    <p class="font-medium text-brand-y print:text-[#485cc7]">
                        {{ bioContent.title }}
                    </p>
                    <a
                        class="inline-block mt-1 text-sm text-ink-muted hover:text-brand-x underline underline-offset-2 print:text-slate-800"
                        :href="bioContent.website.url"
                    >
                        {{ bioContent.website.label }}
                    </a>
                </div>

                <p class="text-sm text-ink-muted leading-relaxed print:text-slate-800">
                    {{ bioContent.bio }}
                </p>

                <div>
                    <h2 class="bio-section-heading">Work History</h2>
                    <ul class="space-y-3">
                        <li
                            v-for="(wexp, index) in bioContent.workHistory"
                            :key="index"
                            class="border-b border-hairline print:border-slate-200 pb-2.5 last:border-b-0 break-inside-avoid"
                        >
                            <div class="flex flex-row justify-between items-baseline gap-2">
                                <strong class="text-ink print:text-slate-900">{{ wexp.jobtitle }}</strong>
                                <span class="font-mono text-xs text-ink-muted print:text-slate-600 shrink-0">
                                    {{ wexp.startdate ? wexp.startdate + ' - ' : '' }}{{ wexp.enddate }}
                                </span>
                            </div>
                            <div class="flex flex-row justify-between text-sm text-ink-muted print:text-slate-700">
                                <p v-html="wexp.company" />
                                <p class="text-right shrink-0 pl-2" v-html="wexp.location" />
                            </div>
                        </li>
                    </ul>
                </div>

                <div>
                    <h2 class="bio-section-heading">Personal Info</h2>
                    <table class="w-full text-sm border-collapse">
                        <caption class="visually-hidden">Personal information</caption>
                        <tbody>
                            <tr
                                v-for="(row, key) in bioContent.personalInfoRows"
                                :key="key"
                                class="border-b border-hairline print:border-slate-200 last:border-b-0"
                            >
                                <th
                                    scope="row"
                                    class="py-2 pr-4 text-left font-medium text-ink-muted print:text-slate-700 whitespace-nowrap"
                                >
                                    {{ bioContent.personalInfoLabels[key] }}
                                </th>
                                <td
                                    class="py-2 text-right text-ink print:text-slate-900"
                                    :class="key === 'bloodGroup' ? 'font-semibold text-brand-x print:text-[#0e2f73]' : ''"
                                    v-html="row"
                                />
                            </tr>
                        </tbody>
                    </table>
                </div>

                <div>
                    <h2 class="bio-section-heading">Family</h2>
                    <ul class="space-y-2 text-sm">
                        <li class="flex justify-between border-b border-hairline print:border-slate-200 pb-2">
                            <span class="font-medium text-ink-muted print:text-slate-700">Father's Name</span>
                            <span class="text-ink print:text-slate-900">{{ bioContent.family.fatherName }}</span>
                        </li>
                        <li class="flex justify-between">
                            <span class="font-medium text-ink-muted print:text-slate-700">Mother's Name</span>
                            <span class="text-ink print:text-slate-900">{{ bioContent.family.motherName }}</span>
                        </li>
                    </ul>
                </div>

                <div>
                    <h2 class="bio-section-heading">Education</h2>
                    <ul class="space-y-3 text-sm">
                        <li
                            v-for="(education, index) in bioContent.education"
                            :key="index"
                            class="break-inside-avoid"
                        >
                            <div class="flex flex-wrap justify-between gap-2">
                                <strong class="text-ink print:text-slate-900">
                                    {{ education.class }} - {{ education.major }}
                                </strong>
                                <span class="font-mono text-xs text-ink-muted print:text-slate-600">
                                    {{ education.passYear }}
                                </span>
                            </div>
                            <p class="text-ink-muted print:text-slate-700">{{ education.institute }}</p>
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
        margin: 0;
    }
}

.biodata {
    @apply mx-auto max-w-[211mm] print:max-w-[210mm] grid grid-cols-1 md:grid-cols-3 print:w-[210mm] print:grid-cols-3 gap-6 md:gap-0 divide-y md:divide-y-0 md:divide-x print:divide-y-0 print:divide-x divide-hairline print:divide-indigo-900/20 py-8 print:bg-white print:border-0 print:shadow-none;
}

.bio-section-heading {
    @apply text-base font-semibold text-brand-y print:text-[#0e2f73] mb-2;
}
</style>
