import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { sanitizeExternalHref } from '@/shared/lib/urls';

const SRC_ROOT = path.resolve(process.cwd(), 'src');

function collectSourceFiles(dir: string): string[] {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    const files: string[] = [];

    for (const entry of entries) {
        const fullPath = path.join(dir, entry.name);
        if (entry.isDirectory()) {
            files.push(...collectSourceFiles(fullPath));
        } else if (/\.(ts|tsx|css|js|jsx|vue)$/.test(entry.name)) {
            files.push(fullPath);
        }
    }

    return files;
}

describe('architecture and formatting conventions', () => {
    it('contains zero legacy Vue files in src', () => {
        const sourceFiles = collectSourceFiles(SRC_ROOT);
        const vueFiles = sourceFiles.filter((filePath) =>
            filePath.endsWith('.vue')
        );
        expect(vueFiles).toEqual([]);
    });

    it('contains zero legacy fontsource, Inter, JetBrains, or @/assets imports in src', () => {
        const sourceFiles = collectSourceFiles(SRC_ROOT);
        const forbidden =
            /\bInter\b|Inter Variable|JetBrains|@fontsource-variable|@\/assets/;
        const offenders = sourceFiles
            .filter((filePath) =>
                forbidden.test(fs.readFileSync(filePath, 'utf8'))
            )
            .map((filePath) => path.relative(process.cwd(), filePath));

        expect(offenders).toEqual([]);
    });

    it('enforces zero em-dashes and zero developer-portfolio phrasing in UI source files', () => {
        const sourceFiles = collectSourceFiles(SRC_ROOT).filter((filePath) =>
            /\.(ts|tsx)$/.test(filePath)
        );
        const offenders: string[] = [];

        for (const filePath of sourceFiles) {
            const content = fs.readFileSync(filePath, 'utf8');
            if (content.includes('—') || /developer portfolio/i.test(content)) {
                offenders.push(path.relative(process.cwd(), filePath));
            }
        }

        expect(offenders).toEqual([]);
    });

    it('restricts process.env access to src/env.ts', () => {
        const sourceFiles = collectSourceFiles(SRC_ROOT).filter((filePath) =>
            /\.(ts|tsx)$/.test(filePath)
        );
        const offenders = sourceFiles
            .filter(
                (filePath) =>
                    path.relative(SRC_ROOT, filePath) !== 'env.ts' &&
                    fs.readFileSync(filePath, 'utf8').includes('process.env')
            )
            .map((filePath) => path.relative(process.cwd(), filePath));

        expect(offenders).toEqual([]);
    });

    it('keeps layout.tsx and page.tsx as Server Components and provides error/loading/not-found shells', () => {
        const appFiles = collectSourceFiles(path.join(SRC_ROOT, 'app'));
        const routeFiles = appFiles.filter((filePath) =>
            /(layout|page)\.tsx$/.test(filePath)
        );
        const clientRoutes = routeFiles
            .filter((filePath) =>
                fs
                    .readFileSync(filePath, 'utf8')
                    .trimStart()
                    .startsWith("'use client'")
            )
            .map((filePath) => path.relative(process.cwd(), filePath));

        expect(clientRoutes).toEqual([]);
        expect(fs.existsSync(path.join(SRC_ROOT, 'app/error.tsx'))).toBe(true);
        expect(fs.existsSync(path.join(SRC_ROOT, 'app/loading.tsx'))).toBe(
            true
        );
        expect(fs.existsSync(path.join(SRC_ROOT, 'app/not-found.tsx'))).toBe(
            true
        );
    });

    it('rejects unsafe external URL protocols', () => {
        expect(sanitizeExternalHref('javascript:alert(1)')).toBeNull();
        expect(
            sanitizeExternalHref('data:text/html,<script>alert(1)</script>')
        ).toBeNull();
        expect(sanitizeExternalHref('https://github.com/shakilnwz')).toBe(
            'https://github.com/shakilnwz'
        );
    });
});
