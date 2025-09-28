import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER as string,
    pass: process.env.GMAIL_PASS as string,
  },
});

export async function sendEmail(to: string, code: number) {
  const mailOptions = {
    from: `"Lic. Celeste B. Montero" <${process.env.GMAIL_USER}>`,
    to,
    subject: "Acceso a Nutrición CBM",
    html: `
      <p>El código de acceso para ingresar a tu cuenta es:</p>
      <h2>${code}</h2>
      <p>Tienes 30 minutos para acceder con él.</p>
    `,
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log("Email enviado:", info.messageId);
  } catch (error) {
    console.error("Error enviando el mail:", error);
  }
}
