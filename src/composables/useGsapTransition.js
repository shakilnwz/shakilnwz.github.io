import { gsap, ScrollTrigger, ScrollSmoother } from '../plugins/gsap';

export function usePageTransition() {
    const prefersReduced = () =>
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const beforeEnter = (el) => {
        gsap.set(el, {
            autoAlpha: 0,
            y: prefersReduced() ? 0 : 14,
        });
    };

    const enter = (el, done) => {
        const smoother = ScrollSmoother.get();
        if (smoother) {
            smoother.scrollTo(0, false);
        } else {
            window.scrollTo(0, 0);
        }

        gsap.to(el, {
            autoAlpha: 1,
            y: 0,
            duration: prefersReduced() ? 0.12 : 0.42,
            ease: 'power3.out',
            clearProps: 'transform,opacity,visibility',
            onComplete: () => {
                ScrollTrigger.refresh();
                done();
            },
        });
    };

    const leave = (el, done) => {
        gsap.to(el, {
            autoAlpha: 0,
            y: prefersReduced() ? 0 : -10,
            duration: prefersReduced() ? 0.1 : 0.22,
            ease: 'power2.in',
            onComplete: done,
        });
    };

    return { beforeEnter, enter, leave };
}
