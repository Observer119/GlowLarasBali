// Email service for GlowLaras booking confirmations and notifications
// Using EmailJS for client-side email sending

import emailjs from '@emailjs/browser';

// EmailJS configuration
const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_glowlaras';
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_booking';
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'your_public_key';

// Initialize EmailJS
emailjs.init(EMAILJS_PUBLIC_KEY);

export interface BookingConfirmationData {
  customerName: string;
  customerEmail: string;
  bookingId: string;
  packageName: string;
  selectedDate: string;
  participants: number;
  totalPrice: number;
  packageDetails: string[];
  location: string;
  duration: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
  phone?: string;
  packageInterest?: string;
}

export const sendBookingConfirmation = async (data: BookingConfirmationData): Promise<boolean> => {
  try {
    const templateParams = {
      to_name: data.customerName,
      to_email: data.customerEmail,
      booking_id: data.bookingId,
      package_name: data.packageName,
      selected_date: new Date(data.selectedDate).toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      }),
      participants: data.participants,
      total_price: data.totalPrice,
      package_details: data.packageDetails.join('\n• '),
      location: data.location,
      duration: data.duration,
      company_name: 'GlowLaras',
      company_email: 'admin@glowlaras.com',
      company_phone: '+62 813 5377 7698',
      company_address: 'Jl Pulau Supiori no 9, Pemecutan Klod, Denpasar, Bali, Indonesia'
    };

    const response = await emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      templateParams
    );

    console.log('Booking confirmation email sent:', response.status, response.text);
    return response.status === 200;
  } catch (error) {
    console.error('Failed to send booking confirmation:', error);
    return false;
  }
};

export const sendContactForm = async (data: ContactFormData): Promise<boolean> => {
  try {
    const templateParams = {
      from_name: data.name,
      from_email: data.email,
      phone: data.phone || 'Not provided',
      message: data.message,
      package_interest: data.packageInterest || 'General inquiry',
      to_email: 'admin@glowlaras.com',
      reply_to: data.email
    };

    const response = await emailjs.send(
      EMAILJS_SERVICE_ID,
      'template_contact', // Different template for contact forms
      templateParams
    );

    console.log('Contact form email sent:', response.status, response.text);
    return response.status === 200;
  } catch (error) {
    console.error('Failed to send contact form:', error);
    return false;
  }
};

export const sendWelcomeEmail = async (customerName: string, customerEmail: string): Promise<boolean> => {
  try {
    const templateParams = {
      to_name: customerName,
      to_email: customerEmail,
      company_name: 'GlowLaras',
      welcome_message: 'Welcome to the GlowLaras community! We\'re excited to help you discover your inner glow through transformative Bali experiences.',
      next_steps: [
        'Browse our curated experiences',
        'Join our WhatsApp community for travel tips',
        'Follow us on social media for inspiration',
        'Contact us with any questions'
      ].join('\n• ')
    };

    const response = await emailjs.send(
      EMAILJS_SERVICE_ID,
      'template_welcome',
      templateParams
    );

    return response.status === 200;
  } catch (error) {
    console.error('Failed to send welcome email:', error);
    return false;
  }
};

// Email template for booking confirmation
export const generateBookingEmailTemplate = (data: BookingConfirmationData): string => {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Booking Confirmation - GlowLaras</title>
  <style>
    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background: linear-gradient(135deg, #0EA5E9, #14B8A6); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
    .content { background: white; padding: 30px; border: 1px solid #e5e7eb; }
    .booking-details { background: #f8faf3; padding: 20px; border-radius: 8px; margin: 20px 0; }
    .footer { background: #374151; color: white; padding: 20px; text-align: center; border-radius: 0 0 10px 10px; }
    .button { display: inline-block; background: linear-gradient(135deg, #0EA5E9, #14B8A6); color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin: 10px 0; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>🌸 Booking Confirmed!</h1>
      <p>Your transformative journey awaits</p>
    </div>
    
    <div class="content">
      <h2>Dear ${data.customerName},</h2>
      
      <p>Thank you for choosing GlowLaras! Your booking has been confirmed and we're excited to guide you on this soulful journey.</p>
      
      <div class="booking-details">
        <h3>📋 Booking Details</h3>
        <p><strong>Booking ID:</strong> ${data.bookingId}</p>
        <p><strong>Experience:</strong> ${data.packageName}</p>
        <p><strong>Date:</strong> ${new Date(data.selectedDate).toLocaleDateString()}</p>
        <p><strong>Participants:</strong> ${data.participants}</p>
        <p><strong>Location:</strong> ${data.location}</p>
        <p><strong>Duration:</strong> ${data.duration}</p>
        <p><strong>Total Paid:</strong> $${data.totalPrice}</p>
      </div>
      
      <h3>✨ What's Included</h3>
      <ul>
        ${data.packageDetails.map(detail => `<li>${detail}</li>`).join('')}
      </ul>
      
      <h3>📞 What's Next?</h3>
      <ol>
        <li><strong>Confirmation Email:</strong> You're reading it! 📧</li>
        <li><strong>Pre-Trip Contact:</strong> We'll contact you 24-48 hours before your experience</li>
        <li><strong>Prepare to Glow:</strong> Get ready for an unforgettable transformation! ✨</li>
      </ol>
      
      <p>If you have any questions or need to make changes, please contact us:</p>
      <p>📧 admin@glowlaras.com<br>📞 +62 813 5377 7698</p>
      
      <a href="https://wa.me/6281353777698" class="button">Chat with Us on WhatsApp</a>
    </div>
    
    <div class="footer">
      <p>🌸 GlowLaras - Soulful Bali Journeys</p>
      <p>Jl Pulau Supiori no 9, Pemecutan Klod, Denpasar, Bali, Indonesia</p>
    </div>
  </div>
</body>
</html>
  `;
};

// Utility function to validate email addresses
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Rate limiting for email sending
const emailSendTimes = new Map<string, number>();

export const canSendEmail = (email: string, cooldownMs: number = 60000): boolean => {
  const lastSent = emailSendTimes.get(email);
  const now = Date.now();
  
  if (!lastSent || (now - lastSent) > cooldownMs) {
    emailSendTimes.set(email, now);
    return true;
  }
  
  return false;
};