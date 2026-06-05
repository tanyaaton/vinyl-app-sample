# Vinyl Playlist Application - Development Plan

## Project Overview

A web application that allows users to create personalized virtual vinyl records with custom playlists, names, cover art, and decorative stickers. The final vinyl can be shared via a unique link.

---

## 🎯 Core Features (v1.0)

### User Journey
1. **Landing Page** → Click "Create a vinyl"
2. **Step 1** → Enter name and playlist name (live preview on vinyl)
3. **Step 2** → Upload cover image (35% transparency overlay)
4. **Step 3** → Add decorative stickers (4 corners)
5. **Step 4** → View final vinyl + get shareable link

---

## 🏗️ Architecture & Technology Stack

### Frontend
**Framework:** React with TypeScript
- **Why React?** Component reusability, state management, large ecosystem
- **Why TypeScript?** Type safety, better IDE support, scalability for future features

**Routing:** React Router v6
- Multi-page navigation with state preservation
- URL-based navigation for shareable links

**State Management:** React Context API + useReducer
- Centralized vinyl state (name, playlist, image, stickers)
- Persist state across navigation
- Future: Can migrate to Redux/Zustand if complexity grows

**Styling:** Tailwind CSS + CSS Modules
- Rapid development with utility classes
- Custom components for vinyl-specific designs
- Responsive design support

**UI Components:**
- Custom components matching Figma design
- Reusable button components (tape-style buttons)
- Form inputs with live preview
- Image upload with drag-and-drop

### Backend
**Framework:** Node.js + Express.js
- RESTful API architecture
- Lightweight and scalable

**Database:** PostgreSQL
- Relational data structure for vinyls
- Support for user profiles (future Spotify integration)
- Efficient querying for shared links

**File Storage:** Cloudinary
- Store user-uploaded cover images
- Store generated vinyl images
- Automatic image optimization and CDN delivery
- Free tier: 25GB storage, 25GB bandwidth/month

**Image Processing:** Sharp (Node.js library)
- Apply 35% transparency to cover images
- Composite stickers onto vinyl
- Generate final vinyl image

### Infrastructure
**Hosting:**
- Frontend: Vercel or Netlify (automatic deployments, CDN)
- Backend: Railway, Render, or AWS EC2
- Database: Managed PostgreSQL (Railway, Supabase, or AWS RDS)

**CI/CD:** GitHub Actions
- Automated testing
- Deployment pipelines

---

## 📊 Database Schema

```sql
-- Vinyls table
CREATE TABLE vinyls (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  share_code VARCHAR(10) UNIQUE NOT NULL,
  user_name VARCHAR(100) NOT NULL,
  playlist_name VARCHAR(100) NOT NULL,
  cover_image_url TEXT,
  stickers JSONB, -- [{position: 'top-left', type: 'stars'}, ...]
  generated_image_url TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Index for fast lookups
CREATE INDEX idx_share_code ON vinyls(share_code);

-- Future: Users table for Spotify integration
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  spotify_id VARCHAR(100) UNIQUE,
  email VARCHAR(255),
  created_at TIMESTAMP DEFAULT NOW()
);

-- Future: Vinyl-User relationship
ALTER TABLE vinyls ADD COLUMN user_id UUID REFERENCES users(id);
```

---

## 🎨 Design Assets Extraction Plan

### From Figma (using Figma MCP):
1. **Base vinyl image** (yellow vinyl with grooves)
2. **White vinyl cover base** (for image overlay)
3. **Tape button texture** (for all buttons)
4. **Paper texture background**
5. **4 Sticker PNGs** (no background):
   - Stars
   - Stamp
   - "psiloveu" text
   - Ribbon
6. **Typography:**
   - Jacquarda Bastarda 9 (headings, vinyl text)
   - Mrs Sheppards (vinyl title)
   - Courier Prime (input fields)

### Asset Organization:
```
/public
  /images
    /vinyl
      - base-vinyl.png
      - cover-base.png
    /stickers
      - stars.png
      - stamp.png
      - psiloveu.png
      - ribbon.png
    /textures
      - tape-button.png
      - paper-texture.png
```

