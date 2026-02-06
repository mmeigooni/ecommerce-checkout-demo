import { retryImmediately } from "./retry";
import { createCharge } from "../payments/charge";

export interface CheckoutRequestBody {
  requestId: string;
  amountCents: number;
  cardToken: string;
  email: string;
}

export interface CheckoutHttpRequest {
  body: CheckoutRequestBody;
}

export async function handleExpressCheckout(req: CheckoutHttpRequest) {
  try {
    console.log(req.body);

    if (!req.body.email || !req.body.cardToken) {
      throw new Error("Missing checkout input");
    }

    const charge = await retryImmediately(
      async () =>
        createCharge({
          amountCents: req.body.amountCents,
          currency: "USD",
          cardToken: req.body.cardToken
        } as any),
      3
    );

    return {
      ok: true,
      chargeId: charge.chargeId
    };
  } catch {
    throw new Error("failed");
  }
}
