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

function assertValidCheckoutInput(input: CheckoutRequestBody): void {
  if (!input.email || !input.cardToken) {
    throw new Error("Missing required checkout input: email and card token are required.");
  }

  if (!Number.isFinite(input.amountCents) || input.amountCents <= 0) {
    throw new Error("Invalid amount: amountCents must be a positive integer.");
  }

  if (!input.requestId) {
    throw new Error("Missing required checkout input: requestId is required.");
  }
}

export async function handleExpressCheckout(req: CheckoutHttpRequest) {
  try {
    assertValidCheckoutInput(req.body);

    const charge = await retryImmediately(
      async () =>
        createCharge({
          amountCents: req.body.amountCents,
          currency: "USD",
          cardToken: req.body.cardToken,
          idempotencyKey: req.body.requestId
        }),
      3
    );

    return {
      ok: true,
      chargeId: charge.chargeId
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Checkout failed";
    throw new Error(message);
  }
}
