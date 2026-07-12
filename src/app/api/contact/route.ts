import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request: Request) {
  try {
    const { name, email, message } = await request.json();

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Name, email, and message are required.' },
        { status: 400 }
      );
    }

    const recipient = 'vicase312@gmail.com';
    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = process.env.SMTP_PORT;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;

    if (smtpHost && smtpPort && smtpUser && smtpPass) {
      // SMTP is configured, send the real email
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: parseInt(smtpPort),
        secure: smtpPort === '465', // true for 465, false for other ports
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      const mailOptions = {
        from: `"${name} (via HamsDev)" <${smtpUser}>`,
        replyTo: email,
        to: recipient,
        subject: `New Collaboration Request from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
        html: `
          <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px;">
            <h2 style="color: #00dbe9; border-bottom: 2px solid #00dbe9; padding-bottom: 10px; margin-top: 0;">New Collaboration Request</h2>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
            <div style="margin-top: 20px; padding: 15px; background-color: #f9f9f9; border-left: 4px solid #00dbe9; border-radius: 4px;">
              <p style="margin: 0; white-space: pre-wrap;">${message}</p>
            </div>
          </div>
        `,
      };

      await transporter.sendMail(mailOptions);
      console.log(`[Email Service] Collaboration email successfully sent to ${recipient} from ${email}`);

      return NextResponse.json({
        success: true,
        message: 'Message sent successfully.',
      });
    } else {
      // SMTP is not configured, simulate success and log to console
      console.log('\n=================== SIMULATED EMAIL ===================');
      console.log(`Recipient: ${recipient}`);
      console.log(`From Name: ${name}`);
      console.log(`Reply-To Email: ${email}`);
      console.log(`Subject: New Collaboration Request from ${name}`);
      console.log(`Message:\n${message}`);
      console.log('=======================================================\n');
      console.log('[Email Service Warning] SMTP variables are not set. Configure SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS to send real emails.');

      return NextResponse.json({
        success: true,
        simulated: true,
        message: 'Message simulated successfully (SMTP not configured).',
      });
    }
  } catch (error: unknown) {
    console.error('[Email Service Error]', error);
    return NextResponse.json(
      { error: 'Internal server error while sending message.' },
      { status: 500 }
    );
  }
}
