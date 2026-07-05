"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.emailTemplates = exports.sendEmail = void 0;
const nodemailer_1 = __importDefault(require("nodemailer"));
const index_1 = require("./index");
const transporter = nodemailer_1.default.createTransport({
    host: index_1.config.email.host,
    port: index_1.config.email.port,
    secure: false,
    auth: {
        user: index_1.config.email.user,
        pass: index_1.config.email.pass,
    },
});
const sendEmail = async (options) => {
    if (!index_1.config.email.user) {
        console.log(`[Email Mock] To: ${options.to}, Subject: ${options.subject}`);
        return;
    }
    await transporter.sendMail({
        from: index_1.config.email.from,
        to: options.to,
        subject: options.subject,
        html: options.html,
    });
};
exports.sendEmail = sendEmail;
exports.emailTemplates = {
    verification: (name, token) => ({
        subject: 'Verify your FreshMart account',
        html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #16a34a;">Welcome to FreshMart, ${name}!</h2>
        <p>Please verify your email address by clicking the button below:</p>
        <a href="${index_1.config.frontendUrl}/verify-email?token=${token}" 
           style="display: inline-block; background: #16a34a; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px;">
          Verify Email
        </a>
        <p style="color: #666; margin-top: 20px;">This link expires in 24 hours.</p>
      </div>
    `,
    }),
    resetPassword: (name, token) => ({
        subject: 'Reset your FreshMart password',
        html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #16a34a;">Password Reset Request</h2>
        <p>Hi ${name}, click the button below to reset your password:</p>
        <a href="${index_1.config.frontendUrl}/reset-password?token=${token}"
           style="display: inline-block; background: #16a34a; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px;">
          Reset Password
        </a>
        <p style="color: #666; margin-top: 20px;">This link expires in 1 hour. If you didn't request this, ignore this email.</p>
      </div>
    `,
    }),
    orderConfirmation: (name, orderNumber, total) => ({
        subject: `Order Confirmed - #${orderNumber}`,
        html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #16a34a;">Order Confirmed!</h2>
        <p>Hi ${name}, your order <strong>#${orderNumber}</strong> has been placed successfully.</p>
        <p>Total Amount: <strong>₹${total.toFixed(2)}</strong></p>
        <p>We'll notify you when your order is shipped.</p>
        <a href="${index_1.config.frontendUrl}/orders/${orderNumber}"
           style="display: inline-block; background: #16a34a; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px;">
          Track Order
        </a>
      </div>
    `,
    }),
};
//# sourceMappingURL=email.js.map