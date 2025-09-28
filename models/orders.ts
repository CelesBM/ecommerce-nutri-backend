import { firestore } from "lib/firestore";

const collection = firestore.collection("orders");

class Order {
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
  static async createNewOrder(order) {
    const newOrderRef = await collection.add(order);
    const docData = await newOrderRef.get();
    const orderData = docData.data();
    const orderId = docData.id;
    return { orderData, orderId };
  }
  /* static async updateOrder(external_reference, status) {
    const result = await collection
      .where("preference.external_reference", "==", external_reference)
      .get();

    if (result.docs.length) {
      const resDoc = result.docs[0];
      const docData = resDoc.data();
      const docRef = resDoc.ref;

      const updatedData = {
        preference: docData.preference,
        productID: docData.productID,
        status: status ? status : docData.status,
        userId: docData.userId,
      };

      await docRef.update(updatedData);
      const updatedDoc = await docRef.get();
      return updatedDoc.data();
    } else {
      return null;
    }
  }
  */ static async getAllIds(userId) {
    const result = await collection.where("userId", "==", userId).get();
    if (result.docs.length) {
      const docData = result.docs;
      const orders = docData.map((doc) => {
        const data = doc.data();
        return data;
      });
      return orders;
    }
  }
  static async getOneOrder(orderId) {
    //(external_reference)
    /*const result = await collection
      .where("preference.external_reference", "==", external_reference)
      .get();*/
    const orderRef = collection.doc(orderId);
    const snap = await orderRef.get();

    if (!snap.exists) {
      return null;
    }
    return { id: snap.id, ...snap.data() };
  }
  /* static async deleteOrder(external_reference) {
    const result = await collection
      .where("preference.external_reference", "==", external_reference)
      .get();

    if (result.docs.length) {
      const firstDoc = result.docs[0];
      const docRef = firstDoc.ref;

      const deletedDoc = await docRef.delete();
      return { message: "order successfully deleted", deletedDoc };
    } else {
      return null;
    }
  }*/
}

export { Order };
