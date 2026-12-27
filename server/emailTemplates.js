/**
 * Branded, email-client-safe HTML email templates matching the portfolio's
 * Midnight Velvet (#090B14), Royal Indigo (#7C5CFC) & Electric Cyan (#22D3EE) identity.
 * All dynamic inputs must already be HTML-escaped before being passed in.
 */

const SITE_URL = process.env.PORTFOLIO_URL || 'https://portfolio-azhgau-1.onrender.com';
const RESUME_URL = `${SITE_URL}/resume.pdf`;
const LINKEDIN_URL = 'https://linkedin.com/in/azhagumalai-krishnan-05b9252a0';
const OWNER_NAME = 'Azhagumalai Krishnan';
const OWNER_ROLE = 'Full Stack Developer';
const OWNER_EMAIL = 'malaiazhagu750@gmail.com';

export function buildOwnerNotificationEmail({
  rawName,
  rawEmail,
  safeName,
  safeEmail,
  safeMessage,
  receivedAt,
}) {
  const replySubject = encodeURIComponent(`Re: Your inquiry via ${OWNER_NAME}'s Portfolio`);
  const mailtoReply = `mailto:${encodeURIComponent(rawEmail)}?subject=${replySubject}`;

  return {
    subject: `New Portfolio Inquiry from ${rawName}`,
    text: [
      `New inquiry received on your portfolio:`,
      ``,
      `Name: ${rawName}`,
      `Email: ${rawEmail}`,
      `Received: ${receivedAt}`,
      ``,
      `Message:`,
      safeMessage.replace(/<br\s*\/?>/gi, '\n'),
      ``,
      `Reply directly to: ${rawEmail}`,
    ].join('\n'),
    html: `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>New Portfolio Inquiry</title>
  </head>
  <body style="margin:0;padding:0;background-color:#070911;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#f1f5ff;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#070911;padding:32px 14px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;background-color:#0f1326;border:1px solid #242b4d;border-radius:18px;overflow:hidden;">
            <!-- Top gradient bar -->
            <tr>
              <td style="height:4px;background:linear-gradient(90deg,#7c5cfc 0%,#22d3ee 100%);font-size:0;line-height:0;">&nbsp;</td>
            </tr>

            <!-- Header -->
            <tr>
              <td style="padding:28px 32px 18px 32px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                  <tr>
                    <td style="vertical-align:middle;">
                      <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                        <tr>
                          <td align="center" valign="middle" style="width:38px;height:38px;border-radius:10px;background:linear-gradient(135deg,#2a2356,#12384a);border:1px solid #7c5cfc;color:#f1f5ff;font-size:13px;font-weight:700;letter-spacing:1px;">
                            AK
                          </td>
                          <td style="padding-left:12px;">
                            <div style="font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#22d3ee;">
                              New Lead Notification
                            </div>
                            <div style="font-size:19px;font-weight:600;color:#f1f5ff;margin-top:2px;">
                              Portfolio Inquiry Received
                            </div>
                          </td>
                        </tr>
                      </table>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Sender details card -->
            <tr>
              <td style="padding:0 32px 18px 32px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#151a33;border:1px solid #262e52;border-radius:14px;">
                  <tr>
                    <td style="padding:18px 20px;">
                      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                        <tr>
                          <td style="padding-bottom:10px;border-bottom:1px solid #22294a;">
                            <div style="font-size:10px;font-weight:700;letter-spacing:1.6px;text-transform:uppercase;color:#9ba4c4;">
                              From
                            </div>
                            <div style="font-size:16px;font-weight:600;color:#f1f5ff;margin-top:3px;">
                              ${safeName}
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td style="padding-top:10px;">
                            <div style="font-size:10px;font-weight:700;letter-spacing:1.6px;text-transform:uppercase;color:#9ba4c4;">
                              Email Address
                            </div>
                            <div style="font-size:14px;margin-top:3px;">
                              <a href="mailto:${safeEmail}" style="color:#67e8f9;text-decoration:none;font-weight:500;">
                                ${safeEmail}
                              </a>
                            </div>
                          </td>
                        </tr>
                      </table>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Message body -->
            <tr>
              <td style="padding:0 32px 24px 32px;">
                <div style="font-size:10px;font-weight:700;letter-spacing:1.6px;text-transform:uppercase;color:#9ba4c4;margin-bottom:8px;">
                  Message
                </div>
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#0b0e1c;border:1px solid #242b4d;border-left:3px solid #7c5cfc;border-radius:12px;">
                  <tr>
                    <td style="padding:18px 20px;font-size:14.5px;line-height:1.68;color:#dde4fb;">
                      ${safeMessage}
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Action button -->
            <tr>
              <td style="padding:0 32px 28px 32px;">
                <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                  <tr>
                    <td align="center" style="border-radius:999px;background:linear-gradient(135deg,#7c5cfc 0%,#3b82f6 100%);">
                      <a href="${mailtoReply}" style="display:inline-block;padding:12px 26px;font-size:13.5px;font-weight:600;color:#ffffff;text-decoration:none;letter-spacing:0.3px;">
                        Reply to ${safeName} &rarr;
                      </a>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Footer -->
            <tr>
              <td style="padding:16px 32px;background-color:#0a0d19;border-top:1px solid #1e2442;font-size:12px;color:#7f8ab0;">
                Received on ${receivedAt} &bull; Sent via
                <a href="${SITE_URL}" style="color:#a78bfa;text-decoration:none;">Portfolio Contact Form</a>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`,
  };
}

