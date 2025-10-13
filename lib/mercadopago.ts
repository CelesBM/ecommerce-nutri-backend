import { MercadoPagoConfig, Preference, Payment } from "mercadopago";

const client = new MercadoPagoConfig({
  accessToken: process.env.MP_TOKEN,
  options: { timeout: 5000 },
});

const pref = new Preference(client);
const payment = new Payment(client);

export type CreatePrefOptions = {
  productName: string;
  productDescription: string;
  productId: string;
  productPrice: number;
  transactionId: string;
};

// Creamos una preferencia para un solo producto
export async function createSingleProductPreference(
  options: CreatePrefOptions
) {
  const response = await pref.create({
    body: {
      items: [
        {
          id: options.productId,
          title: options.productName,
          description: options.productDescription,
          quantity: 1,
          currency_id: "ARS",
          unit_price: options.productPrice,
        },
      ],
      payer: {
        name: "Test",
        surname: "User",
        email: "test_user_123456@testuser.com",
        identification: {
          type: "DNI",
          number: "12345678",
        },
      },
      back_urls: {
        success: "https://test.com/success",
        failure: "https://test.com/failure",
        pending: "https://test.com/pending",
      },
      external_reference: options.transactionId,
    },
  });

  return response;
}

// Obtener pago por ID
export async function getPaymentById(id: string) {
  const result = await payment.get({ id });
  return result;
}

// Payload que llega del webhook
export type WebhookPayload = {
  action: string;
  api_version: string;
  data: { id: string };
  date_created: string;
  id: number;
  live_mode: boolean;
  type: string;
  user_id: string;
};
