import type { StaticImageData } from 'next/image';
import alpinejs from '@/assets/icons/alpinejs.svg';
import css from '@/assets/icons/css.svg';
import html from '@/assets/icons/html.svg';
import js from '@/assets/icons/js.svg';
import laravel from '@/assets/icons/laravel.svg';
import php from '@/assets/icons/php.svg';
import tailwind from '@/assets/icons/tailwind.svg';
import vue from '@/assets/icons/vue.svg';
import wordpress from '@/assets/icons/wordpress.svg';
import type { MilestoneKey } from '@/modules/timeline/schemas';

export const MILESTONE_ICONS: Record<MilestoneKey, StaticImageData> = {
    alpinejs,
    vue,
    laravel,
    tailwind,
    wordpress,
    php,
    js,
    css,
    html,
};
