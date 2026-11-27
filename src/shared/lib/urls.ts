export function sanitizeExternalHref(
    rawUrl: string | undefined | null
): string | null {
    if (!rawUrl) return null;
    try {
        const parsed = new URL(rawUrl, 'https://shakilnwz.pages.dev');
        if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
            return rawUrl;
        }
        return null;
    } catch {
        return null;
    }
}
