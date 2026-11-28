import type { ZodType } from 'zod';

export type ApiResult<T> =
    { ok: true; data: T } | { ok: false; status: number; message: string };

export async function postJson<TResponse>(
    endpoint: string,
    payload: unknown,
    responseSchema: ZodType<TResponse>
): Promise<ApiResult<TResponse>> {
    try {
        const res = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
        });

        let raw: unknown = null;
        try {
            raw = await res.json();
        } catch {
            raw = null;
        }

        if (!res.ok) {
            const errorMessage =
                typeof raw === 'object' &&
                raw !== null &&
                'error' in raw &&
                typeof raw.error === 'string'
                    ? raw.error
                    : 'Request failed. Please try again.';
            return { ok: false, status: res.status, message: errorMessage };
        }

        const parsed = responseSchema.safeParse(raw);
        if (!parsed.success) {
            return {
                ok: false,
                status: 500,
                message: 'Unexpected server response format.',
            };
        }

        return { ok: true, data: parsed.data };
    } catch {
        return {
            ok: false,
            status: 0,
            message: 'Network error. Please try again shortly.',
        };
    }
}
