import { mailServerConfig } from './data';
import { FormData } from './types';
const nodemailer = require("nodemailer");

interface EmailOptions {
  to: string;
  from: string;
  subject: string;
  html: string;
  text?: string;
}

// Create transporter using the mail server config
const createTransporter = () => {
  return nodemailer.createTransport({
    secure: mailServerConfig.secure || false,
    service: 'gmail',
    auth: {
      user: mailServerConfig.auth.user,
      pass: mailServerConfig.auth.pass,
    },
  });
};

// Generate HTML email template
const generateEmailTemplate = (formData: FormData): string => {
  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>New Contact Form Submission</title>
      <style>
        body {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          line-height: 1.6;
          color: #333;
          background-color: #f4f4f4;
          margin: 0;
          padding: 20px;
        }
        .container {
          max-width: 600px;
          margin: 0 auto;
          background-color: #ffffff;
          border-radius: 10px;
          box-shadow: 0 0 20px rgba(0,0,0,0.1);
          overflow: hidden;
        }
        .header {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          padding: 30px;
          text-align: center;
        }
        .header h1 {
          margin: 0;
          font-size: 24px;
        }
        .content {
          padding: 30px;
        }
        .field {
          margin-bottom: 20px;
          padding: 15px;
          background-color: #f8f9fa;
          border-radius: 5px;
          border-left: 4px solid #667eea;
        }
        .field-label {
          font-weight: bold;
          color: #495057;
          margin-bottom: 5px;
          font-size: 14px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        .field-value {
          font-size: 16px;
          color: #212529;
          word-wrap: break-word;
        }
        .message-field {
          background-color: #e3f2fd;
          border-left-color: #2196f3;
        }
        .footer {
          background-color: #f8f9fa;
          padding: 20px;
          text-align: center;
          color: #6c757d;
          font-size: 14px;
          border-top: 1px solid #dee2e6;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>New Contact Form Submission</h1>
          <p>You have received a new message from your portfolio website</p>
        </div>
        <div class="content">
          <div class="field">
            <div class="field-label">Name</div>
            <div class="field-value">${formData.name}</div>
          </div>
          <div class="field">
            <div class="field-label">Email</div>
            <div class="field-value">${formData.email}</div>
          </div>
          <div class="field">
            <div class="field-label">Subject</div>
            <div class="field-value">${formData.subject}</div>
          </div>
          <div class="field message-field">
            <div class="field-label">Message</div>
            <div class="field-value">${formData.message.replace(/\n/g, '<br>')}</div>
          </div>
        </div>
        <div class="footer">
          <p>This email was sent from your portfolio contact form.</p>
          <p>Please reply directly to ${formData.email} to respond to this inquiry.</p>
        </div>
      </div>
    </body>
    </html>
  `;
};

// Generate plain text version
const generatePlainTextEmail = (formData: FormData): string => {
  return `
New Contact Form Submission

Name: ${formData.name}
Email: ${formData.email}
Subject: ${formData.subject}

Message:
${formData.message}

---
This email was sent from your portfolio contact form.
Please reply directly to ${formData.email} to respond to this inquiry.
  `;
};

// Send email function
export const sendContactEmail = async (formData: FormData): Promise<{ success: boolean; message: string }> => {
  try {
    console.log('Creating email transporter...');
    const transporter = createTransporter();

    console.log('Verifying transporter...');
    // Verify connection
    await transporter.verify();
    console.log('Transporter verified successfully');

    const emailOptions: EmailOptions = {
      from: `"${formData.name}" <${mailServerConfig.auth.user}>`,
      to: mailServerConfig.auth.user,
      subject: `Portfolio Contact: ${formData.subject}`,
      html: generateEmailTemplate(formData),
      text: generatePlainTextEmail(formData),
    };

    console.log('Sending email with options:', {
      from: emailOptions.from,
      to: emailOptions.to,
      subject: emailOptions.subject
    });

    // Send email
    const info = await transporter.sendMail(emailOptions);

    console.log('Message sent: %s', info.messageId);
    return { 
      success: true, 
      message: 'Email sent successfully!' 
    };

  } catch (error) {
    console.error('Error sending email:', error);
    return { 
      success: false, 
      message: `Failed to send email: ${error instanceof Error ? error.message : 'Unknown error'}` 
    };
  }
};

// Send auto-reply to the person who filled the form
export const sendAutoReply = async (formData: FormData): Promise<void> => {
  try {
    const transporter = createTransporter();

    const autoReplyTemplate = `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Thank you for your message</title>
        <style>
          body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            line-height: 1.6;
            color: #333;
            background-color: #f4f4f4;
            margin: 0;
            padding: 20px;
          }
          .container {
            max-width: 600px;
            margin: 0 auto;
            background-color: #ffffff;
            border-radius: 10px;
            box-shadow: 0 0 20px rgba(0,0,0,0.1);
            overflow: hidden;
          }
          .header {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 30px;
            text-align: center;
          }
          .content {
            padding: 30px;
            text-align: center;
          }
          .footer {
            background-color: #f8f9fa;
            padding: 20px;
            text-align: center;
            color: #6c757d;
            font-size: 14px;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>Thank You!</h1>
          </div>
          <div class="content">
            <h2>Hi ${formData.name},</h2>
            <p>Thank you for reaching out! I've received your message and will get back to you as soon as possible.</p>
            <p>I appreciate your interest and look forward to discussing your project with you.</p>
            <br>
            <p>Best regards,<br>Shehan Dilushanka</p>
          </div>
          <div class="footer">
            <p>This is an automated response. Please do not reply to this email.</p>
          </div>
        </div>
      </body>
      </html>
    `;

    await transporter.sendMail({
      from: mailServerConfig.auth.user,
      to: formData.email,
      subject: 'Thank you for your message!',
      html: autoReplyTemplate,
    });

  } catch (error) {
    console.error('Error sending auto-reply:', error);
    // Don't throw error for auto-reply failure
  }
};