import 'server-only';
import nodemailer from 'nodemailer';
import type { Lead } from './storage';
export const mailConfigured = () => Boolean(process.env.SMTP_HOST && process.env.SMTP_FROM && process.env.SALES_EMAIL);
export async function notify(lead: Lead) {
    if (!mailConfigured())
        return false;
    const port = Number(process.env.SMTP_PORT || 587);
    const transport = nodemailer.createTransport({ host: process.env.SMTP_HOST, port, secure: port === 465, requireTLS: port !== 465, auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined, connectionTimeout: 10000, greetingTimeout: 10000, socketTimeout: 15000 });
    await transport.sendMail({ from: process.env.SMTP_FROM, to: process.env.SALES_EMAIL, subject: `Sahiwal Automative ${lead.type} enquiry – ${lead.id}`, text: `Reference: ${lead.id}\nReceived: ${lead.createdAt}\nSource: ${lead.source}\n\n${Object.entries(lead.fields).map(([k, v]) => `${k}: ${v}`).join('\n')}` });
    return true;
}
