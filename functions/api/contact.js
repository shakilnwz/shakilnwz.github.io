export async function onRequestPost(context) {
    try {
        const { request, env } = context;

        const contentType = request.headers.get("content-type") || "";
        if (!contentType.includes("application/json")) {
            return new Response(
                JSON.stringify({ error: "Invalid content type, expected application/json." }),
                { status: 400, headers: { "Content-Type": "application/json" } }
            );
        }

        const body = await request.json();
        if (!body || typeof body !== "object" || Array.isArray(body)) {
            return new Response(
                JSON.stringify({ error: "Invalid request payload." }),
                { status: 400, headers: { "Content-Type": "application/json" } }
            );
        }

        const { name, email, message } = body;

        const trimmedName = typeof name === "string" ? name.trim() : "";
        const trimmedEmail = typeof email === "string" ? email.trim() : "";
        const trimmedMessage = typeof message === "string" ? message.trim() : "";

        if (trimmedName.length < 2 || trimmedName.length > 120) {
            return new Response(
                JSON.stringify({ error: "Name must be between 2 and 120 characters." }),
                { status: 400, headers: { "Content-Type": "application/json" } }
            );
        }

        if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
            return new Response(
                JSON.stringify({ error: "A valid email address is required." }),
                { status: 400, headers: { "Content-Type": "application/json" } }
            );
        }

        if (trimmedMessage.length < 10 || trimmedMessage.length > 2000) {
            return new Response(
                JSON.stringify({ error: "Message must be between 10 and 2000 characters." }),
                { status: 400, headers: { "Content-Type": "application/json" } }
            );
        }

        const apiKey = env.RESEND_API_KEY;
        if (!apiKey) {
            return new Response(
                JSON.stringify({
                    error: "Email service not configured. Please set RESEND_API_KEY in Cloudflare Pages settings."
                }),
                { status: 500, headers: { "Content-Type": "application/json" } }
            );
        }

        const toEmail = env.TO_EMAIL || "shakilnwz@gmail.com";
        const fromEmail = env.FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";

        // Send email via Resend API
        const resendResponse = await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${apiKey}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                from: fromEmail,
                to: toEmail,
                reply_to: trimmedEmail,
                subject: `New Contact Form Message from ${trimmedName}`,
                html: `
                    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; line-height: 1.6; color: #111; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e5e7eb; border-radius: 8px;">
                        <h2 style="color: #4f46e5; margin-top: 0;">New Contact Form Message</h2>
                        <p style="margin: 8px 0;"><strong>Name:</strong> ${escapeHtml(trimmedName)}</p>
                        <p style="margin: 8px 0;"><strong>Email:</strong> <a href="mailto:${escapeHtml(trimmedEmail)}">${escapeHtml(trimmedEmail)}</a></p>
                        <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 20px 0;" />
                        <p style="margin: 8px 0;"><strong>Message:</strong></p>
                        <div style="white-space: pre-wrap; background: #f9fafb; padding: 16px; border-radius: 6px; font-size: 15px; border: 1px solid #f3f4f6;">${escapeHtml(trimmedMessage)}</div>
                    </div>
                `,
            }),
        });

        if (!resendResponse.ok) {
            const errText = await resendResponse.text();
            console.error("Resend API error:", errText);
            return new Response(
                JSON.stringify({ error: "Unable to deliver message right now. Please try again later." }),
                { status: 502, headers: { "Content-Type": "application/json" } }
            );
        }

        return new Response(
            JSON.stringify({ success: true, message: "Your message has been sent successfully!" }),
            { status: 200, headers: { "Content-Type": "application/json" } }
        );
    } catch (err) {
        console.error("Contact relay error:", err);
        return new Response(
            JSON.stringify({ error: "An unexpected error occurred." }),
            { status: 500, headers: { "Content-Type": "application/json" } }
        );
    }
}

function escapeHtml(str) {
    return str
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}