---

## 🔄 Application Flow & State Management

### Global State Structure
```typescript
interface VinylState {
  step: 1 | 2 | 3 | 4 | 5;
  userName: string;
  playlistName: string;
  coverImage: {
    file: File | null;
    preview: string | null;
  };
  stickers: Array<{
    type: 'stars' | 'stamp' | 'psiloveu' | 'ribbon';
    position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  }>;
  shareCode?: string;
  generatedImageUrl?: string;
}
```

### State Actions
- `SET_USER_NAME`
- `SET_PLAYLIST_NAME`
- `SET_COVER_IMAGE`
- `ADD_STICKER`
- `REMOVE_STICKER`
- `NEXT_STEP`
- `PREV_STEP`
- `SET_SHARE_CODE`
- `RESET_STATE`

---

## 📱 Page-by-Page Implementation Details

### Page 1: Landing Page
**Components:**
- `<LandingPage />`
  - `<Header />` (reusable)
  - `<VinylDisplay />` (animated vinyl)
  - `<TapeButton />` (Create a vinyl)

**Features:**
- Animated vinyl rotation (CSS animation)
- Responsive layout
- Navigation to Step 1

---

### Page 2: Step 1 - Name & Playlist Input
**Components:**
- `<StepOne />`
  - `<Header />`
  - `<StepIndicator currentStep={1} />`
  - `<VinylPreview />` (live updates)
  - `<InputForm />`
  - `<NavigationButtons />`

**Features:**
- Real-time vinyl preview updates
- Form validation (max length, required fields)
- State persistence
- Back/Next navigation

**Validation Rules:**
- User name: 1-50 characters
- Playlist name: 1-50 characters
- Both fields required to proceed

---

### Page 3: Step 2 - Cover Image Upload
**Components:**
- `<StepTwo />`
  - `<Header />`
  - `<StepIndicator currentStep={2} />`
  - `<ImageUpload />`
  - `<CoverPreview />` (with 35% transparency)
  - `<NavigationButtons />`

**Features:**
- Drag-and-drop image upload
- File input fallback
- Image preview with transparency overlay
- Replace image functionality
- File type validation (JPEG, PNG, WebP)
- File size limit (5MB)

**Image Processing (Client-side):**
```typescript
// Apply 35% transparency overlay
const applyTransparency = (imageFile: File) => {
  // Use Canvas API to composite:
  // 1. Draw white vinyl cover base
  // 2. Draw user image at 35% opacity on top
  // 3. Return preview URL
};
```

---

### Page 4: Step 3 - Sticker Decoration
**Components:**
- `<StepThree />`
  - `<Header />`
  - `<StepIndicator currentStep={3} />`
  - `<StickerPalette />` (4 sticker buttons)
  - `<VinylCoverPreview />` (with stickers)
  - `<NavigationButtons />`

**Features:**
- Click sticker to add to next available corner
- Corner order: top-left → top-right → bottom-left → bottom-right
- Visual feedback on sticker placement
- Remove sticker functionality (click on placed sticker)
- Maximum 4 stickers (one per corner)

**Sticker Logic:**
```typescript
const getNextAvailablePosition = (currentStickers) => {
  const positions = ['top-left', 'top-right', 'bottom-left', 'bottom-right'];
  const usedPositions = currentStickers.map(s => s.position);
  return positions.find(p => !usedPositions.includes(p));
};
```

---

### Page 5: Step 4 - Final Vinyl & Sharing
**Components:**
- `<StepFour />`
  - `<Header />`
  - `<StepIndicator currentStep={4} />`
  - `<FinalVinylDisplay />` (complete vinyl with cover)
  - `<TrackList />` (placeholder for future Spotify integration)
  - `<ShareSection />` (copy link button)

**Features:**
- Generate final vinyl image (server-side)
- Create unique shareable link
- Copy link to clipboard
- Social media share buttons (future)
- Download vinyl image (future)

