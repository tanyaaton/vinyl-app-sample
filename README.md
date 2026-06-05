# 🎵 Vinyl Playlist Application

A web application that allows users to create personalized virtual vinyl records with custom playlists, names, cover art, and decorative stickers. Share your vinyl creations via unique links!

![Vinyl App Banner](docs/banner.png)

## ✨ Features

- **Custom Vinyl Creation**: Design your own virtual vinyl record
- **Personalization**: Add your name and playlist name with live preview
- **Cover Art Upload**: Upload custom images with automatic 35% transparency overlay
- **Decorative Stickers**: Choose from 4 unique stickers to decorate your vinyl
- **Shareable Links**: Get a unique URL to share your vinyl with friends
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## 🏗️ Technology Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** for styling
- **React Router v6** for navigation
- **Context API** for state management

### Backend
- **Node.js** with Express.js
- **TypeScript** for type safety
- **PostgreSQL** database
- **Sharp** for image processing
- **Cloudinary** for file storage and CDN delivery

## 📋 Prerequisites

Before you begin, ensure you have:

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **PostgreSQL** (v14 or higher) - [Download](https://www.postgresql.org/download/)
- **Cloudinary Account** (free tier, no credit card required) - [Sign up](https://cloudinary.com)

## 🚀 Quick Start

### 1. Clone and Install

```bash
# Clone the repository
git clone <repository-url>
cd vinyl-app

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 2. Database Setup

```bash
# Create database
createdb vinyl_app

# Run migration
psql -d vinyl_app -f database/migrations/001_initial_schema.sql
```

### 3. Configure Environment Variables

**Backend** (`backend/.env`):
```env
PORT=5000
NODE_ENV=development
DATABASE_URL=postgresql://username:password@localhost:5432/vinyl_app
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
CORS_ORIGIN=http://localhost:5173
```

**Frontend** (`frontend/.env`):
```env
VITE_API_URL=http://localhost:5000/api
```

### 4. Get Cloudinary Credentials

1. Sign up at [cloudinary.com](https://cloudinary.com) (No credit card required!)
2. Go to your dashboard
3. Copy your credentials:
   - **Cloud Name**: At the top of dashboard
   - **API Key**: In "Account Details" section
   - **API Secret**: Click "Reveal" to see it

**Free Tier Includes:**
- ✅ 25GB storage per month
- ✅ 25GB bandwidth per month
- ✅ Automatic image optimization
- ✅ Built-in CDN delivery

### 5. Add Required Assets

**Backend assets** (`backend/assets/`):
```bash
mkdir -p backend/assets/vinyl backend/assets/stickers

# Add these files (extract from Figma):
# - assets/vinyl/base-vinyl.png
# - assets/vinyl/cover-base.png
# - assets/stickers/stars.png
# - assets/stickers/stamp.png
# - assets/stickers/psiloveu.png
# - assets/stickers/ribbon.png
```

**Frontend assets** (`frontend/public/`):
```bash
# Add fonts to public/fonts/:
# - JacquardaBastarda9-Regular.ttf
# - MrsSheppards-Regular.ttf
# - CourierPrime-Regular.ttf

# Add textures to public/images/textures/:
# - tape-button.png
# - paper-texture.png
```

### 6. Run the Application

```bash
# Terminal 1 - Backend
cd backend
npm run dev
# Backend runs on http://localhost:5000

# Terminal 2 - Frontend
cd frontend
npm run dev
# Frontend runs on http://localhost:5173
```

### 7. Test It Out!

1. Open `http://localhost:5173` in your browser
2. Click "Create a vinyl"
3. Enter your name and playlist name
4. Upload a cover image
5. Add stickers
6. Get your shareable link!

---

## 📁 Project Structure

```
vinyl-app/
├── frontend/                 # React frontend application
│   ├── public/              # Static assets
│   │   ├── images/          # Images (vinyl, stickers, textures)
│   │   └── fonts/           # Custom fonts
│   ├── src/
│   │   ├── components/      # React components
│   │   │   ├── common/      # Reusable components
│   │   │   ├── vinyl/       # Vinyl-specific components
│   │   │   └── pages/       # Page components
│   │   ├── context/         # React Context for state management
│   │   ├── utils/           # Utility functions
│   │   ├── types/           # TypeScript type definitions
│   │   └── styles/          # Global styles
│   └── package.json
│
├── backend/                 # Node.js backend API
│   ├── src/
│   │   ├── controllers/     # Request handlers
│   │   ├── services/        # Business logic
│   │   ├── models/          # Database models
│   │   ├── routes/          # API routes
│   │   ├── middleware/      # Express middleware
│   │   ├── config/          # Configuration files
│   │   └── utils/           # Utility functions
│   ├── assets/              # Image assets for vinyl generation
│   └── package.json
│
├── database/                # Database migrations
│   └── migrations/
│
├── docs/                    # Documentation
├── PLAN.md                  # Detailed development plan
├── ARCHITECTURE.md          # System architecture
└── README.md               # This file
```

## 🔌 API Endpoints

### Vinyl Management
```
POST   /api/vinyls              - Create new vinyl
GET    /api/vinyls/recent       - Get recent vinyls
GET    /api/vinyls/:shareCode   - Get vinyl by share code
GET    /api/vinyls/id/:id       - Get vinyl by ID
DELETE /api/vinyls/:id          - Delete vinyl
```

### Health Check
```
GET    /api/health              - API health status
```

## 🎨 Design Assets

### Required Fonts
- **Jacquarda Bastarda 9** - Headings and vinyl text
- **Mrs Sheppards** - Vinyl title
- **Courier Prime** - Input fields

### Required Images
- Base vinyl image (yellow vinyl with grooves)
- White vinyl cover base
- 4 sticker PNGs (stars, stamp, psiloveu, ribbon)
- Tape button texture
- Paper texture background

## 🔧 Detailed Setup Guide

### Database Configuration

**Create PostgreSQL Database:**
```bash
# Connect to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE vinyl_app;

# Create user (optional)
CREATE USER vinyl_user WITH PASSWORD 'your_secure_password';

# Grant privileges
GRANT ALL PRIVILEGES ON DATABASE vinyl_app TO vinyl_user;

# Exit
\q
```

**Run Migration:**
```bash
psql -U postgres -d vinyl_app -f database/migrations/001_initial_schema.sql
```

**Verify Setup:**
```bash
psql -U postgres -d vinyl_app

# List tables
\dt

# You should see: vinyls, users
\q
```

### Backend Configuration

**Install Dependencies:**
```bash
cd backend
npm install
```

This installs:
- express - Web framework
- pg - PostgreSQL client
- sharp - Image processing
- cloudinary - Image storage
- multer - File uploads
- nanoid - Share code generation
- helmet - Security headers
- express-rate-limit - Rate limiting
- express-validator - Input validation

**Environment Variables:**
```bash
cp .env.example .env
nano .env  # Edit with your values
```

**Test Backend:**
```bash
npm run dev

# You should see:
# ✓ Database connection successful
# ✓ Cloudinary connection successful
# ✓ All required assets found
# 🚀 Server is running on port 5000
```

Test health endpoint:
```bash
curl http://localhost:5000/api/health
```

### Frontend Configuration

**Install Dependencies:**
```bash
cd frontend
npm install
```

This installs:
- react & react-dom
- react-router-dom
- typescript
- vite
- tailwindcss
- And all other dependencies

**Environment Variables:**
```bash
cp .env.example .env
nano .env
```

**Test Frontend:**
```bash
npm run dev

# You should see:
# VITE v5.x.x ready in xxx ms
# ➜ Local: http://localhost:5173/
```

## 🐛 Troubleshooting

### Database Connection Issues

**Error:** `Connection refused`

**Solution:**
```bash
# Check if PostgreSQL is running
sudo systemctl status postgresql

# Start PostgreSQL
sudo systemctl start postgresql

# Verify connection
psql -U postgres -d vinyl_app
```

### Backend Port Already in Use

**Error:** `Port 5000 is already in use`

**Solution:**
```bash
# Find process using port 5000
lsof -i :5000

# Kill the process
kill -9 <PID>

# Or change PORT in backend/.env
```

### Image Upload Fails

**Error:** `Failed to upload image to Cloudinary`

**Solution:**
1. Verify Cloudinary credentials in `backend/.env`
2. Check Cloud Name, API Key, and API Secret are correct
3. Ensure your Cloudinary account is active
4. Check you haven't exceeded free tier limits (25GB/month)
5. Test connection:
```bash
cd backend
npm run dev
# Look for "✓ Cloudinary connection successful"
```

### Missing Assets Error

**Error:** `Required assets not found`

**Solution:**
```bash
# Verify all assets exist
ls -la backend/assets/vinyl/
ls -la backend/assets/stickers/

# Should see:
# - base-vinyl.png
# - cover-base.png
# - stars.png, stamp.png, psiloveu.png, ribbon.png
```

### Frontend Build Errors

**Error:** `Module not found`

**Solution:**
```bash
# Clear and reinstall
rm -rf node_modules package-lock.json
npm install
```

### TypeScript Errors

**Solution:**
```bash
# Install type definitions
npm install --save-dev @types/node @types/express @types/react
```

## 🧪 Testing

### Frontend Tests
```bash
cd frontend
npm run test
```

### Backend Tests
```bash
cd backend
npm run test
```

## 🚢 Deployment

### Frontend Deployment (Vercel)

1. Connect repository to Vercel
2. Set environment variables:
   ```
   VITE_API_URL=https://your-backend-url.com/api
   ```
3. Deploy automatically on push to main

### Backend Deployment (Railway)

1. Connect repository to Railway
2. Add PostgreSQL database service
3. Set environment variables:
   ```
   PORT=5000
   NODE_ENV=production
   DATABASE_URL=<railway-postgres-url>
   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   CORS_ORIGIN=https://your-frontend-url.com
   ```
4. Deploy automatically on push to main

## 🔒 Security

- Input validation on all user inputs
- File type and size validation for uploads (5MB limit)
- Rate limiting on API endpoints
- CORS configuration
- Helmet.js for security headers
- Parameterized database queries (SQL injection prevention)
- Secure file storage with Cloudinary

## 📈 Performance

- Image optimization with Sharp
- CDN delivery via Cloudinary
- Database query optimization with indexes
- Lazy loading for images
- Code splitting by route
- Automatic image format conversion (WebP)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🗺️ Roadmap

### v1.0 (Current)
- ✅ Basic vinyl creation
- ✅ Image upload and processing
- ✅ Sticker decoration
- ✅ Shareable links
- ✅ Cloudinary integration

### v2.0 (Future)
- 🔄 Spotify integration
- 🔄 User authentication
- 🔄 Vinyl gallery
- 🔄 Multiple vinyl color themes
- 🔄 Additional sticker packs
- 🔄 Download vinyl as PNG/PDF
- 🔄 Social sharing features

## 📚 Additional Documentation

- [PLAN.md](PLAN.md) - Detailed development plan and technical decisions
- [ARCHITECTURE.md](ARCHITECTURE.md) - System architecture and data flow diagrams

## 📞 Support

For support:
- Email: support@vinylapp.com
- Open an issue in the repository
- Check existing issues for solutions

## 🙏 Acknowledgments

- Design inspiration from vintage vinyl records
- Icons and stickers from custom design assets
- Built with modern web technologies
- Cloudinary for reliable image storage

---

Made with ❤️ by the Vinyl App Team