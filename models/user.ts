import { firestore } from "lib/firestore";

const collection = firestore.collection("users");

export class User {
  ref: FirebaseFirestore.DocumentReference;
  data: FirebaseFirestore.DocumentData;
  id: string;
  constructor(id) {
    this.id = id;
    this.ref = collection.doc(id);
  }
  async pull() {
    const snap = await this.ref.get();
    this.data = snap.data();
  }
  async push() {
    this.ref.update(this.data);
  }
  static async createNewUser(data) {
    // Generamos manualmente el id
    const newUserRef = collection.doc();
    await newUserRef.set({
      email: data.email,
      userData: data.userData || {},
      cellphone: data.cellphone || null,
      address: data.address || null, // corregido "adress"
    });

    const dataSnap = await newUserRef.get();
    const userData = dataSnap.data();
    const userEmail = userData.email;
    const userId = newUserRef.id;

    return { userData, userEmail, userId };
  }
  static async findByEmail(email: string) {
    const querySnap = await collection.where("email", "==", email).get();

    if (querySnap.empty) {
      return null;
    }

    const doc = querySnap.docs[0];
    return {
      userId: doc.id,
      ...doc.data(),
    };
  }
}
