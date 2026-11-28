type PagesContext = {
    request: Request;
    env: Record<string, string | undefined>;
};

export function onRequestOptions(): Promise<Response>;
export function onRequest(context: PagesContext): Promise<Response>;
export function onRequestPost(context: PagesContext): Promise<Response>;
