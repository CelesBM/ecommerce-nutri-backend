import { isBefore } from "date-fns";
import { firestore } from "lib/firestore";
import { generate } from "lib/jwt";

const collection = firestore.collection("auth");

export class Auth {
  ref: FirebaseFirestore.DocumentReference;
  data: FirebaseFirestore.DocumentData;
  constructor(id) {
    this.ref = collection.doc(id);
  }
  async pull() {
    const snap = await this.ref.get();
    this.data = snap.data();
  }
  async push() {
    this.ref.update(this.data);
  }
  static async findByEmail(email: string) {
    const cleanEmail = email.trim().toLowerCase();
    const result = await collection.where("email", "==", cleanEmail).get();
    if (result.docs.length) {
      const first = result.docs[0];
      const newAuth = new Auth(first.id);
      newAuth.data = first.data();
      return newAuth;
    } else {
      return null;
    }
  }
  static async findByEmailAndCode(email: string, code: number) {
    const auth = await Auth.findByEmail(email);
    let before;
    let token;
    if (auth) {
      const now = new Date();
      const after = auth.data.expires.toDate();
      const beforeVal = isBefore(now, after);
      before = beforeVal;
    }
    if (auth && auth.data.code == code && before) {
      const authData = auth.data;
      const userId = authData.userId;
      var tokenVal = generate({ userId });
      token = tokenVal;
    }
    return token;
  }
  static async createNewAuth(data) {
    const newUserSnap = await collection.add(data);
    const newUser = new Auth(newUserSnap.id);
    newUser.data = data;
    return newUser;
  }
}
