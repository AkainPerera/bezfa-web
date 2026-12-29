import { NextResponse } from "next/response";
import Stripe from "stripe";
import prisma from "../../../../lib/prisma";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2023-10-16",
});

export async function POST(req) {
  const payload = await req.text();
  const signature = req.headers.get("Stripe-Signature");

  let event;

  try {
    event = stripe.webhooks.constructEvent(
      payload,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (err) {
    console.error("Webhook signature verification failed:", err.message);
    return NextResponse.json({ message: "Webhook error" }, { status: 400 });
  }

  // Handle successful checkout
  if (event.type === "checkout.session.completed") {
    const session = event.data.object;
    const orderId = session.metadata.orderId;

    if (orderId) {
      // Extract shipping details and phone
      const shippingDetails = session.shipping_details;
      const addressString = shippingDetails?.address 
        ? `${shippingDetails.address.line1}, ${shippingDetails.address.city}, ${shippingDetails.address.country}`
        : null;
      
      const phone = session.customer_details?.phone || null;

      // Update Order Status to PAID and save details
      await prisma.order.update({
        where: { id: orderId },
        data: {
          status: "PAID",
          stripeId: session.id,
          shippingAddr: addressString,
          phone: phone,
        },
      });
    }
  }

  return NextResponse.json({ received: true }, { status: 200 });
}
