# The Shiny Spoon - Catering & Tiffin Service Website

A modern, responsive website for The Shiny Spoon catering and tiffin delivery service built with React, Vite, and Tailwind CSS.

## Features

### 🎯 Core Features
- **Professional Homepage** - Eye-catching hero section with company branding
- **Weekly Menu Display** - Interactive daily menu showing lunch and dinner options
- **Service Showcase** - Detailed information about tiffin and catering services
- **Photo Gallery** - Beautiful food photography and service images
- **Contact Information** - Easy-to-reach contact details and inquiry forms

### 👥 Customer Features
- **User Authentication** - Secure login and signup system
- **OTP Verification** - One-time password verification for new accounts
- **Customer Ratings** - 5-star rating system with detailed reviews
- **User Profiles** - Personalized customer accounts
- **Rating Analytics** - Visual breakdown of ratings and reviews

### 📱 Design & UX
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices
- **Modern UI** - Clean, professional interface with smooth animations
- **Interactive Elements** - Hover effects, transitions, and micro-interactions
- **Accessibility** - Optimized for all users

## Tech Stack

- **Frontend Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **State Management**: React Hooks
- **Form Handling**: React Hook Form

## Project Structure

```
shiny-spoon-catering/
├── src/
│   ├── components/
│   │   ├── AuthModal.jsx          # Login/Signup modal
│   │   ├── OTPModal.jsx           # OTP verification modal
│   │   ├── RatingModal.jsx        # Rating submission modal
│   │   ├── RatingDisplay.jsx      # Rating display component
│   │   └── ui/                    # shadcn/ui components
│   ├── assets/                    # Images and media
│   ├── App.jsx                    # Main application component
│   ├── main.jsx                   # Application entry point
│   └── index.css                  # Global styles
├── public/                        # Static files
├── index.html                     # HTML template
├── package.json                   # Dependencies
├── vite.config.js                 # Vite configuration
├── tailwind.config.js             # Tailwind CSS configuration
└── README.md                      # This file
```

## Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/shiny-spoon-catering.git
   cd shiny-spoon-catering
   ```

2. **Install dependencies**
   ```bash
   npm install --legacy-peer-deps
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

## Weekly Menu

The website displays a rotating weekly menu with lunch and dinner options:

| Day | Lunch | Dinner |
|-----|-------|--------|
| Sunday | Biryani + Raita + Papad | Roti (4 pcs) + Mix Veg |
| Monday | Rice + Daal + Mix Veg | Roti (4 pcs) + Egg Curry |
| Tuesday | Rice + Daal + Chicken | Puri (5 pcs) + Kheer |
| Wednesday | Rice + Daal + Sabji | Roti (4 pcs) + Sabji |
| Thursday | Rice + Daal + Sabji | Roti (4 pcs) + Chicken Changhezi |
| Friday | Pulav + Chicken + Salad + Papad | Roti (4 pcs) + Sabji |
| Saturday | Khichdi + Aloo Bharta | Puri (5 pcs) + Chola |

## Pricing & Delivery

- **Price**: ₹3000/- per month
- **Lunch Delivery**: 01:00 PM to 02:00 PM
- **Dinner Delivery**: 08:30 PM to 09:00 PM

## Contact Information

- **Phone**: +91 7033015832
- **Email**: theshinyspoon2025@gmail.com

## Features in Detail

### Authentication System
- Secure user registration with email verification
- OTP-based account verification
- Persistent login sessions
- User profile management

### Rating System
- 5-star rating scale
- Multiple rating categories
- Written review capability
- Rating statistics and analytics
- Verified customer badges

### Menu Management
- Interactive day selection
- Real-time menu updates
- Detailed meal descriptions
- Pricing information display

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Environment Variables

Create a `.env.local` file in the root directory:

```
VITE_API_URL=http://localhost:3000
```

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Connect your GitHub repository to Vercel
3. Vercel will automatically detect Vite and build your project
4. Your site will be live at `https://your-project.vercel.app`

### Deploy to Netlify

1. Push your code to GitHub
2. Connect your GitHub repository to Netlify
3. Set build command: `npm run build`
4. Set publish directory: `dist`

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Optimized bundle size (~356KB gzipped)
- Fast page load times
- Lazy loading for images
- Code splitting for better performance

## Security

- Secure authentication flow
- OTP verification for new accounts
- Protected user data
- HTTPS ready

## Future Enhancements

- Online ordering system
- Payment gateway integration
- Order tracking
- Subscription management
- Admin dashboard
- Customer analytics
- SMS notifications
- Email notifications

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is private and proprietary to The Shiny Spoon.

## Support

For support, email theshinyspoon2025@gmail.com or call +91 7033015832

---

**The Shiny Spoon** - Serving delicious meals with love and care.
