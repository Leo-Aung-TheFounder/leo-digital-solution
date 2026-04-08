import { Router, type Request, type Response } from "express";
import nodemailer from "nodemailer";
import { logger } from "../lib/logger";

const router = Router();

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "leo.soemoe1988@gmail.com",
    pass: process.env["GMAIL_APP_PASSWORD"],
  },
});

router.post("/contact", async (req: Request, res: Response) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    res.status(400).json({ error: "All fields are required" });
    return;
  }

  if (!process.env["GMAIL_APP_PASSWORD"]) {
    logger.error("GMAIL_APP_PASSWORD environment variable is not set");
    res.status(500).json({ error: "Email service is not configured" });
    return;
  }

  try {
    await transporter.sendMail({
      from: `"LEO Digital Website" <leo.soemoe1988@gmail.com>`,
      to: "leo.soemoe1988@gmail.com",
      replyTo: email,
      subject: `New Contact Form Message from ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333; border-bottom: 2px solid #e53e3e; padding-bottom: 10px;">
            New Contact Form Submission
          </h2>
          <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
            <tr>
              <td style="padding: 10px; font-weight: bold; color: #555; width: 120px;">Name:</td>
              <td style="padding: 10px; color: #333;">${name}</td>
            </tr>
            <tr style="background-color: #f9f9f9;">
              <td style="padding: 10px; font-weight: bold; color: #555;">Email:</td>
              <td style="padding: 10px; color: #333;"><a href="mailto:${email}">${email}</a></td>
            </tr>
            <tr>
              <td style="padding: 10px; font-weight: bold; color: #555; vertical-align: top;">Message:</td>
              <td style="padding: 10px; color: #333; white-space: pre-wrap;">${message}</td>
            </tr>
          </table>
          <p style="margin-top: 30px; font-size: 12px; color: #999;">
            This message was sent from the LEO Digital Solution website contact form.
          </p>
        </div>
      `,
    });

    logger.info({ name, email }, "Contact form email sent successfully");
    res.json({ success: true, message: "Message sent successfully" });
  } catch (error) {
    logger.error({ error }, "Failed to send contact form email");
    res.status(500).json({ error: "Failed to send message. Please try again later." });
  }
});

export default router;
