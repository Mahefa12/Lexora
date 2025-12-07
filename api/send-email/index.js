const nodemailer = require('nodemailer');

module.exports = async function (context, req) {
    const { name, email, projectType, message } = req.body;

    // Create a transporter using Brevo's settings
    const transporter = nodemailer.createTransport({
        host: "smtp-relay.brevo.com",
        port: 587,
        secure: false,
        auth: {
            user: "vanderspeckr@lexora.co.za", // Your Brevo Login Email
            pass: process.env.BREVO_API_KEY,   // We will set this in Azure later
        },
    });

    const mailOptions = {
        from: '"Lexora Store" <vanderspeckr@lexora.co.za>',
        to: 'vanderspeckr@lexora.co.za',
        subject: `New Enquiry: ${projectType}`,
        html: `
            <h3>New Project Enquiry</h3>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Type:</strong> ${projectType}</p>
            <p><strong>Message:</strong><br/>${message}</p>
        `,
    };

    try {
        await transporter.sendMail(mailOptions);
        context.res = { status: 200, body: "Email sent successfully" };
    } catch (error) {
        context.log.error("Error sending email:", error);
        context.res = { status: 500, body: "Error sending email: " + error.message };
    }
};