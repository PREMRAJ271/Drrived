const querySchema = require("../schemas/query.schema");
const nodemailer = require("nodemailer");
let service = {}
service.createQuery = createQuery;
service.getData = getData;

async function createQuery(body) {
    const { fullName, email, phone, companyName, message } = body;
    const emailTemplate = `
    <html>
      <head></head>
      <body>
        <div style="max-width: 600px; margin: auto; background: #e99e7a; padding: 20px; text-align: center; color: #fff; font-family: 'Roboto', sans-serif;">
          <h1 style="color: #071e43; font-weight: 900; font-family: Roboto;">Drrived</h1>
          <h2 style="color: #071e43; font-weight: 900;">Query Form Submission</h2>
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
            <strong>CompanyName:</strong> ${companyName}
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
                user: process.env.SUPPORT_MAIL,
                pass: process.env.SUPPORT_PASS
            }
        });
        const mailOptions = {
            from: email,
            to: process.env.SUPPORT_MAIL,
            subject: `Reseller / Distributor Query | ${companyName}`,
            html: emailTemplate
        };
        const status = await transporter.sendMail(mailOptions);
        if (status) {
            const newContact = new querySchema({
                fullName: fullName,
                email: email,
                phone: phone,
                companyName: companyName,
                message: message
            });
            const contactData = await newContact.save();
            return status
        }
    } catch (error) {
        return Promise.reject({ error: 'Something went wrong.' });
    }
}

async function getData() {
    try {
        const data = await querySchema.find();
        return data;
    }
    catch (error) {
        return Promise.reject({ error: 'Unable to get Contacts' })
    }
}

module.exports = service;