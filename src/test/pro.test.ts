import { describe, expect, it } from "vitest";
import { AI_TRIAL_LIMIT, PRO_AMOUNT_CENTS, PRO_PRICE_ID, PRO_PRODUCT_ID, findProSubscription } from "../../supabase/functions/_shared/pro";

const subscription = (status: string, price = PRO_PRICE_ID, product = PRO_PRODUCT_ID) => ({
  status, items: { data: [{ price: { id: price, product } }] },
});

describe("Pro billing rules", () => {
  it("charges five dollars", () => expect(PRO_AMOUNT_CENTS).toBe(500));
  it("allows three free AI verdicts", () => expect(AI_TRIAL_LIMIT).toBe(3));
  it("unlocks AI for the paid Pro subscription", () => {
    const paid = subscription("active");
    expect(findProSubscription([subscription("active", "other"), paid])).toBe(paid);
  });
  it("rejects unpaid or cancelled subscriptions", () => {
    for (const status of ["incomplete", "past_due", "canceled", "unpaid", "trialing"]) {
      expect(findProSubscription([subscription(status)])).toBeUndefined();
    }
  });
  it("rejects another product or price", () => {
    expect(findProSubscription([subscription("active", PRO_PRICE_ID, "other")])).toBeUndefined();
    expect(findProSubscription([subscription("active", "other")])).toBeUndefined();
  });
});