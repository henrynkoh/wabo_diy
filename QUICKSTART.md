# Home Search Monitor - Quick Start Guide

Get up and running in 5 minutes! ⚡

---

## Prerequisites Check

```bash
node --version  # Need v18+
npm --version   # Need v9+
```

---

## Installation (2 minutes)

```bash
# 1. Install dependencies
npm install

# 2. Create environment file
echo "RAPIDAPI_KEY=your_key_here" > .env.local

# 3. Start the app
npm run dev
```

Open: http://localhost:3000

---

## API Setup (2 minutes)

### Get API Key

1. Sign up at [rapidapi.com](https://rapidapi.com)
2. Subscribe to "Real Estate" or "Zillow" API
3. Copy your API key

### Configure

1. Edit `.env.local`:
   ```
   RAPIDAPI_KEY=paste_your_key_here
   ```

2. Edit `lib/api.ts` - Replace `fetchListings()` with your API code (see TUTORIAL.md for examples)

---

## Usage (1 minute)

1. **Allow notifications** when prompted
2. **Click "Refresh Now"** to test
3. **Select polling interval** (recommend 1 minute)
4. **Leave browser open** - it monitors automatically!

---

## Quick Customization

Edit `lib/utils.ts`:

```typescript
// Change search radius
export const MAX_DISTANCE_MILES = 100;  // Your radius

// Change filters in filterListings()
if (listing.bedrooms < 3) return false;   // Min bedrooms
if (listing.bathrooms < 2) return false;  // Min bathrooms
if (listing.sqft < 2000) return false;    // Min sqft
if (listing.stories !== 1) return false;  // Stories (1 = rambler)
```

---

## Troubleshooting

**No listings?**
- Check browser console (F12) for errors
- Verify API key in `.env.local`
- Test API directly first

**Notifications not working?**
- Allow notifications in browser settings
- Check browser supports notifications

**Build errors?**
```bash
rm -rf node_modules package-lock.json
npm install
```

---

## Need More Help?

- **TUTORIAL.md** - Step-by-step walkthrough
- **MANUAL.md** - Complete reference guide
- **README.md** - Project overview

---

**That's it! You're ready to monitor homes! 🏠**

