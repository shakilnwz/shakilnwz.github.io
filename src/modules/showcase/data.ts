import { z } from 'zod';
import rawProjects from '@/assets/projects.json';
import { type Project, type ProjectCategory, ProjectSchema } from './schemas';

const ProjectsListSchema = z.array(ProjectSchema);
const cachedProjects: readonly Project[] = Object.freeze(
    ProjectsListSchema.parse(rawProjects)
);

export function getProjects(): readonly Project[] {
    return cachedProjects;
}

export function classifyProjectCategory(
    project: Project
): Exclude<ProjectCategory, 'All'> {
    const tags = project.tags.map((tag) => tag.toLowerCase());
    if (tags.includes('wordpress')) {
        return 'WordPress';
    }
    if (
        tags.some(
            (tag) =>
                tag === 'js' || tag === 'javascript' || tag === 'themeforest'
        )
    ) {
        return 'Frontend & JS';
    }
    return 'HTML & CSS';
}
