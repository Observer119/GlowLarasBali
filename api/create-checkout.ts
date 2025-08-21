// Stripe checkout session creation for GlowLaras bookings
// This would be deployed as a serverless function (Vercel, Netlify, etc.)

import { NextApiRequest, NextApiResponse } from 'next';

// Mock Stripe integration - replace with actual Stripe in production
interface CheckoutItem {
  packageId: string;
  packageName: string;
  price: number;
  participants: number;
  selectedDate: string;
  duration: string;
}

interface CheckoutRequest {
  items: CheckoutItem[];
  customerEmail?: string;
  customerName?: string;
  successUrl: string;
  cancelUrl: string;
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { items, customerEmail, customerName, successUrl, cancelUrl }: CheckoutRequest = req.body;

    // Validate request
    if (!items || items.length === 0) {
      return res.status(400).json({ error: 'No items provided' });
    }

    // Calculate totals
    const subtotal = items.reduce((sum, item) => sum + (item.price * item.participants), 0);
    const processingFee = Math.round(subtotal * 0.029 + 30); // Stripe fee simulation
    const total = subtotal + processingFee;

    // In production, create actual Stripe checkout session
    const mockCheckoutSession = {
      id: `cs_${Date.now()}`,
      url: `${process.env.STRIPE_CHECKOUT_URL || 'https://checkout.stripe.com'}/pay/cs_${Date.now()}`,
      payment_status: 'unpaid',
      amount_total: total * 100, // Stripe uses cents
      currency: 'usd',
      customer_email: customerEmail,
      metadata: {
        booking_items: JSON.stringify(items),
        customer_name: customerName,
        booking_date: new Date().toISOString()
      }
    };

    // Store booking in database (Supabase)
    const bookingData = {
      checkout_session_id: mockCheckoutSession.id,
      customer_email: customerEmail,
      customer_name: customerName,
      items: items,
      subtotal: subtotal,
      processing_fee: processingFee,
      total: total,
      status: 'pending',
      created_at: new Date().toISOString()
    };

    // In production, save to Supabase:
    // const { data, error } = await supabase
    //   .from('bookings')
    //   .insert([bookingData]);

    console.log('Booking created:', bookingData);

    // Return checkout session
    res.status(200).json({
      sessionId: mockCheckoutSession.id,
      checkoutUrl: mockCheckoutSession.url,
      total: total
    });

  } catch (error) {
    console.error('Checkout creation error:', error);
    res.status(500).json({ 
      error: 'Failed to create checkout session',
      details: error instanceof Error ? error.message : 'Unknown error'
    });
  }
}

// Webhook handler for Stripe events
export async function handleStripeWebhook(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    // In production, verify Stripe webhook signature
    const event = req.body;

    switch (event.type) {
      case 'checkout.session.completed':
        const session = event.data.object;
        
        // Update booking status in database
        console.log('Payment completed for session:', session.id);
        
        // Send confirmation email
        await sendBookingConfirmation(session);
        
        break;
      
      case 'checkout.session.expired':
        console.log('Checkout session expired:', event.data.object.id);
        // Handle expired session
        break;
        
      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    res.status(200).json({ received: true });
  } catch (error) {
    console.error('Webhook error:', error);
    res.status(500).json({ error: 'Webhook handler failed' });
  }
}

async function sendBookingConfirmation(session: any) {
  // Implementation would send email via EmailJS or Resend
  console.log('Sending booking confirmation for session:', session.id);
  
  const bookingDetails = {
    sessionId: session.id,
    customerEmail: session.customer_email,
    amount: session.amount_total / 100,
    items: JSON.parse(session.metadata.booking_items || '[]')
  };
  
  // Send email confirmation
  // await emailService.sendBookingConfirmation(bookingDetails);
}