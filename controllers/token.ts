import { Auth } from "models/auth";
import { generate } from "lib/jwt";

export async function createToken(email: string, code: number) {
  const auth = await Auth.findByEmailAndCode(email, code);

  if (!auth) {
    throw new Error("Email or code incorrect");
  }

  const userData = await Auth.findByEmail(email);
  if (!userData || !userData.data.userId) {
    throw new Error("User data or userId is null or undefined");
  }

  const token = generate({ userId: userData.data.userId }); //genera el token si esta todo ok
  userData.data.code = null; //invalida el code una vez utilizado
  await userData.push();

  return token;
}
