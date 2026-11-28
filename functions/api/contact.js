const ALLOWED_TOPICS = new Set([
    'Engineering Role',
    'Project Build',
    'Technical Advisory',
    'General',
]);

const JSON_HEADERS = {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
};

function jsonResponse(payload, status) {
    return new Response(JSON.stringify(payload), {
        status,
        headers: JSON_HEADERS,
    });
}

export async function onRequestOptions() {
    return new Response(null, { status: 204, headers: JSON_HEADERS });
}

export async function onRequest(context) {
    if (context.request.method === 'OPTIONS') {
        return onRequestOptions();
    }
    if (context.request.method !== 'POST') {
        return jsonResponse({ error: 'Method not allowed. Use POST.' }, 405);
    }
    return onRequestPost(context);
}

export async function onRequestPost(context) {
    try {
        const { request, env } = context;

        const contentType = request.headers.get('content-type') || '';
        if (!contentType.includes('application/json')) {
            return jsonResponse(
                { error: 'Invalid content type, expected application/json.' },
                400
            );
        }

        const body = await request.json();
        if (!body || typeof body !== 'object' || Array.isArray(body)) {
            return jsonResponse({ error: 'Invalid request payload.' }, 400);
        }

        const { name, email, topic, message, website } = body;

        const honeypot = typeof website === 'string' ? website.trim() : '';
        if (honeypot.length > 0) {
            return jsonResponse(
                {
                    success: true,
                    message: 'Your dispatch has been received.',
                },
                200
            );
        }

        const trimmedName = typeof name === 'string' ? name.trim() : '';
        const trimmedEmail = typeof email === 'string' ? email.trim() : '';
        const trimmedTopic = typeof topic === 'string' ? topic.trim() : '';
        const trimmedMessage =
            typeof message === 'string' ? message.trim() : '';

        if (trimmedName.length < 2 || trimmedName.length > 120) {
            return jsonResponse(
                { error: 'Name must be between 2 and 120 characters.' },
                400
            );
        }

        if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
            return jsonResponse(
                { error: 'A valid email address is required.' },
                400
            );
        }

        if (!ALLOWED_TOPICS.has(trimmedTopic)) {
            return jsonResponse(
                { error: 'Please select a valid inquiry topic.' },
                400
            );
        }

        if (trimmedMessage.length < 10 || trimmedMessage.length > 2000) {
            return jsonResponse(
                { error: 'Message must be between 10 and 2000 characters.' },
                400
            );
        }

        const apiKey = env.RESEND_API_KEY;
        if (!apiKey) {
            return jsonResponse(
                {
                    error: 'Email service not configured. Please set RESEND_API_KEY in Cloudflare Pages settings.',
                },
                500
            );
        }

        const toEmail = env.TO_EMAIL || 'shakilnwz@gmail.com';
        const fromEmail =
            env.FROM_EMAIL || 'Portfolio Contact <onboarding@resend.dev>';

        const resendResponse = await fetch('https://api.resend.com/emails', {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${apiKey}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                from: fromEmail,
                to: toEmail,
                reply_to: trimmedEmail,
                subject: `[${trimmedTopic}] New Dispatch from ${trimmedName}`,
                html: `
                    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; line-height: 1.6; color: #141413; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #d6d3cd; background: #fcfbf8;">
                        <p style="font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; color: #63615b; margin: 0 0 8px;">${escapeHtml(trimmedTopic)}</p>
                        <h2 style="color: #141413; margin: 0 0 16px;">New Contact Dispatch</h2>
                        <p style="margin: 6px 0;"><strong>Name:</strong> ${escapeHtml(trimmedName)}</p>
                        <p style="margin: 6px 0;"><strong>Email:</strong> <a href="mailto:${escapeHtml(trimmedEmail)}">${escapeHtml(trimmedEmail)}</a></p>
                        <hr style="border: none; border-top: 1px solid #d6d3cd; margin: 18px 0;" />
                        <div style="white-space: pre-wrap; background: #f5f3ee; padding: 16px; border: 1px solid #d6d3cd; font-size: 15px;">${escapeHtml(trimmedMessage)}</div>
                    </div>
                `,
            }),
        });

        if (!resendResponse.ok) {
            const errText = await resendResponse.text();
            console.error('Resend API error:', errText);
            return jsonResponse(
                {
                    error: 'Unable to deliver message right now. Please try again later.',
                },
                502
            );
        }

        return jsonResponse(
            {
                success: true,
                message: 'Your dispatch has been sent successfully.',
            },
            200
        );
    } catch (err) {
        console.error('Contact relay error:', err);
        return jsonResponse({ error: 'An unexpected error occurred.' }, 500);
    }
}

function escapeHtml(str) {
    return str
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}
