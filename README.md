# Instagram Video Downloader

A beautiful, modern web application to download Instagram videos and reels instantly.

## 🚀 Features

- ✅ Download Instagram Reels and Videos
- ✅ Clean, dark-themed UI
- ✅ Real-time processing feedback
- ✅ Automatic file download
- ✅ Error handling & user guidance
- ✅ Rate limit handling
- ✅ Fully responsive design

## 📋 Prerequisites

- Node.js (v16 or higher)
- npm or yarn package manager
- Java backend running on `http://localhost:8081`

## 🔧 Installation

1. **Clone or setup your project:**
```bash
mkdir instagram-downloader
cd instagram-downloader
```

2. **Install dependencies:**
```bash
npm install
```

3. **Run the development server:**
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## 📁 Project Structure

```
src/
├── main.tsx          # Entry point
├── index.css         # Global styles with Tailwind
└── App.tsx           # Main component

index.html            # HTML template
vite.config.ts        # Vite configuration
tailwind.config.js    # Tailwind CSS configuration
postcss.config.js     # PostCSS configuration
tsconfig.json         # TypeScript configuration
```

## 🔌 Backend Integration

The app expects a backend API at:
```
POST http://localhost:8081/insta-scrapper/api/download
```

**Request Format:**
```json
{
  "url": "https://www.instagram.com/cristiano/reel/DaU63nnAkoo/"
}
```

**Response:**
- **Success (200):** Returns video file as blob with headers:
  - `Content-Type: video/mp4`
  - `Content-Disposition: attachment; filename=instagram-video.mp4`

- **Not Found (404):** Returns JSON:
  ```json
  {
    "videoUrl": null,
    "message": "Failed to capture MP4 stream from page network events"
  }
  ```

- **Rate Limited (429):** Returns JSON with appropriate message

## 🎨 Styling

The app uses:
- **Tailwind CSS** for utility-first styling
- **Lucide React** for beautiful icons
- **Gradient backgrounds** for modern appearance
- **Dark theme** optimized for eye comfort

## 🛠️ Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
```

## 🚀 Deployment

### Build for Production:
```bash
npm run build
```

This creates an optimized build in the `dist/` folder.

### Deploy to:
- Vercel
- Netlify
- Any static hosting service

Just upload the `dist/` folder contents.

## 📝 Environment Variables

If needed, create a `.env` file:
```
VITE_API_URL=http://localhost:8081
VITE_API_ENDPOINT=/insta-scrapper/api/download
```

Update `App.tsx` to use:
```typescript
const API_URL = import.meta.env.VITE_API_URL;
const API_ENDPOINT = import.meta.env.VITE_API_ENDPOINT;
```

## 🐛 Troubleshooting

### Issue: Styles not showing
- Ensure Tailwind CSS is properly installed
- Run `npm install` to reinstall dependencies
- Check that `index.css` is imported in `main.tsx`

### Issue: Backend not connecting
- Verify backend is running on `localhost:8081`
- Check CORS configuration in backend
- Ensure the endpoint path is correct

### Issue: Downloads not working
- Check browser console for errors
- Verify backend is returning proper blob response
- Ensure `Content-Type` header is set to `video/mp4`

## 📄 License

Free to use and modify for personal projects.

## 💡 Tips

1. **Copy URL directly from Instagram** for best results
2. **Wait between downloads** if rate limited
3. **Ensure videos are not private** before downloading
4. **Keep backend running** for the app to work

---

**Made with ❤️ • Always respects Instagram's terms of service**