export function getNextRovingIndex(
    key: string,
    index: number,
    length: number
): number | null {
    if (length <= 0) return null;
    const last = length - 1;
    if (key === 'ArrowRight' || key === 'ArrowDown') {
        return index === last ? 0 : index + 1;
    }
    if (key === 'ArrowLeft' || key === 'ArrowUp') {
        return index === 0 ? last : index - 1;
    }
    if (key === 'Home') return 0;
    if (key === 'End') return last;
    return null;
}
