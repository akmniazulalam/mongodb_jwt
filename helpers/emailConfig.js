const nodemailer = require('nodemailer')

async function nodemailerFn(email) {
    const transporter = nodemailer.createTransport({
  service: "gmail",
  port: 587,
  secure: false, // Use true for port 465, false for port 587
  auth: {
    user: "nokibn570@gmail.com",
    pass: "vnqajnnxwsnaozxh",
  },
});

const info = await transporter.sendMail({
    from: '"Nokib" <nokibn570@gmail.com>',
    to: email,
    subject: "Hello",
    text: "If only the text field is provided, the email will be delivered as plain text without any HTML formatting. This is valid but not ideal for professional or user-facing emails.", // Plain-text version of the message
    html: "<b style='color:grey; font-size: 20px;'>If only the <span style='color: black;font-style: italic;'>text</span> field is provided, the email will be delivered as plain text without any HTML formatting. This is valid but not ideal for professional or user-facing emails.</b>", // HTML version of the message
  });
}

module.exports = nodemailerFn