**API Call:**
```typescript
POST /api/vinyls
Body: {
  userName: string,
  playlistName: string,
  coverImage: File,
  stickers: Array<{type, position}>
}

Response: {
  shareCode: string,
  vinylUrl: string,
  shareableLink: string
}
```

---

## 🔌 API Endpoints

### Vinyl Management
```
POST   /api/vinyls              - Create new vinyl
GET    /api/vinyls/:shareCode   - Get vinyl by share code
GET    /api/vinyls/:id/image    - Get generated vinyl image
DELETE /api/vinyls/:id           - Delete vinyl (future: auth required)
```

### Image Upload
```
POST   /api/upload              - Upload cover image to S3/Cloudinary
```

### Health Check
```
GET    /api/health              - API health status
```

---

## 🎨 Image Generation Process (Backend)

### Server-side Vinyl Generation
Using Sharp library to composite images:

```javascript
const generateVinyl = async (vinylData) => {
  // 1. Load base vinyl image
  const baseVinyl = sharp('assets/base-vinyl.png');
  
  // 2. Load and process cover image
  const coverImage = await sharp(vinylData.coverImage)
    .resize(340, 342) // Match Figma dimensions
    .composite([
      {
        input: 'assets/cover-base.png',
        blend: 'multiply',
        opacity: 0.35
      }
    ])
    .toBuffer();
  
  // 3. Composite stickers
  const stickerLayers = vinylData.stickers.map(sticker => ({
    input: `assets/stickers/${sticker.type}.png`,
    top: getStickerPosition(sticker.position).y,
    left: getStickerPosition(sticker.position).x
  }));
  
  // 4. Add text overlays (user name, playlist name)
  const textSvg = generateTextSvg(vinylData.userName, vinylData.playlistName);
  
  // 5. Composite all layers
  const finalImage = await baseVinyl
    .composite([
      { input: coverImage, top: 226, left: 378 },
      ...stickerLayers,
      { input: Buffer.from(textSvg) }
    ])
    .png()
    .toBuffer();
  
  // 6. Upload to S3/Cloudinary
  const imageUrl = await uploadToStorage(finalImage);
  
  return imageUrl;
};
```

---

## 🔗 Shareable Link System

### Share Code Generation
```javascript
const generateShareCode = () => {
  // Generate short, unique, URL-safe code
  // Example: "a7Bx9Km2" (8 characters)
  return nanoid(8);
};
```

### Share URL Format
```
https://yourdomain.com/vinyl/a7Bx9Km2
```

### View Shared Vinyl
- Dedicated route: `/vinyl/:shareCode`
- Fetch vinyl data from database
- Display read-only vinyl (no editing)
- Show user name, playlist name, cover, stickers
- Optional: Add "Create your own" CTA

---

## 🚀 Future Enhancements (v2.0+)

### Spotify Integration
**Features:**
- OAuth authentication with Spotify
- Fetch user's real playlists
- Display actual track names on vinyl
- Album art as default cover image
- Play preview clips

**Database Changes:**
```sql
ALTER TABLE vinyls ADD COLUMN spotify_playlist_id VARCHAR(100);
ALTER TABLE vinyls ADD COLUMN tracks JSONB;

-- Example tracks structure:
-- [
--   {name: "Song 1", artist: "Artist 1", duration: "3:45"},
--   {name: "Song 2", artist: "Artist 2", duration: "4:12"}
-- ]
```

### Customization Options
- **Color themes:** Multiple vinyl colors (red, blue, green, black)
- **Font selection:** 3-5 font options for vinyl text
- **Background patterns:** Different paper textures
- **Sticker packs:** Additional sticker collections

### Social Features
- User accounts and vinyl galleries
- Like/favorite vinyls
- Public vinyl feed
- Comments on shared vinyls

### Advanced Features
- Download vinyl as high-res PNG/PDF
- Print-ready format for physical vinyl labels
- QR code generation for easy sharing
- Animated vinyl preview (spinning animation)
- Mobile app (React Native)

---

## 📦 Project Structure

