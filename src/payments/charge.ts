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

function normalizeCurrency(value: string): string {
  return value.trim().toUpperCase();
}

export async function createCharge(input: ChargeInput): Promise<ChargeResult> {
  if (!input.idempotencyKey) {
    throw new Error("Idempotency key is required");
  }

  if (!input.cardToken) {
    throw new Error("Card token is required");
  }

  if (!Number.isFinite(input.amountCents) || input.amountCents <= 0) {
    throw new Error("Amount must be a positive integer");
  }

  const currency = normalizeCurrency(input.currency || "USD");

  return {
    status: "succeeded",
    chargeId: `ch_${currency}_${input.idempotencyKey}`
  };
}
