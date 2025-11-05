# Mediko Connect (Demo)

A minimalist healthcare platform built with Next.js, React, Tailwind CSS, and shadcn/ui. This is a **frontend-only demo** application inspired by https://medikoconnect.apgitsolutions.com.

## 🚀 Features

- **Home Page**: Hero section with key features and statistics
- **Benefits Page**: Detailed benefits of using the platform
- **Create Account Page**: Patient/Doctor signup form (mock)
- **Find Your Doctor**: Advanced search interface
- **Doctor List**: Browse and filter verified doctors

## 🛠️ Tech Stack

- **Next.js 15+** with App Router
- **React 19**
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **Lucide React** for icons

## 📁 Project Structure

```
mediko-connect/
├── app/                    # Next.js App Router
│   ├── layout.js          # Root layout with Navbar & Footer
│   ├── page.js            # Home page
│   ├── globals.css        # Global styles
│   ├── benefits/          # Benefits page
│   ├── create-account/    # Account creation page
│   ├── find-doctor/       # Doctor search page
│   └── doctor-list/       # Doctor listing page
├── components/            # Reusable components
│   ├── Navbar.js
│   ├── Footer.js
│   ├── HeroSection.js
│   ├── BenefitCard.js
│   ├── DoctorCard.js
│   └── SignupForm.js
├── lib/                   # Data and utilities
│   └── doctorsData.js     # Mock doctor data
├── public/                # Static assets
├── next.config.js         # Next.js configuration
├── tailwind.config.js     # Tailwind configuration
└── package.json           # Dependencies
```

## 🎨 Design System

### Colors
- **Primary**: Teal (#00BFA6)
- **Accent**: Soft Blue (#E0F7FA)
- **Dark Slate**: #043915
- **Background**: White with subtle gradients

### Design Principles
- Clean and modern medical UI
- Soft gradients and calm white space
- Smooth animations and transitions
- Mobile-first responsive design
- Accessibility-focused

## 🚦 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Navigate to the project directory:
```bash
cd /app/mediko-connect
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## 📱 Pages Overview

### Home Page
- Hero section with CTA button
- Feature highlights with icons
- Statistics cards
- Smooth animations

### Benefits Page
- 8 benefit cards in responsive grid
- Detailed descriptions
- Icon-based visual hierarchy

### Create Account
- Patient/Doctor toggle
- Form validation (mock)
- Conditional specialization field for doctors

### Find Your Doctor
- Search by name/specialty
- Location filter
- Specialty dropdown
- Statistics display

### Doctor List
- 9+ verified doctors
- Filter by specialty and location
- Rating display
- Professional images from Unsplash
- "Book Now" CTA buttons (mock)

## 🎯 Key Features

### Navigation
- Sticky navbar with logo
- Responsive mobile menu
- Smooth page transitions

### Animations
- Framer Motion integration
- Scroll-triggered reveals
- Hover effects
- Scale transformations

### Responsiveness
- Mobile-first design
- Collapsible navigation
- Responsive grids (1/2/3 columns)
- Optimized for all screen sizes

## 📝 Mock Data

All data is **frontend-only mock data**:
- Doctor profiles with images from Unsplash
- No backend or API calls
- No actual authentication
- No real booking functionality

## ⚠️ Important Notes

- **Frontend Only**: No backend, no database, no API
- **Demo Purpose**: All features are visual demos
- **Mock Functionality**: Forms and buttons are non-functional
- **Static Data**: All content is hardcoded

## 🔧 Configuration

### next.config.js
- Standalone output mode
- React strict mode enabled
- SWC minification
- Image optimization disabled for demo
- CORS headers configured

### Tailwind Configuration
- Custom colors (primary, accent, darkslate)
- Extended theme
- App directory content paths

## 📦 Dependencies

### Production
- next: ^15.5.6
- react: ^19.0.0
- react-dom: ^19.0.0
- lucide-react: ^0.507.0
- framer-motion: ^11.15.0
- tailwind-merge: ^3.2.0
- clsx: ^2.1.1

### Development
- tailwindcss: ^3.4.17
- postcss: ^8.4.49
- autoprefixer: ^10.4.20

## 🌐 Live Demo

The application is running at:
https://cbf1f0a1-94f8-4b5f-9d6d-199617fc01d5.preview.emergentagent.com

## 👨‍💻 Development

### Adding New Pages
1. Create a new folder in `app/`
2. Add `page.js` inside the folder
3. Update navigation in `Navbar.js`

### Adding New Components
1. Create component in `components/`
2. Export as default or named export
3. Import in pages where needed

### Styling
- Use Tailwind utility classes
- Custom colors defined in config
- Framer Motion for animations
- Responsive breakpoints: sm, md, lg

## 📄 License

This is a demo project created for educational purposes.

## 🙏 Credits

- Inspired by: https://medikoconnect.apgitsolutions.com
- Icons: Lucide React
- Images: Unsplash
- Design: Custom minimalist healthcare theme

---

© 2025 Mediko Connect Demo. All rights reserved.
