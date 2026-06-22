import nodemailer from "nodemailer";
import { config } from "../../config/env";
import { logger } from "../../infrastructure/logger";

const transporter = nodemailer.createTransport({
  host: config.email.host,
  port: config.email.port,
  secure: config.email.secure,
  auth: {
    user: config.email.user,
    pass: config.email.password,
  },
});

interface EmailOptions {
  to: string;
  subject: string;
  html: string;
  text?: string;
}

export class EmailService {
  async send(options: EmailOptions): Promise<void> {
    try {
      await transporter.sendMail({
        from: `"HOXBOX" <${config.email.from}>`,
        to: options.to,
        subject: options.subject,
        html: options.html,
        text: options.text || options.html.replace(/<[^>]*>/g, ""),
      });
      logger.info(`Email sent to ${options.to}: ${options.subject}`);
    } catch (error) {
      logger.error("Failed to send email", error);
      throw error;
    }
  }

  async sendVerificationEmail(email: string, token: string): Promise<void> {
    const verifyUrl = `${config.app.url}/auth/verify-email?token=${token}`;
    await this.send({
      to: email,
      subject: "Verify your HOXBOX account",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h1 style="color: #E50914;">Welcome to HOXBOX!</h1>
          <p>Please verify your email address by clicking the button below:</p>
          <a href="${verifyUrl}" style="display: inline-block; background-color: #E50914; color: white; padding: 12px 24px; text-decoration: none; border-radius: 4px; margin: 16px 0;">Verify Email</a>
          <p>This link will expire in 24 hours.</p>
          <hr style="border: none; border-top: 1px solid #eee; margin: 24px 0;">
          <p style="color: #666; font-size: 12px;">If you didn't create a HOXBOX account, please ignore this email.</p>
        </div>
      `,
    });
  }

  async sendPasswordResetEmail(email: string, token: string): Promise<void> {
    const resetUrl = `${config.app.url}/auth/reset-password?token=${token}`;
    await this.send({
      to: email,
      subject: "Reset your HOXBOX password",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h1 style="color: #E50914;">Password Reset Request</h1>
          <p>You requested to reset your password. Click the button below to create a new password:</p>
          <a href="${resetUrl}" style="display: inline-block; background-color: #E50914; color: white; padding: 12px 24px; text-decoration: none; border-radius: 4px; margin: 16px 0;">Reset Password</a>
          <p>This link will expire in 1 hour.</p>
          <p>If you didn't request this, please ignore this email and your password will remain unchanged.</p>
        </div>
      `,
    });
  }

  async sendSubscriptionConfirmation(email: string, tier: string, duration: string): Promise<void> {
    await this.send({
      to: email,
      subject: "Welcome to HOXBOX Premium!",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h1 style="color: #E50914;">🎉 Welcome to ${tier}!</h1>
          <p>Your subscription is now active. Here's what you get:</p>
          <ul>
            <li>HD/4K quality streaming</li>
            <li>Ad-free experience</li>
            <li>Offline downloads</li>
            <li>Exclusive content access</li>
          </ul>
          <p>Duration: ${duration}</p>
          <p>Thank you for supporting HOXBOX!</p>
        </div>
      `,
    });
  }

  async sendCoinPurchaseConfirmation(email: string, coins: number, amount: number): Promise<void> {
    await this.send({
      to: email,
      subject: "Coins added to your HOXBOX account!",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h1 style="color: #FFD700;">🪙 ${coins} Coins Added!</h1>
          <p>Your purchase was successful.</p>
          <p>Amount: $${amount}</p>
          <p>Enjoy watching!</p>
        </div>
      `,
    });
  }
}

export const emailService = new EmailService();