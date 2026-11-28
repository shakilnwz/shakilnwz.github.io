export function onRequestPost(context: {
    request: Request;
    env: Record<string, string | undefined>;
}): Promise<Response>;
