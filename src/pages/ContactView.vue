<script setup>
import { ref, inject, onMounted, onUnmounted } from 'vue';
import Section from '../components/atoms/Section.vue';
import SocialLink from '../components/atoms/SocialLink.vue';
import { gsap } from '../plugins/gsap';

const iconList = inject('icons');

const name = ref('');
const email = ref('');
const message = ref('');
const isLoading = ref(false);

const containerRef = ref(null);
const formRef = ref(null);
const announcement = ref('');
const fieldInvalid = ref({ name: false, email: false, message: false });

const toast = ref({
    show: false,
    type: 'success',
    message: '',
});

let toastTimeout = null;
let announceTimer = null;
let ctx = null;

const showToast = (type, msg) => {
    if (toastTimeout) clearTimeout(toastTimeout);
    toast.value = { show: true, type, message: msg };
    toastTimeout = setTimeout(() => {
        toast.value.show = false;
    }, 5000);
};

const closeToast = () => {
    if (toastTimeout) clearTimeout(toastTimeout);
    toast.value.show = false;
};

const errorMessages = {
    name: 'Please enter your name.',
    email: 'Please enter a valid email address.',
    message: 'Please write a message before sending.',
};

const syncFieldState = (fieldEl, announce = false) => {
    if (!fieldEl || !fieldEl.name) return;
    const key = fieldEl.name;
    const isInvalid = fieldEl.matches(':user-invalid') || (fieldEl.dataset.touched === 'true' && !fieldEl.validity.valid);
    fieldInvalid.value[key] = isInvalid;

    if (isInvalid && announce) {
        clearTimeout(announceTimer);
        announcement.value = '';
        announceTimer = setTimeout(() => {
            announcement.value = errorMessages[key];
        }, 400);
    } else if (!isInvalid) {
        clearTimeout(announceTimer);
        announcement.value = '';
    }
};

const handleBlur = (e) => {
    e.target.dataset.touched = 'true';
    syncFieldState(e.target, true);
};

const handleInput = (e) => {
    if (fieldInvalid.value[e.target.name]) {
        syncFieldState(e.target, false);
    }
};

const submitForm = async () => {
    if (isLoading.value || !formRef.value) return;

    const controls = [...formRef.value.querySelectorAll('input, textarea')];
    let firstInvalid = null;
    controls.forEach((el) => {
        el.dataset.touched = 'true';
        const valid = el.checkValidity();
        fieldInvalid.value[el.name] = !valid;
        if (!valid && !firstInvalid) firstInvalid = el;
    });

    if (firstInvalid) {
        firstInvalid.focus();
        return;
    }

    isLoading.value = true;

    try {
        const response = await fetch('/api/contact', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                name: name.value,
                email: email.value,
                message: message.value,
            }),
        });

        const data = await response.json().catch(() => ({}));

        if (!response.ok) {
            throw new Error(data.error || 'Failed to send message. Please try again.');
        }

        showToast('success', data.message || 'Message sent.');
        name.value = '';
        email.value = '';
        message.value = '';
        controls.forEach((el) => {
            delete el.dataset.touched;
            fieldInvalid.value[el.name] = false;
        });
    } catch (error) {
        showToast('error', error.message || 'Unable to send your message right now. Please try again.');
    } finally {
        isLoading.value = false;
    }
};

onMounted(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !containerRef.value) return;

    ctx = gsap.context(() => {
        gsap.from('.contact-reveal', {
            y: 22,
            autoAlpha: 0,
            duration: 0.65,
            stagger: 0.09,
            ease: 'power3.out',
            clearProps: 'transform,opacity,visibility',
        });
    }, containerRef.value);
});

onUnmounted(() => {
    if (toastTimeout) clearTimeout(toastTimeout);
    if (announceTimer) clearTimeout(announceTimer);
    ctx?.revert();
});
</script>

