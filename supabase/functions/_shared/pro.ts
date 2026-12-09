export const PRO_PRODUCT_ID = "prod_UBaQHnzH7vAT4E";
export const PRO_PRICE_ID = "price_1TDDFFPgaULhWNXcgvt76uMq";
export const PRO_AMOUNT_CENTS = 500;
export const AI_TRIAL_LIMIT = 3;

type Subscription = {
  status: string;
  items: { data: { current_period_end?: number; price: { id: string; product: string | { id: string } } }[] };
};

export function findProSubscription<T extends Subscription>(subscriptions: T[]): T | undefined {
  return subscriptions.find((subscription) => subscription.status === "active" &&
    subscription.items.data.some((item) => item.price.id === PRO_PRICE_ID &&
      (typeof item.price.product === "string" ? item.price.product : item.price.product.id) === PRO_PRODUCT_ID));
}