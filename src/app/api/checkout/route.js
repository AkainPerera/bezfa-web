import { NextResponse } from "next/response";
import Stripe from "stripe";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/route";
import prisma from "../../../../lib/prisma";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2023-10-16",
});

export async function POST(req) {
  try {
    const session = await getServerSession(authOptions);
    const { items } = await req.json();

    if (!items || items.length === 0) {
      return NextResponse.json({ message: "Cart is empty" }, { status: 400 });
    }

    // Retrieve full product details from DB to calculate price securely
    const productIds = items.map((item) => item.id);
    const dbProducts = await prisma.product.findMany({
      where: { id: { in: productIds } },
    });

    if (dbProducts.length === 0) {
      return NextResponse.json({ message: "Products not found" }, { status: 400 });
    }

    // Calculate total and prepare line items for Stripe
    let totalAmount = 0;
    const line_items = [];
    const orderItemsData = [];

    for (const item of items) {
      const product = dbProducts.find((p) => p.id === item.id);
      if (product) {
        totalAmount += product.price * item.quantity;
        line_items.push({
          price_data: {
            currency: "usd", // Assume USD, change if needed
            product_data: {
              name: product.name,
              images: [product.imageUrl],
            },
            unit_amount: Math.round(product.price * 100), // Stripe uses cents
          },
          quantity: item.quantity,
        });

        orderItemsData.push({
          productId: product.id,
          quantity: item.quantity,
          price: product.price,
        });
      }
    }

    // Create the Order in our database as PENDING
    const order = await prisma.order.create({
      data: {
        userId: session?.user?.id || null, // Allow guest checkout if no session
        total: totalAmount,
        status: "PENDING",
        items: {
          create: orderItemsData,
        },
      },
    });

    // Create Stripe Checkout Session
    const stripeSession = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items,
      mode: "payment",
      billing_address_collection: "required",
      shipping_address_collection: {
        allowed_countries: ["US", "CA", "GB", "AU"], // Modify as needed
      },
      phone_number_collection: {
        enabled: true,
      },
      success_url: `${process.env.NEXTAUTH_URL}/orders?success=true&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXTAUTH_URL}/cart?canceled=true`,
      metadata: {
        orderId: order.id,
      },
    });

    return NextResponse.json({ url: stripeSession.url });
  } catch (error) {
    console.error("Stripe Checkout Error:", error);
    return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
  }
}
