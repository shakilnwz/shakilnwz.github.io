import type { StaticImageData } from 'next/image';
import atroly from '@/assets/projects/atroly.webp';
import besomoy from '@/assets/projects/besomoy.webp';
import educavo from '@/assets/projects/educavo.webp';
import eliteabu from '@/assets/projects/eliteabu.webp';
import fccrwd from '@/assets/projects/fccrwd.webp';
import imaginesignage from '@/assets/projects/imaginesignage.webp';
import lifkoach from '@/assets/projects/lifkoach.webp';
import type { ProjectThumbnail } from '@/modules/showcase/schemas';

export const PROJECT_THUMBNAILS: Record<ProjectThumbnail, StaticImageData> = {
    atroly,
    besomoy,
    imaginesignage,
    eliteabu,
    educavo,
    lifkoach,
    fccrwd,
};
