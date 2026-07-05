import nodemailer from 'nodemailer';
import { config } from './index';

const transporter = nodemailer.createTransport({
  host: config.email.host,
  port: config.email.port,
  secure: false,
  auth: {
    user: config.email.user,
    pass: config.email.pass,
  },
});

export const sendEmail = async (options: {
  to: string;
  subject: string;
  html: string;
}): Promise<void> => {
  if (!config.email.user) {
    console.log(`[Email Mock] To: ${options.to}, Subject: ${options.subject}`);
    return;
  }

  await transporter.sendMail({
    from: config.email.from,
    to: options.to,
    subject: options.subject,
    html: options.html,
  });
};

export const emailTemplates = {
  verification: (name: string, token: string) => ({
    subject: 'Verify your FreshMart account',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #16a34a;">Welcome to FreshMart, ${name}!</h2>
        <p>Please verify your email address by clicking the button below:</p>
        <a href="${config.frontendUrl}/verify-email?token=${token}" 
           style="display: inline-block; background: #16a34a; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px;">
          Verify Email
        </a>
        <p style="color: #666; margin-top: 20px;">This link expires in 24 hours.</p>
      </div>
    `,
  }),

  resetPassword: (name: string, token: string) => ({
    subject: 'Reset your FreshMart password',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #16a34a;">Password Reset Request</h2>
        <p>Hi ${name}, click the button below to reset your password:</p>
        <a href="${config.frontendUrl}/reset-password?token=${token}"
           style="display: inline-block; background: #16a34a; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px;">
          Reset Password
        </a>
        <p style="color: #666; margin-top: 20px;">This link expires in 1 hour. If you didn't request this, ignore this email.</p>
      </div>
    `,
  }),

  orderConfirmation: (name: string, orderNumber: string, total: number) => ({
    subject: `Order Confirmed - #${orderNumber}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #16a34a;">Order Confirmed!</h2>
        <p>Hi ${name}, your order <strong>#${orderNumber}</strong> has been placed successfully.</p>
        <p>Total Amount: <strong>₹${total.toFixed(2)}</strong></p>
        <p>We'll notify you when your order is shipped.</p>
        <a href="${config.frontendUrl}/orders/${orderNumber}"
           style="display: inline-block; background: #16a34a; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px;">
          Track Order
        </a>
      </div>
    `,
  }),
};
