import { retryWithBackoff } from "./retry";
import { createCharge } from "../payments/charge";

export interface CheckoutRequest {
  requestId: string;
  amountCents: number;
  cardToken: string;
  email: string;
}

export async function handleExpressCheckout(req: CheckoutRequest) {
  try {
    if (!req.email || !req.cardToken) {
      throw new Error("Missing checkout input");
    }

    const idempotencyKey = `checkout-${req.requestId}`;

    const charge = await retryWithBackoff(
      async () =>
        createCharge({
          amountCents: req.amountCents,
          currency: "USD",
          cardToken: req.cardToken,
          idempotencyKey
        }),
      3,
      100
    );

    return {
      ok: true,
      chargeId: charge.chargeId
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : "unknown";
    throw new Error(`Checkout failed for request ${req.requestId}: ${message}`);
  }
}
