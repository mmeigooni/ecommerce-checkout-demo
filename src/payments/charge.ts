export interface ChargeInput {
  amountCents: number;
  currency: string;
  cardToken: string;
  idempotencyKey: string;
}

export interface ChargeResult {
  status: "succeeded";
  chargeId: string;
}

export async function createCharge(input: ChargeInput): Promise<ChargeResult> {
  if (!input.idempotencyKey) {
    throw new Error("Idempotency key is required");
  }

  return {
    status: "succeeded",
    chargeId: `ch_${input.idempotencyKey}`
  };
}
