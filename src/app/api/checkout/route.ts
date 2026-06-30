import { NextResponse } from "next/server";
import { products, getEffectivePrice } from "@/lib/data/products";
import { calculateTaxes } from "@/lib/utils";
import { getStripe, isStripeConfigured } from "@/lib/stripe";

const SHIPPING_THRESHOLD = 75;
const SHIPPING_COST = 9.99;

interface CheckoutItem {
  productId: string;
  quantity: number;
}

interface CheckoutBody {
  items: CheckoutItem[];
  deliveryMethod: "DELIVERY" | "PICKUP";
}

function generateOrderId(): string {
  const date = new Date();
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  const rand = Math.floor(Math.random() * 9000) + 1000;
  return `MA-${y}${m}${d}-${rand}`;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as CheckoutBody;
    const { items, deliveryMethod } = body;

    if (!items?.length) {
      return NextResponse.json({ error: "Panier vide" }, { status: 400 });
    }

    const lineItems: { product: (typeof products)[0]; quantity: number }[] = [];

    for (const item of items) {
      const product = products.find((p) => p.id === item.productId);
      if (!product) {
        return NextResponse.json({ error: `Produit introuvable: ${item.productId}` }, { status: 400 });
      }
      if (!product.inStock) {
        return NextResponse.json({ error: `${product.name} est en rupture de stock` }, { status: 400 });
      }
      lineItems.push({ product, quantity: item.quantity });
    }

    const subtotal = lineItems.reduce(
      (sum, { product, quantity }) => sum + getEffectivePrice(product) * quantity,
      0
    );
    const shipping =
      deliveryMethod === "PICKUP"
        ? 0
        : subtotal >= SHIPPING_THRESHOLD
          ? 0
          : SHIPPING_COST;
    const tax = calculateTaxes(subtotal);
    const total = subtotal + tax + shipping;

    if (isStripeConfigured()) {
      const stripe = getStripe();
      if (!stripe) {
        return NextResponse.json({ error: "Stripe non configuré" }, { status: 500 });
      }

      const session = await stripe.checkout.sessions.create({
        mode: "payment",
        payment_method_types: ["card"],
        line_items: lineItems.map(({ product, quantity }) => ({
          price_data: {
            currency: "cad",
            product_data: {
              name: product.name,
              description: product.description.slice(0, 200),
              images: product.images.slice(0, 1),
            },
            unit_amount: Math.round(getEffectivePrice(product) * 100),
          },
          quantity,
        })),
        shipping_options:
          deliveryMethod === "DELIVERY" && shipping > 0
            ? [
                {
                  shipping_rate_data: {
                    type: "fixed_amount",
                    fixed_amount: { amount: Math.round(shipping * 100), currency: "cad" },
                    display_name: "Livraison Montréal",
                  },
                },
              ]
            : undefined,
        metadata: {
          deliveryMethod,
          orderNumber: generateOrderId(),
        },
        success_url: `${process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"}/compte?tab=orders&order={CHECKOUT_SESSION_ID}`,
        cancel_url: `${process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"}/checkout`,
      });

      return NextResponse.json({ url: session.url });
    }

    const orderId = generateOrderId();
    return NextResponse.json({
      demo: true,
      orderId,
      subtotal,
      tax,
      shipping,
      total,
      message: "Mode démo — configurez STRIPE_SECRET_KEY pour les paiements réels.",
    });
  } catch (error) {
    console.error("Checkout error:", error);
    return NextResponse.json({ error: "Erreur lors du paiement" }, { status: 500 });
  }
}