<template>
    <Section contained class="min-h-[76vh]">
        <div ref="containerRef" class="space-y-8 sm:space-y-12">
            <div class="space-y-3 max-w-2xl">
                <h1 class="contact-reveal font-sans text-4xl sm:text-5xl font-semibold tracking-tight text-ink">
                    Get in Touch
                </h1>
                <p class="contact-reveal text-sm sm:text-base text-ink-muted leading-relaxed">
                    Open to conversations about engineering, interesting side projects, or front-end work.
                </p>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <!-- Direct Channels -->
                <div class="lg:col-span-5 contact-reveal glass-panel rounded-2xl p-6 sm:p-7 space-y-5">
                    <h2 class="text-xl font-semibold text-brand-x">
                        Direct Channels
                    </h2>
                    <ul class="space-y-3.5">
                        <li>
                            <SocialLink
                                text="Email"
                                textHighlight="shakilnwz@gmail.com"
                                href="mailto:shakilnwz@gmail.com"
                                :svgd="iconList.email"
                                ariaLabel="Email shakilnwz@gmail.com"
                            />
                        </li>
                        <li>
                            <SocialLink
                                text="WhatsApp"
                                textHighlight="+880 179 190 7711"
                                href="https://wa.me/8801791907711"
                                :svgd="iconList.whatsapp"
                                ariaLabel="Connect on WhatsApp"
                            />
                        </li>
                        <li>
                            <SocialLink
                                text="Discord"
                                textHighlight="@shakilnwz"
                                href="https://discord.com/channels/@me/shakilnwz"
                                :svgd="iconList.discord"
                                ariaLabel="Find me on Discord"
                            />
                        </li>
                        <li>
                            <SocialLink
                                text="LinkedIn"
                                textHighlight="in/shakilnwz"
                                href="https://www.linkedin.com/in/shakilnwz/"
                                :svgd="iconList.linkedin"
                                ariaLabel="Connect on LinkedIn"
                            />
                        </li>
                        <li>
                            <SocialLink
                                text="GitHub"
                                textHighlight="github.com/shakilnwz"
                                href="https://github.com/shakilnwz"
                                :svgd="iconList.github"
                                ariaLabel="View GitHub profile"
                            />
                        </li>
                        <li>
                            <SocialLink
                                text="X"
                                textHighlight="@shakilnwz"
                                href="https://x.com/shakilnwz"
                                :svgd="iconList.twitter"
                                ariaLabel="Find me on X"
                            />
                        </li>
                    </ul>
                </div>

                <!-- Message Form -->
                <div class="lg:col-span-7 contact-reveal glass-panel-strong rounded-2xl p-6 sm:p-8 space-y-6">
                    <h2 class="text-xl font-semibold text-brand-x">
                        Send a Message
                    </h2>

                    <div aria-live="polite" class="visually-hidden">
                        {{ announcement }}
                    </div>

                    <form ref="formRef" class="space-y-5" novalidate @submit.prevent="submitForm">
                        <div class="space-y-1.5">
                            <label for="contact-name" class="block text-sm font-medium text-ink">
                                Name
                            </label>
                            <input
                                id="contact-name"
                                v-model="name"
                                type="text"
                                name="name"
                                autocomplete="name"
                                required
                                :aria-invalid="fieldInvalid.name ? 'true' : 'false'"
                                :aria-describedby="fieldInvalid.name ? 'contact-name-error' : undefined"
                                @blur="handleBlur"
                                @input="handleInput"
                                class="contact-input"
                            />
                            <p
                                v-show="fieldInvalid.name"
                                id="contact-name-error"
                                class="text-xs text-red-400"
                            >
                                {{ errorMessages.name }}
                            </p>
                        </div>

                        <div class="space-y-1.5">
                            <label for="contact-email" class="block text-sm font-medium text-ink">
                                Email
                            </label>
                            <input
                                id="contact-email"
                                v-model="email"
                                type="email"
                                name="email"
                                autocomplete="email"
                                required
                                :aria-invalid="fieldInvalid.email ? 'true' : 'false'"
                                :aria-describedby="fieldInvalid.email ? 'contact-email-error' : undefined"
                                @blur="handleBlur"
                                @input="handleInput"
                                class="contact-input"
                            />
                            <p
                                v-show="fieldInvalid.email"
                                id="contact-email-error"
                                class="text-xs text-red-400"
                            >
                                {{ errorMessages.email }}
                            </p>
                        </div>

                        <div class="space-y-1.5">
                            <label for="contact-message" class="block text-sm font-medium text-ink">
                                Message
                            </label>
                            <textarea
                                id="contact-message"
                                v-model="message"
                                name="message"
                                rows="5"
                                required
                                :aria-invalid="fieldInvalid.message ? 'true' : 'false'"
                                :aria-describedby="fieldInvalid.message ? 'contact-message-error' : undefined"
                                @blur="handleBlur"
                                @input="handleInput"
                                class="contact-input resize-y"
                            />
                            <p
                                v-show="fieldInvalid.message"
                                id="contact-message-error"
                                class="text-xs text-red-400"
                            >
                                {{ errorMessages.message }}
                            </p>
                        </div>

                        <button
                            type="submit"
                            :disabled="isLoading"
                            class="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-brand-y px-6 py-2.5 text-sm font-semibold text-[#06070d] shadow-[0_10px_30px_-10px_rgba(114,135,253,0.55)] transition-colors hover:bg-brand-x disabled:opacity-60 disabled:cursor-not-allowed"
                        >
                            <svg
                                v-if="isLoading"
                                class="h-4 w-4 animate-spin"
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                aria-hidden="true"
                            >
                                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
                                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                            </svg>
                            <svg
                                v-else
                                class="h-4 w-4 fill-current"
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 16 16"
                                aria-hidden="true"
                            >
                                <path fill-rule="evenodd" :d="iconList.email" clip-rule="evenodd" />
                            </svg>
                            <span>{{ isLoading ? 'Sending...' : 'Send Message' }}</span>
                        </button>
                    </form>
                </div>
            </div>
        </div>

        <Teleport to="body">
            <Transition
                enter-active-class="transition-all duration-300 ease-out"
                enter-from-class="opacity-0 translate-y-4"
                enter-to-class="opacity-100 translate-y-0"
                leave-active-class="transition-all duration-200 ease-in"
                leave-from-class="opacity-100 translate-y-0"
                leave-to-class="opacity-0 translate-y-4"
            >
                <div
                    v-if="toast.show"
                    class="fixed bottom-20 md:bottom-6 right-4 sm:right-6 z-50 glass-panel-strong flex items-center gap-3 rounded-2xl px-5 py-4 max-w-sm w-[calc(100vw-2rem)] sm:w-auto"
                    :class="toast.type === 'success' ? 'border-brand-y/60' : 'border-red-500/70'"
                    role="status"
                >
                    <svg
                        v-if="toast.type === 'success'"
                        class="h-5 w-5 shrink-0 text-brand-y"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke-width="2"
                        stroke="currentColor"
                        aria-hidden="true"
                    >
                        <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <svg
                        v-else
                        class="h-5 w-5 shrink-0 text-red-400"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke-width="2"
                        stroke="currentColor"
                        aria-hidden="true"
                    >
                        <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
                    </svg>
                    <p class="text-sm font-medium text-ink leading-snug">{{ toast.message }}</p>
                    <button
                        type="button"
                        @click="closeToast"
                        class="ml-auto cursor-pointer text-ink-muted hover:text-ink px-1 text-lg leading-none"
                        aria-label="Dismiss notification"
                    >
                        &times;
                    </button>
                </div>
            </Transition>
        </Teleport>
    </Section>
</template>

<style scoped>
@import 'tailwindcss/theme' theme(reference);
@import '../assets/styles/theme.css' theme(reference);

.contact-input {
    @apply block w-full rounded-xl border border-hairline bg-white/[0.03] px-3.5 py-2.5 text-sm text-ink transition-colors focus:border-brand-y focus:bg-white/[0.05] focus:outline-none;
}

.contact-input[aria-invalid='true'] {
    @apply border-red-400/80;
}
</style>
