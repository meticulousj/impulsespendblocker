import { PRO_PRODUCT_ID, PRO_PRICE_ID } from "../../supabase/functions/_shared/pro";

// Stripe product/price IDs for Impulse Blocker Pro
export const STRIPE_CONFIG = {
  pro: {
    product_id: PRO_PRODUCT_ID,
    price_id: PRO_PRICE_ID,
    name: "Impulse Blocker Pro",
    price: "$5/mo",
  },
} as const;
