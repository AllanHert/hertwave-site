import { type NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

// Remetente e destinatário configuráveis por env (Vercel). Os fallbacks usam
// o sandbox do Resend (onboarding@resend.dev) e o e-mail público da Hertwave;
// defina RESEND_FROM/RESEND_TO quando o domínio estiver verificado.
const FROM_ADDRESS = process.env.RESEND_FROM ?? "Hertwave <onboarding@resend.dev>";
const TO_ADDRESS = process.env.RESEND_TO ?? "contato@hertwave.com";

const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 60_000;

const rateLimitMap = new Map<string, { count: number; resetTime: number }>();

const rateLimit = (ip: string): boolean => {
  const now = Date.now();
  const record = rateLimitMap.get(ip);
  if (!record || now > record.resetTime) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }
  if (record.count >= RATE_LIMIT_MAX) {
    return false;
  }
  record.count++;
  return true;
};

const sanitize = (str: string, maxLength = 1000) =>
  str
    .replace(/<[^>]*>/g, "")
    .trim()
    .slice(0, maxLength);

const escapeHtml = (str: string) =>
  str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface ContactBody {
  name?: string;
  email?: string;
  phone?: string;
  telefone?: string;
  service?: string;
  servico?: string;
  message?: string;
  mensagem?: string;
  website?: string;
  honeypot?: string;
}

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
      request.headers.get("x-real-ip") ||
      "unknown";

    if (!rateLimit(ip)) {
      return NextResponse.json(
        { error: "Muitas requisições. Tente novamente em 1 minuto." },
        { status: 429 },
      );
    }

    const body = (await request.json()) as ContactBody;

    // Honeypot - bot detectado, finge sucesso sem enviar nada
    if (body.website || body.honeypot) {
      return NextResponse.json({ success: true });
    }

    const name = sanitize(body.name ?? "", 200);
    const email = sanitize(body.email ?? "", 200);
    const phone = sanitize(body.phone ?? body.telefone ?? "", 50);
    const service = sanitize(body.service ?? body.servico ?? "", 200);
    const message = sanitize(body.message ?? body.mensagem ?? "", 5000);

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Nome, email e mensagem são obrigatórios." },
        { status: 400 },
      );
    }

    if (!EMAIL_REGEX.test(email)) {
      return NextResponse.json({ error: "Email inválido." }, { status: 400 });
    }

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safePhone = escapeHtml(phone);
    const safeService = escapeHtml(service);
    const safeMessage = escapeHtml(message);

    const html = `
      <div style="font-family: 'Segoe UI', Tahoma, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="background: linear-gradient(135deg, #0070f3, #38bdf8); padding: 24px; border-radius: 12px 12px 0 0;">
          <h1 style="color: white; margin: 0; font-size: 20px;">Novo contato pelo site</h1>
        </div>
        <div style="background: #f9fafb; padding: 24px; border: 1px solid #e5e7eb; border-top: none; border-radius: 0 0 12px 12px;">
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 8px 0; font-weight: 600; color: #374151; width: 100px;">Nome:</td>
              <td style="padding: 8px 0; color: #111827;">${safeName}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: 600; color: #374151;">Email:</td>
              <td style="padding: 8px 0; color: #111827;">
                <a href="mailto:${safeEmail}" style="color: #0070f3;">${safeEmail}</a>
              </td>
            </tr>
            ${
              safePhone
                ? `<tr><td style="padding: 8px 0; font-weight: 600; color: #374151;">Telefone:</td><td style="padding: 8px 0; color: #111827;">${safePhone}</td></tr>`
                : ""
            }
            ${
              safeService
                ? `<tr><td style="padding: 8px 0; font-weight: 600; color: #374151;">Serviço:</td><td style="padding: 8px 0; color: #111827;">${safeService}</td></tr>`
                : ""
            }
          </table>
          <div style="margin-top: 16px; padding-top: 16px; border-top: 1px solid #e5e7eb;">
            <p style="font-weight: 600; color: #374151; margin-bottom: 8px;">Mensagem:</p>
            <p style="color: #111827; line-height: 1.6; white-space: pre-wrap;">${safeMessage}</p>
          </div>
        </div>
        <p style="text-align: center; margin-top: 16px; font-size: 12px; color: #9ca3af;">
          Enviado pelo formulário de contato do site hertwave.com
        </p>
      </div>
    `;

    // Lazy-init: instanciar o Resend só no handler (não no topo do módulo),
    // pra coleta de page data no build não exigir a env e quebrar tudo.
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.error("RESEND_API_KEY ausente");
      return NextResponse.json(
        { error: "Erro interno. Tente novamente." },
        { status: 500 },
      );
    }
    const resend = new Resend(apiKey);

    const { data, error } = await resend.emails.send({
      from: FROM_ADDRESS,
      to: [TO_ADDRESS],
      replyTo: email,
      subject: `Novo contato: ${name}${service ? ` - ${service}` : ""}`,
      html,
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json(
        { error: "Erro ao enviar mensagem. Tente novamente." },
        { status: 500 },
      );
    }

    return NextResponse.json({ success: true, id: data?.id });
  } catch (err) {
    console.error("Contact form error:", err);
    return NextResponse.json(
      { error: "Erro interno. Tente novamente." },
      { status: 500 },
    );
  }
}
