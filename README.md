# GlowLaras - Soulful Bali Travel Experiences

A modern travel booking platform for curated Bali experiences designed for self-love and mindful exploration.

## 🌟 Features

- **Curated Experiences**: Hand-picked 3-day retreats and full-day adventures
- **Secure Booking**: Stripe-powered payment processing
- **Responsive Design**: Beautiful UI with Tailwind CSS
- **User Management**: Supabase authentication and database
- **Email Notifications**: Automated booking confirmations
- **GDPR Compliant**: Privacy policy and cookie consent

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Supabase account
- Stripe account

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/glowlaras.git
   cd glowlaras
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   ```bash
   cp .env.template .env
   ```
   Fill in your environment variables in `.env`

4. **Start development server**
   ```bash
   npm run dev
   ```

## 📁 Project Structure

```
/glowlaras
├── pages/                    # Route-based pages
│   ├── index.tsx            # Homepage
│   ├── packages.tsx         # Package listings
│   ├── booking.tsx          # Shopping cart
│   ├── thank-you.tsx        # Confirmation
│   ├── privacy.tsx          # Privacy policy
│   └── terms.tsx            # Terms & conditions
├── src/components/          # Reusable UI components
├── context/                 # React contexts
├── lib/                     # Utilities and configs
├── api/                     # Serverless functions
└── styles/                  # Global styles
```

## 🔧 Configuration

### Supabase Setup

1. Create a new Supabase project
2. Run the SQL migrations in `/supabase/migrations`
3. Update environment variables

### Stripe Setup

1. Create Stripe account
2. Get API keys from dashboard
3. Configure webhook endpoints
4. Update environment variables

### Deployment

Deploy to Netlify, Vercel, or your preferred platform:

```bash
npm run build
```

## 🎨 Design System

- **Colors**: Glow blue, teal, coral, sand tones
- **Typography**: Clean, readable fonts
- **Components**: Modular, reusable design
- **Icons**: Lucide React icon library

## 📱 Pages Overview

- **Homepage**: Hero, features, testimonials
- **Packages**: Filterable experience listings
- **Booking**: Cart and checkout flow
- **Legal**: Privacy policy and terms
- **Admin**: Booking management (future)

## 🔒 Security & Privacy

- GDPR compliant privacy policy
- Secure payment processing with Stripe
- Data encryption and protection
- Cookie consent management

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📞 Support

For questions or support:
- Email: admin@glowlaras.com
- WhatsApp: +62 813 5377 7698

## 📄 License

This project is licensed under the MIT License.

---

Built with ❤️ for mindful travelers seeking transformative Bali experiences.