import { Resend } from "resend";

type OrderLine = {
  name: string;
  quantity: number;
  amount: number; // in cents
};

type OrderConfirmationInput = {
  to: string;
  orderNumber: string;
  lines: OrderLine[];
  total: number; // in cents
};

const FROM_ADDRESS = process.env.ORDER_EMAIL_FROM || "Origen Labs <orders@origenlabs.com>";

/**
 * Sends a branded order confirmation email via Resend.
 * No-ops (logs + returns) if RESEND_API_KEY isn't set, so local dev and
 * demo-mode checkouts never throw just because email isn't configured yet.
 */
export async function sendOrderConfirmation({
  to,
  orderNumber,
  lines,
  total,
}: OrderConfirmationInput) {
  if (!process.env.RESEND_API_KEY) {
    console.log(
      `[email] RESEND_API_KEY not set — skipping confirmation email for order ${orderNumber} to ${to}`
    );
    return { skipped: true };
  }

  const resend = new Resend(process.env.RESEND_API_KEY);

  const rows = lines
    .map(
      (l) => `
        <tr>
          <td style="padding:10px 0;color:#16302A;font-family:sans-serif;font-size:14px;">${l.name} × ${l.quantity}</td>
          <td style="padding:10px 0;text-align:right;color:#16302A;font-family:monospace;font-size:14px;">$${(l.amount / 100).toFixed(2)}</td>
        </tr>`
    )
    .join("");

  const html = `
  <div style="background:#F5F1E6;padding:40px 20px;font-family:sans-serif;">
    <div style="max-width:480px;margin:0 auto;background:#ffffff;border-radius:16px;overflow:hidden;">
      <div style="background:#16302A;padding:28px 32px;">
        <span style="color:#F5F1E6;font-size:20px;">Origen <span style="color:#C9A24B;">Labs</span></span>
      </div>
      <div style="padding:32px;">
        <p style="color:#16302A;font-size:12px;letter-spacing:2px;text-transform:uppercase;margin:0 0 8px;">Order Confirmed</p>
        <h1 style="color:#16302A;font-size:22px;margin:0 0 16px;">Thank you for your order.</h1>
        <p style="color:#4b4b45;font-size:14px;line-height:1.6;margin:0 0 24px;">
          Order #${orderNumber} has been received and is being prepared for shipment.
        </p>
        <table style="width:100%;border-collapse:collapse;border-top:1px solid #e5e1d6;">
          ${rows}
        </table>
        <div style="border-top:1px solid #e5e1d6;margin-top:8px;padding-top:12px;display:flex;justify-content:space-between;">
          <span style="color:#16302A;font-weight:600;font-size:14px;">Total</span>
          <span style="color:#16302A;font-family:monospace;font-size:14px;float:right;">$${(total / 100).toFixed(2)}</span>
        </div>
        <p style="color:#8a897f;font-size:12px;margin-top:32px;">
          Questions about your order? Reply to this email or visit our Contact page.
        </p>
      </div>
    </div>
  </div>`;

  try {
    await resend.emails.send({
      from: FROM_ADDRESS,
      to,
      subject: `Your Origen Labs order #${orderNumber}`,
      html,
    });
    return { skipped: false };
  } catch (err) {
    console.error("[email] Failed to send order confirmation:", err);
    return { skipped: true, error: true };
  }
}
