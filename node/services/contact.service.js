const contactSchema = require("../schemas/contact.schema");
const nodemailer = require("nodemailer");
let service = {}
service.createContact = createContact;
service.getContacts = getContacts;

async function createContact(body) {
    const { fullName, email, phone, subject, message } = body;
    const emailTemplate = `
    <html>
      <head></head>
      <body>
        <div style="max-width: 600px; margin: auto; background: #e99e7a; padding: 20px; text-align: center; color: #fff; font-family: 'Roboto', sans-serif;">
          <h1 style="color: #071e43; font-weight: 900; font-family: Roboto;">Drrived</h1>
          <h2 style="color: #071e43; font-weight: 900;">Contact Form Submission</h2>
          <div style="margin-bottom: 20px;">
            <strong>Full Name:</strong> ${fullName}
          </div>
          <div style="margin-bottom: 20px;">
            <strong>Phone:</strong> ${phone}
          </div>
          <div style="margin-bottom: 20px;">
            <strong>Email:</strong> ${email}
          </div>
          <div style="margin-bottom: 20px;">
            <strong>Subject:</strong> ${subject}
          </div>
          <div style="margin-bottom: 20px;">
            <strong>Message:</strong> ${message}
          </div>
        </div>
      </body>
    </html>
        `;
    try {
        const transporter = nodemailer.createTransport({
            host: process.env.GOOGLE_HOST,
            port: 465,
            secure: true,
            auth: {
                user: process.env.GOOGLE_MAIL,
                pass: process.env.GOOGLE_PASS
            }
        });
        const mailOptions = {
            from: email,
            to: process.env.GOOGLE_MAIL,
            subject: `Drrived | Contact | ${subject}`,
            html: emailTemplate
        };
        const status = await transporter.sendMail(mailOptions);
        if (status) {
            const newContact = new contactSchema({
                fullName: fullName,
                email: email,
                phone: phone,
                subject: subject,
                message: message
            });
            const contactData = await newContact.save();
            return status
        }
    } catch (error) {
        return Promise.reject({ error: 'Something went wrong.' });
    }
}

async function getContacts() {
    try {
        const data = await contactSchema.find();
        return data;
    }
    catch (error) {
        return Promise.reject({ error: 'Unable to get Contacts' })
    }
}

module.exports = service;