import { Order } from "models/orders";
import { Product } from "models/products";
import { createSingleProductPreference } from "lib/mercadopago";

async function createNewOrder(productId: string, userId: string) {
  // Info del producto:
  const product = await Product.getOneProduct(productId);
  if (!product) throw new Error("Product not found");

  // Preferencia MP:
  const options = {
    productName: String(product.name),
    productDescription: String(product.description || ""),
    productId: String(productId),
    productPrice: Number(product.price),
    transactionId: crypto.randomUUID(),
  };

  const preference = await createSingleProductPreference(options);

  // Orden en firestore:
  const newOrder = {
    preference,
    productId,
    userId,
    status: "Pending",
  };

  const { orderData, orderId } = await Order.createNewOrder(newOrder);

  return {
    orderId,
    init_point: preference.init_point, //URL pago
    sandbox_init_point: preference.sandbox_init_point, //URL test
  };
}

async function updateOrder(external_reference, status) {
  const updatedOrder = await Order.updateOrder(external_reference, status);
  return updatedOrder;
}

async function getAllOrders(userId) {
  const response = await Order.getAllIds(userId);
  return response;
}

async function getOneOrder(orderId) {
  const response = await Order.getOneOrder(orderId);
  return response;
}

async function deleteOrder(external_reference) {
  const deletedOrder = await Order.deleteOrder(external_reference);
  return deletedOrder;
}

export { createNewOrder, updateOrder, getAllOrders, getOneOrder, deleteOrder };