```
vinyl-app/
├── frontend/
│   ├── public/
│   │   ├── images/
│   │   │   ├── vinyl/
│   │   │   ├── stickers/
│   │   │   └── textures/
│   │   └── fonts/
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/
│   │   │   │   ├── Header.tsx
│   │   │   │   ├── TapeButton.tsx
│   │   │   │   └── StepIndicator.tsx
│   │   │   ├── vinyl/
│   │   │   │   ├── VinylDisplay.tsx
│   │   │   │   ├── VinylPreview.tsx
│   │   │   │   └── CoverPreview.tsx
│   │   │   └── pages/
│   │   │       ├── LandingPage.tsx
│   │   │       ├── StepOne.tsx
│   │   │       ├── StepTwo.tsx
│   │   │       ├── StepThree.tsx
│   │   │       ├── StepFour.tsx
│   │   │       └── SharedVinyl.tsx
│   │   ├── context/
│   │   │   └── VinylContext.tsx
│   │   ├── hooks/
│   │   │   ├── useVinylState.ts
│   │   │   └── useImageUpload.ts
│   │   ├── utils/
│   │   │   ├── imageProcessing.ts
│   │   │   └── validation.ts
│   │   ├── types/
│   │   │   └── vinyl.types.ts
│   │   ├── styles/
│   │   │   └── globals.css
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── package.json
│   ├── tsconfig.json
│   ├── tailwind.config.js
│   └── vite.config.ts
│
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   │   ├── vinylController.ts
│   │   │   └── uploadController.ts
│   │   ├── services/
│   │   │   ├── vinylService.ts
│   │   │   ├── imageService.ts
│   │   │   └── storageService.ts
│   │   ├── models/
│   │   │   └── Vinyl.ts
│   │   ├── routes/
│   │   │   ├── vinylRoutes.ts
│   │   │   └── uploadRoutes.ts
│   │   ├── middleware/
│   │   │   ├── errorHandler.ts
│   │   │   └── validation.ts
│   │   ├── config/
│   │   │   ├── database.ts
│   │   │   └── storage.ts
│   │   ├── utils/
│   │   │   ├── shareCodeGenerator.ts
│   │   │   └── imageCompositor.ts
│   │   └── server.ts
│   ├── assets/
│   │   ├── vinyl/
│   │   └── stickers/
│   ├── package.json
│   └── tsconfig.json
│
├── database/
│   └── migrations/
│       └── 001_initial_schema.sql
│
├── .github/
│   └── workflows/
│       ├── frontend-deploy.yml
│       └── backend-deploy.yml
│
├── docs/
│   ├── API.md
│   └── DEPLOYMENT.md
│
└── README.md
```

---

## 🧪 Testing Strategy

### Frontend Testing
- **Unit Tests:** Jest + React Testing Library
  - Component rendering
  - State management
  - Form validation
  - Image processing utilities

- **Integration Tests:**
  - Multi-step navigation flow
  - API integration
  - Image upload and preview

- **E2E Tests:** Playwright or Cypress
  - Complete user journey (landing → final vinyl)
  - Share link functionality
  - Cross-browser compatibility

### Backend Testing
- **Unit Tests:** Jest
  - Image generation logic
  - Share code generation
  - Database queries

- **Integration Tests:**
  - API endpoints
  - Database operations
  - File upload/storage

- **Load Testing:** Artillery or k6
  - Concurrent vinyl generation
  - Image processing performance

---

## 🔒 Security Considerations

### Input Validation
- Sanitize user inputs (name, playlist name)
- Validate image file types and sizes
- Prevent SQL injection (use parameterized queries)
- Rate limiting on API endpoints

### File Upload Security
- Virus scanning on uploaded images
- File type verification (magic bytes)
- Size limits (5MB per image)
- Secure file storage with signed URLs

### Share Link Security
- Use cryptographically secure random codes
- Implement rate limiting on share code lookups
- Optional: Add expiration dates for shared vinyls

---

## 📈 Performance Optimization

### Frontend
- Lazy load images
- Code splitting by route
- Optimize bundle size (tree shaking)
- Use WebP format for images
- Implement service worker for offline support

