import transporter from "./emailTransporter.js";

const sendEmail = async ({ to, subject, html }) => {
  try {
    console.log("📧 Sending Email to:", to);
    const info = await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to,
      subject,
      html,
    });

    console.log("✅ Email Sent:", info.messageId);
    return info;
  } catch (err) {
    console.error("SMTP ERROR:", err);
    throw err;
  }
};

export default sendEmail;