export function buildClientAutoReplyEmail({
  rawName,
  safeName,
  safeMessage,
}) {
  return {
    subject: `Thank you for reaching out — ${OWNER_NAME}`,
    text: [
      `Hi ${rawName},`,
      ``,
      `Thank you for getting in touch through my portfolio! I have received your message and will get back to you within 24 hours.`,
      ``,
      `Here is a copy of your message:`,
      safeMessage.replace(/<br\s*\/?>/gi, '\n'),
      ``,
      `In the meantime, feel free to explore my work or connect with me:`,
      `Portfolio: ${SITE_URL}`,
      `LinkedIn: ${LINKEDIN_URL}`,
      `Resume: ${RESUME_URL}`,
      ``,
      `Warm regards,`,
      `${OWNER_NAME}`,
      `${OWNER_ROLE}`,
      `${OWNER_EMAIL}`,
    ].join('\n'),
    html: `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Thank you for reaching out</title>
  </head>
  <body style="margin:0;padding:0;background-color:#070911;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#f1f5ff;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#070911;padding:32px 14px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;background-color:#0f1326;border:1px solid #242b4d;border-radius:18px;overflow:hidden;">
            <!-- Top gradient bar -->
            <tr>
              <td style="height:4px;background:linear-gradient(90deg,#7c5cfc 0%,#22d3ee 100%);font-size:0;line-height:0;">&nbsp;</td>
            </tr>

            <!-- Brand Header -->
            <tr>
              <td style="padding:30px 32px 12px 32px;">
                <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                  <tr>
                    <td align="center" valign="middle" style="width:42px;height:42px;border-radius:12px;background:linear-gradient(135deg,#2a2356,#12384a);border:1px solid #7c5cfc;color:#f1f5ff;font-size:14px;font-weight:700;letter-spacing:1px;">
                      AK
                    </td>
                    <td style="padding-left:14px;">
                      <div style="font-size:17px;font-weight:600;color:#f1f5ff;">
                        ${OWNER_NAME}
                      </div>
                      <div style="font-size:12px;color:#22d3ee;letter-spacing:0.6px;margin-top:2px;">
                        ${OWNER_ROLE}
                      </div>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Greeting -->
            <tr>
              <td style="padding:18px 32px 6px 32px;">
                <h1 style="margin:0;font-size:22px;font-weight:600;color:#f1f5ff;line-height:1.3;">
                  Thank you for reaching out, ${safeName}.
                </h1>
              </td>
            </tr>

            <tr>
              <td style="padding:8px 32px 20px 32px;font-size:14.5px;line-height:1.72;color:#c8d0ea;">
                I have received your message through my portfolio and appreciate you taking the time to connect.
                I typically respond within <strong style="color:#67e8f9;">24 hours</strong> with thoughts on next steps,
                availability, or how we can work together.
              </td>
            </tr>

            <!-- Message recap box -->
            <tr>
              <td style="padding:0 32px 24px 32px;">
                <div style="font-size:10px;font-weight:700;letter-spacing:1.6px;text-transform:uppercase;color:#9ba4c4;margin-bottom:8px;">
                  Copy of Your Message
                </div>
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#0b0e1c;border:1px solid #242b4d;border-left:3px solid #22d3ee;border-radius:12px;">
                  <tr>
                    <td style="padding:16px 20px;font-size:13.8px;line-height:1.65;color:#cbd5f5;">
                      ${safeMessage}
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Quick action links -->
            <tr>
              <td style="padding:0 32px 28px 32px;">
                <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                  <tr>
                    <td align="center" style="border-radius:999px;background:linear-gradient(135deg,#7c5cfc 0%,#3b82f6 100%);">
                      <a href="${SITE_URL}" style="display:inline-block;padding:12px 24px;font-size:13px;font-weight:600;color:#ffffff;text-decoration:none;letter-spacing:0.3px;">
                        Visit Portfolio
                      </a>
                    </td>
                    <td width="12">&nbsp;</td>
                    <td align="center" style="border-radius:999px;background-color:#151a33;border:1px solid #2d3763;">
                      <a href="${LINKEDIN_URL}" style="display:inline-block;padding:11px 22px;font-size:13px;font-weight:600;color:#e2e8ff;text-decoration:none;letter-spacing:0.3px;">
                        Connect on LinkedIn
                      </a>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Highlights strip -->
            <tr>
              <td style="padding:0 32px 24px 32px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#141932;border:1px solid #222a4c;border-radius:12px;">
                  <tr>
                    <td style="padding:14px 18px;font-size:12.5px;color:#b8c2e0;line-height:1.6;">
                      <strong style="color:#f1f5ff;">Core Expertise:</strong>
                      React.js &bull; Node.js &bull; Express.js &bull; MongoDB &bull; TypeScript &bull; PHP &bull; WordPress
                      <br />
                      <a href="${RESUME_URL}" style="color:#67e8f9;text-decoration:none;font-weight:500;">
                        Download Resume (PDF) &rarr;
                      </a>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Signature / Footer -->
            <tr>
              <td style="padding:18px 32px 24px 32px;background-color:#0a0d19;border-top:1px solid #1e2442;">
                <div style="font-size:13.5px;font-weight:600;color:#f1f5ff;">
                  Warm regards, ${OWNER_NAME}
                </div>
                <div style="font-size:12px;color:#9ba4c4;margin-top:3px;">
                  ${OWNER_ROLE} &bull;
                  <a href="mailto:${OWNER_EMAIL}" style="color:#a78bfa;text-decoration:none;">${OWNER_EMAIL}</a>
                </div>
                <div style="font-size:11px;color:#68739a;margin-top:10px;">
                  This is an automated confirmation that your message reached my inbox. You will receive a personal reply shortly.
                </div>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`,
  };
}