### Backend
- Cache generated vinyl images (CDN)
- Database query optimization (indexes)
- Image processing queue (Bull/BullMQ)
- Horizontal scaling with load balancer

### Database
- Connection pooling
- Query optimization
- Regular vacuum and analyze
- Read replicas for scaling

---

## 🚢 Deployment Strategy

### Phase 1: Development
- Local development environment
- Docker Compose for backend + database
- Hot reload for frontend

### Phase 2: Staging
- Deploy to staging environment
- Run automated tests
- Manual QA testing
- Performance testing

### Phase 3: Production
- Blue-green deployment
- Database migrations
- Monitor error rates and performance
- Rollback plan

### Monitoring & Logging
- Frontend: Sentry for error tracking
- Backend: Winston for logging, Sentry for errors
- Infrastructure: Datadog or New Relic
- Uptime monitoring: UptimeRobot or Pingdom

---

## 📅 Development Timeline Estimate

### Week 1-2: Setup & Foundation
- Project setup (frontend + backend)
- Database schema and migrations
- Extract Figma assets
- Set up CI/CD pipelines

### Week 3-4: Core Features
- Implement pages 1-3
- Image upload and processing
- State management
- Basic API endpoints

### Week 5-6: Advanced Features
- Implement pages 4-5
- Vinyl generation system
- Share link functionality
- Testing

### Week 7-8: Polish & Deploy
- UI/UX refinements
- Performance optimization
- Security hardening
- Production deployment
- Documentation

**Total: 8 weeks for v1.0**

---

## 💰 Cost Estimation (Monthly)

### Infrastructure
- **Frontend Hosting:** Vercel/Netlify - $0 (free tier) to $20
- **Backend Hosting:** Railway/Render - $5 to $20
- **Database:** Managed PostgreSQL - $5 to $25
- **File Storage:** AWS S3/Cloudinary - $5 to $20 (depends on usage)
- **Domain:** $10-15/year

**Total: ~$15-85/month** (scales with usage)

---

## 🎓 Learning Resources

### For Development
- React TypeScript: [react-typescript-cheatsheet.netlify.app](https://react-typescript-cheatsheet.netlify.app/)
- Sharp (Image Processing): [sharp.pixelplumbing.com](https://sharp.pixelplumbing.com/)
- PostgreSQL: [postgresql.org/docs](https://www.postgresql.org/docs/)

### For Future Features
- Spotify Web API: [developer.spotify.com](https://developer.spotify.com/)
- OAuth 2.0: [oauth.net](https://oauth.net/)

---

## ✅ Success Metrics

### v1.0 Launch Goals
- [ ] All 5 pages functional
- [ ] Image upload and processing working
- [ ] Vinyl generation under 5 seconds
- [ ] Share links working reliably
- [ ] Mobile responsive design
- [ ] 99% uptime
- [ ] Page load time < 3 seconds

### User Engagement (Future)
- Track vinyl creation rate
- Monitor share link clicks
- Measure user retention
- Collect user feedback

---

## 🤝 Collaboration & Handoff

### Documentation Deliverables
- API documentation (Swagger/OpenAPI)
- Component storybook
- Deployment guide
- Database schema documentation
- Environment variables guide

### Code Quality
- ESLint + Prettier configuration
- TypeScript strict mode
- Git commit conventions
- Code review checklist
- Comprehensive README

---

## 📝 Notes & Considerations

### Design Fidelity
- Match Figma design as closely as possible
- Use exact colors, fonts, and spacing
- Maintain responsive behavior
- Test on multiple screen sizes

### Scalability Considerations
- Modular component architecture
- Separation of concerns (MVC pattern)
- Environment-based configuration
- Feature flags for gradual rollouts

### Accessibility
- WCAG 2.1 AA compliance
- Keyboard navigation
- Screen reader support
- Alt text for images
- Color contrast ratios

---

## 🎉 Next Steps

1. **Review this plan** with stakeholders
2. **Set up development environment**
3. **Extract Figma assets** using Figma MCP
4. **Create project repositories** (frontend + backend)
5. **Begin implementation** following the todo list

---

*This plan is a living document and will be updated as the project evolves.*