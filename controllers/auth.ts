import { User } from "models/user";
import { Auth } from "models/auth";
import { addMinutes } from "date-fns/addMinutes";
import { sendEmail } from "./nodemailer";
import gen from "random-seed";

var seed = "code";
var random = gen.create(seed);

export async function findOrCreateAuth(body) {
  const { email } = body;
  const cleanEmail = email.trim().toLowerCase();
  const auth = await Auth.findByEmail(cleanEmail);
  const code = random.intBetween(10000, 99999);
  const now = new Date();
  const halfAnHourFromNow = addMinutes(now, 30);

  if (auth) {
    //Si el usuario existe genero un nuevo código
    console.log("userId desde auth controllers", auth.data.userId);
    auth.data.code = code;
    auth.data.expires = halfAnHourFromNow;

    //Si no hay userId en auth, lo agrego
    if (!auth.data.userId) {
      const user = await User.findByEmail(cleanEmail);
      if (user) {
        auth.data.userId = user.userId;
      }
    }

    await auth.push();

    try {
      await sendEmail(email, code); //uso lógica de nodemailer.ts
      console.log("Email enviado a " + email + " con código " + code);
    } catch (error) {
      console.error("Error enviando mail:", error);
    }

    return {
      email: auth.data.email,
      code: auth.data.code,
      expires: auth.data.expires,
      userId: auth.data.userId,
    };
  } else {
    //Si el usuario no existe lo creo (User y Auth)
    const newUser = await User.createNewUser({
      email: cleanEmail,
      userData: {},
      cellphone: null,
      address: null,
    });

    const newAuth = await Auth.createNewAuth({
      email: cleanEmail,
      code,
      expires: halfAnHourFromNow,
      userId: newUser.userId,
    });

    try {
      await sendEmail(email, code); //uso lógica de nodemailer.ts
      console.log("Email enviado a " + email + " con código " + code);
    } catch (error) {
      console.error("Error enviando mail:", error);
    }

    return {
      email: newAuth.data.email,
      code: newAuth.data.code,
      expires: newAuth.data.expires,
      userId: newUser.userId,
    };
  }
}

export async function findByEmailAndCode(email: string, code: number) {
  const token = await Auth.findByEmailAndCode(email, code);
  return token;
}

export async function sendCode(email: string) {
  const auth = await Auth.findByEmail(email);

  if (auth) {
    const code = random.intBetween(10000, 99999);
    const now = new Date();
    const halfAnHourFromNow = addMinutes(now, 30);
    auth.data.code = code;
    auth.data.expired = halfAnHourFromNow;
    await auth.push();

    try {
      await sendEmail(email, code);
    } catch (error) {
      console.error(error);
    }

    return auth.data;
  } else {
    null;
  }
}
