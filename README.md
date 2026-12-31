# StallCraft - Modern Web Application

A modern, responsive web application built with Next.js and Material-UI, featuring a dynamic admin panel, portfolio showcase, and integrated content management system.

## Overview

- **Public site** (`app/(site)`, `components/site`): plain CSS in `components/site/site.css`, GSAP and Lenis for motion,
  Three.js for the scroll-built stall on the home page. All motion respects "reduce motion".
- **3D page scenes** (`public/loops`): short videos rendered from the scripts in `assets/3d`. See `docs/adr/002-rendered-3d-scenes.md`.
- **Admin panel** (`app/admin`): Material UI.
- **Data**: Firestore and Firebase Storage. Public pages read it on the server through `lib/content.js` and refresh
  at most every 60 seconds, so admin edits take up to a minute to appear.
- **Contact details, menu and stall types**: `lib/site.js`.

## 📦 Installation

1. **Clone the repository**:
   ```bash
   git clone [repository-url]
   cd stallcraft
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables**:
   Create a `.env` file in the root directory with the following variables:
   ```env
   # Firebase service account JSON on one line (needed for the build too)
   FIREBASE_SERVICE_ACCOUNT={...}
   FIREBASE_STORAGE_BUCKET=your_bucket
   # Public address of the site, used for the sitemap and link previews
   NEXT_PUBLIC_SITE_URL=https://example.com
   ```

4. **Run the development server**:
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) to view the application.

## 🏗️ Project Structure

```
stallcraft/
├── app/(site)/            # Public pages
├── app/admin/             # Admin panel
├── app/api/               # API routes and Firestore services
├── components/site/       # Public site components, styles and 3D scene
├── assets/3d/             # Blender scripts for the page scenes and backgrounds
├── lib/                   # Site details and server-side content loading
├── public/brand/          # Logo, photos and relief backgrounds
├── public/loops/          # Rendered 3D scenes (video and still)
└── middleware.js         # Next.js middleware
```

## 🚀 Deployment

The application can be deployed using Vercel or any other hosting platform that supports Next.js:

1. **Build the application**:
   ```bash
   npm run build
   ```

2. **Start the production server**:
   ```bash
   npm start
   ```

## 🔒 Security

- JWT-based authentication
- Secure API routes
- Protected admin panel
- Environment variable protection
- Cookie consent management

## 🧪 Testing

Run the test suite:
```bash
npm run test
```

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📞 Support

For support, email [support@stallcraft.com](mailto:support@stallcraft.com) or raise an issue in the repository.
