import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import Stripe from "https://esm.sh/stripe@18.5.0";
import { createClient } from "npm:@supabase/supabase-js@2.57.2";
import { PRO_PRICE_ID, PRO_AMOUNT_CENTS, findProSubscription } from "../_shared/pro.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  const supabaseClient = createClient(
    Deno.env.get("SUPABASE_URL") ?? "",
    Deno.env.get("SUPABASE_ANON_KEY") ?? ""
  );

  try {
    const authHeader = req.headers.get("Authorization");
    if (!authHeader) return new Response(JSON.stringify({ error: "Sign in to upgrade." }), { status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" } });
    const token = authHeader.replace("Bearer ", "");
    const { data } = await supabaseClient.auth.getUser(token);
    const user = data.user;
    if (!user?.email) throw new Error("User not authenticated");

    const stripe = new Stripe(Deno.env.get("STRIPE_SECRET_KEY") || "", { apiVersion: "2025-08-27.basil" });
    const price = await stripe.prices.retrieve(PRO_PRICE_ID);
    if (!price.active || price.unit_amount !== PRO_AMOUNT_CENTS || price.currency !== "usd" || price.recurring?.interval !== "month" || price.recurring.interval_count !== 1) {
      throw new Error("The $5/month Pro price is not available. Please contact the app owner.");
    }
    const customers = await stripe.customers.list({ email: user.email, limit: 1 });
    let customerId: string | undefined;
    if (customers.data.length > 0) {
      customerId = customers.data[0].id;
    }

    if (customerId) {
      const subscriptions = await stripe.subscriptions.list({ customer: customerId, status: "active", limit: 100 });
      if (findProSubscription(subscriptions.data)) {
        return new Response(JSON.stringify({ error: "You already have Pro. Refresh your subscription status or manage your subscription." }), { status: 409, headers: { ...corsHeaders, "Content-Type": "application/json" } });
      }
    }

    const origin = req.headers.get("origin") || "https://impulsespendblocker.lovable.app";
    const allowedOrigin = origin === "https://impulsespendblocker.lovable.app" ||
      origin === "http://localhost:8080" || /^https:\/\/[a-z0-9-]+\.lovable\.app$/.test(origin);
    if (!allowedOrigin) throw new Error("Invalid checkout return address.");

    const session = await stripe.checkout.sessions.create({
      customer: customerId,
      customer_email: customerId ? undefined : user.email,
      line_items: [{ price: PRO_PRICE_ID, quantity: 1 }],
      mode: "subscription",
      client_reference_id: user.id,
      subscription_data: { metadata: { user_id: user.id } },
      success_url: `${origin}/pro?checkout=success`,
      cancel_url: `${origin}/pro?checkout=cancel`,
    });

    return new Response(JSON.stringify({ url: session.url }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 200,
    });
  } catch (error) {
    const msg = error instanceof Error ? error.message : String(error);
    return new Response(JSON.stringify({ error: msg }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 500,
    });
  }
});
