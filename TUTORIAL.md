# Home Search Monitor - Step-by-Step Tutorial

## Welcome!

This tutorial will walk you through setting up and using the Home Search Monitor from scratch. By the end, you'll have a fully functional real estate monitoring system.

---

## Part 1: Initial Setup (15 minutes)

### Step 1: Verify Prerequisites

Check that you have Node.js installed:
```bash
node --version
```
You should see v18.0 or higher. If not, download from [nodejs.org](https://nodejs.org).

Check npm:
```bash
npm --version
```

### Step 2: Navigate to Project

Open terminal/command prompt and navigate to your project:
```bash
cd /Users/henryoh/Documents/AFHpotential
```

### Step 3: Install Dependencies

Run the installation:
```bash
npm install
```

**What's happening**: This downloads all required packages (Next.js, React, TypeScript, etc.)

**Expected output**: You'll see a list of packages being installed. Wait until you see "added X packages" message.

**Troubleshooting**: If you see errors, try:
- `npm cache clean --force`
- Delete `node_modules` folder and `package-lock.json`
- Run `npm install` again

### Step 4: Test the Build

Verify everything works:
```bash
npm run build
```

**Expected output**: "Compiled successfully" message

**If errors occur**: Check that all files are present and TypeScript is properly configured.

---

## Part 2: API Setup (20 minutes)

### Step 5: Choose Your API Provider

**Option A: RapidAPI (Recommended for Beginners)**

1. Go to [rapidapi.com](https://rapidapi.com)
2. Sign up for a free account
3. Search for "Real Estate" in the marketplace
4. Popular options:
   - "Realty in US" API
   - "Zillow" API (via RapidAPI)
5. Click "Subscribe" (many have free tiers)
6. Copy your API key from the dashboard

**Option B: Direct MLS Access**

If you're a real estate professional with MLS access:
1. Contact your MLS provider for API documentation
2. Obtain API credentials
3. Note the endpoint URLs

### Step 6: Create Environment File

Create a file named `.env.local` in the project root:

**Windows (Command Prompt)**:
```cmd
type nul > .env.local
```

**Mac/Linux**:
```bash
touch .env.local
```

Or use your code editor to create the file.

### Step 7: Add Your API Key

Open `.env.local` and add:
```env
RAPIDAPI_KEY=your_actual_api_key_here
```

**Important**: Replace `your_actual_api_key_here` with your real API key from Step 5.

**Security Note**: This file is already in `.gitignore`, so it won't be committed to version control.

### Step 8: Configure API Integration

Open `lib/api.ts` in your code editor.

**Find this section** (around line 8):
```typescript
export async function fetchListings(): Promise<HomeListing[]> {
  try {
    // TODO: Replace with actual API endpoint
```

**For RapidAPI Real Estate API**, replace the function with:

```typescript
export async function fetchListings(): Promise<HomeListing[]> {
  try {
    if (!process.env.RAPIDAPI_KEY) {
      throw new Error('RAPIDAPI_KEY not found in environment variables');
    }

    const response = await axios.get(
      'https://realty-in-us.p.rapidapi.com/properties/v3/list',
      {
        params: {
          location: '98092',
          radius: 100,
          limit: 200,
          status: 'for_sale',
          property_type: 'single_family',
        },
        headers: {
          'X-RapidAPI-Key': process.env.RAPIDAPI_KEY,
          'X-RapidAPI-Host': 'realty-in-us.p.rapidapi.com',
        },
      }
    );

    // Transform the API response
    const listings: HomeListing[] = response.data.properties?.map((prop: any) => ({
      id: prop.property_id || prop.id,
      price: prop.price || 0,
      pricePerSqft: prop.price && prop.building_size?.size 
        ? Math.round(prop.price / prop.building_size.size) 
        : 0,
      bedrooms: prop.beds || 0,
      bathrooms: prop.baths || 0,
      sqft: prop.building_size?.size || 0,
      lotSize: prop.lot_size?.size || 0,
      garageSize: prop.garage || 0,
      mls: prop.mls_id || prop.mls || 'N/A',
      address: `${prop.address?.line || ''}, ${prop.address?.city || ''}, ${prop.address?.state_code || ''} ${prop.address?.postal_code || ''}`,
      link: prop.rdc_web_url || prop.url || '#',
      latitude: prop.address?.coordinate?.lat || 0,
      longitude: prop.address?.coordinate?.lon || 0,
      stories: prop.stories || 1,
      listingDate: prop.list_date || new Date().toISOString(),
    })) || [];

    return filterListings(listings);
  } catch (error) {
    console.error('Error fetching listings:', error);
    return [];
  }
}
```

**Note**: Adjust the transformation code based on your API's response structure. Check your API's documentation for the exact field names.

---

## Part 3: Running the Application (5 minutes)

### Step 9: Start Development Server

Run:
```bash
npm run dev
```

**Expected output**: 
```
- ready started server on 0.0.0.0:3000
- Local: http://localhost:3000
```

### Step 10: Open in Browser

1. Open your web browser
2. Navigate to `http://localhost:3000`
3. You should see the Home Search Monitor interface

**What you'll see**:
- Title: "Home Search Monitor"
- Description of the search criteria
- Control buttons (Pause, Refresh, Polling interval)
- Table (may be empty if API isn't configured yet)

### Step 11: Allow Notifications

When prompted:
1. Click "Allow" for browser notifications
2. This enables alerts for new listings

**If not prompted**: 
- Click the lock icon in your browser's address bar
- Go to "Permissions" → "Notifications"
- Set to "Allow"

---

## Part 4: Using the Application (10 minutes)

### Step 12: Understanding the Interface

**Top Section**:
- **Title and Description**: What the app does
- **Filter Summary**: Your search criteria
- **Control Buttons**: Manage monitoring

**Control Buttons Explained**:

1. **Pause/Resume Button** (Red/Green)
   - Red = Monitoring active (click to pause)
   - Green = Monitoring paused (click to resume)

2. **Refresh Now Button** (Blue)
   - Immediately checks for new listings
   - Doesn't affect automatic polling

3. **Polling Interval Dropdown**
   - Select how often to check (30 sec to 10 min)
   - Recommended: 1 minute for balance

4. **Status Information**
   - Last update time
   - Total listings count
   - Monitoring status

### Step 13: First Test Run

1. Click "Refresh Now" button
2. Wait a few seconds
3. Check if listings appear in the table

**If listings appear**: Great! Your API is working.

**If no listings**:
- Check browser console (F12) for errors
- Verify API key is correct
- Check API quota/limits
- Try with mock data first (see troubleshooting)

### Step 14: Enable Automatic Monitoring

1. Ensure "Pause" button shows "⏸ Pause Monitoring" (monitoring is active)
2. Select polling interval (recommend 1 minute)
3. Leave browser tab open
4. The app will automatically check for new listings

**What happens**:
- Every X seconds/minutes, app fetches latest listings
- Compares with previous results
- Highlights new listings in green
- Shows notification if new listings found

### Step 15: Viewing Listings

**Table Columns**:
- **#**: Sequential number
- **Price**: Total listing price
- **Price/Sqft**: Price per square foot
- **Beds**: Number of bedrooms
- **Baths**: Number of bathrooms
- **Sqft**: Square footage
- **Lot Size**: Property lot size
- **Garage (Sqft)**: Garage area
- **MLS**: MLS number
- **Address**: Full address
- **Link**: Click "View" to open listing

**Interacting with Listings**:
- Click "View" link to open listing in new tab
- Scroll horizontally if table is wide
- New listings are highlighted in light green

---

## Part 5: Customization (Optional, 15 minutes)

### Step 16: Change Search Criteria

Open `lib/utils.ts` and find the `filterListings` function:

**To change minimum bedrooms** (currently 3):
```typescript
if (listing.bedrooms < 3) return false;  // Change 3 to your desired number
```

**To change minimum bathrooms** (currently 2):
```typescript
if (listing.bathrooms < 2) return false;  // Change 2 to your desired number
```

**To change minimum square footage** (currently 2000):
```typescript
if (listing.sqft < 2000) return false;  // Change 2000 to your desired sqft
```

**To allow multi-story homes** (currently only 1 story):
```typescript
if (listing.stories !== 1) return false;  // Remove or modify this line
```

**To change search radius** (currently 100 miles):
```typescript
export const MAX_DISTANCE_MILES = 100;  // Change to desired radius
```

**After making changes**:
1. Save the file
2. The app will automatically reload (hot reload)
3. Click "Refresh Now" to see updated results

### Step 17: Change Target Location

In `lib/utils.ts`, find:
```typescript
export const TARGET_ZIP = '98092';
export const TARGET_LAT = 47.4829;
export const TARGET_LON = -122.2171;
```

**To search a different zip code**:
1. Update `TARGET_ZIP` to your desired zip code
2. Find the coordinates (latitude/longitude) for that zip code
   - Use [Google Maps](https://www.google.com/maps) - right-click location → coordinates
   - Or use a geocoding service
3. Update `TARGET_LAT` and `TARGET_LON`
4. Also update the location in `lib/api.ts` API call parameters

---

## Part 6: Testing & Verification (10 minutes)

### Step 18: Test with Mock Data

Before using real API, test with mock data:

1. In `lib/api.ts`, the `fetchListings()` function has mock data
2. Comment out your API call temporarily
3. Uncomment the mock data section
4. Save and refresh browser
5. You should see mock listings in the table

This verifies:
- ✅ Table displays correctly
- ✅ Filtering works
- ✅ UI is functional
- ✅ Notifications work (if new listings added)

### Step 19: Verify Filtering

Check that filters work:
1. Add a mock listing that doesn't meet criteria (e.g., 2 bedrooms)
2. It should NOT appear in the table
3. Add a listing that meets criteria
4. It SHOULD appear in the table

### Step 20: Test Notifications

1. Ensure notifications are allowed
2. Add a new mock listing to the array
3. Click "Refresh Now"
4. You should see:
   - Green banner saying "X new listing(s) found!"
   - Browser notification (if allowed)
   - New listing highlighted in green

---

## Part 7: Going Live (5 minutes)

### Step 21: Switch to Real API

1. In `lib/api.ts`, ensure your real API code is active
2. Remove or comment out mock data
3. Verify `.env.local` has correct API key
4. Save all files

### Step 22: Final Test

1. Click "Refresh Now"
2. Verify real listings appear
3. Check that filters are working
4. Confirm data looks correct

### Step 23: Set Optimal Polling Interval

**Recommendations**:
- **30 seconds**: Only if you have unlimited API calls
- **1 minute**: Good balance (recommended)
- **5 minutes**: Saves API quota, still timely
- **10 minutes**: Maximum efficiency, less frequent updates

**Consider**:
- Your API's rate limits
- How urgently you need updates
- API quota/cost

---

## Troubleshooting Common Issues

### Issue: "No listings showing"

**Check**:
1. Browser console (F12) for errors
2. API key is correct in `.env.local`
3. API endpoint URL is correct
4. API quota not exceeded
5. Network connection is working

**Solution**: Test API directly using curl or Postman first.

### Issue: "API errors in console"

**Common errors**:
- `401 Unauthorized`: Wrong API key
- `429 Too Many Requests`: Rate limit exceeded
- `500 Internal Server Error`: API server issue

**Solution**: 
- Verify API key
- Increase polling interval
- Check API provider status page

### Issue: "Notifications not working"

**Check**:
1. Browser notification permission is "Allow"
2. Browser supports notifications
3. Not in "Do Not Disturb" mode

**Solution**: Reset notification permission in browser settings.

### Issue: "Build fails"

**Check**:
1. All dependencies installed (`npm install`)
2. TypeScript errors (check console)
3. All files are present

**Solution**: 
```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

---

## Next Steps

Congratulations! You've completed the tutorial. Now you can:

1. **Customize further**: Adjust filters, styling, or add features
2. **Deploy**: Host on Vercel, Netlify, or your own server
3. **Monitor**: Leave it running to catch new listings
4. **Share**: Let others use your monitoring setup

### Additional Resources

- **Manual.md**: Complete reference guide
- **QUICKSTART.md**: Quick setup guide
- **README.md**: Project overview

---

## Quick Reference

**Start app**: `npm run dev`  
**Build app**: `npm run build`  
**API config**: `lib/api.ts`  
**Filters**: `lib/utils.ts`  
**Environment**: `.env.local`  
**Main page**: `app/page.tsx`

**Default settings**:
- Zip: 98092
- Radius: 100 miles
- Min beds: 3
- Min baths: 2
- Min sqft: 2000
- Stories: 1 (rambler)

---

**Happy House Hunting! 🏠**

