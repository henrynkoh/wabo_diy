# Home Search Monitor - Complete Manual

## Table of Contents
1. [Introduction](#introduction)
2. [System Requirements](#system-requirements)
3. [Installation Guide](#installation-guide)
4. [Configuration](#configuration)
5. [Features Overview](#features-overview)
6. [Detailed Usage](#detailed-usage)
7. [API Integration](#api-integration)
8. [Customization](#customization)
9. [Troubleshooting](#troubleshooting)
10. [Advanced Features](#advanced-features)
11. [Best Practices](#best-practices)
12. [FAQ](#faq)

---

## Introduction

Home Search Monitor is a real-time web application built with Next.js that continuously monitors real estate listings within a specified radius of zip code 98092 (Renton, WA). The application automatically filters listings based on your specific criteria and alerts you instantly when new matching properties become available.

### Key Benefits
- **Instant Notifications**: Never miss a new listing that matches your criteria
- **Automated Monitoring**: Runs 24/7 without manual intervention
- **Precise Filtering**: Only shows properties that meet your exact requirements
- **Real-time Updates**: Configurable polling intervals from 30 seconds to 10 minutes
- **Comprehensive Data**: All property details in one convenient table

---

## System Requirements

### Minimum Requirements
- **Node.js**: Version 18.0 or higher
- **npm**: Version 9.0 or higher (or yarn/pnpm equivalent)
- **Operating System**: Windows 10+, macOS 10.15+, or Linux
- **Browser**: Chrome 90+, Firefox 88+, Safari 14+, or Edge 90+
- **Internet Connection**: Stable connection for API calls and real-time updates

### Recommended Requirements
- **Node.js**: Version 20.0 or higher
- **RAM**: 4GB or more
- **Storage**: 500MB free space
- **API Access**: Valid real estate API subscription (RapidAPI, Zillow, or MLS)

---

## Installation Guide

### Step 1: Clone or Download the Project

If you have the project files, navigate to the project directory:
```bash
cd AFHpotential
```

### Step 2: Install Dependencies

Install all required packages:
```bash
npm install
```

This will install:
- Next.js 14
- React 18
- TypeScript
- Axios (HTTP client)
- Geolib (geographic calculations)
- All development dependencies

### Step 3: Verify Installation

Check that all dependencies installed correctly:
```bash
npm list --depth=0
```

You should see all packages listed without errors.

### Step 4: Build the Project (Optional)

Test that the project builds successfully:
```bash
npm run build
```

If the build succeeds, you're ready to configure the API.

---

## Configuration

### Environment Variables

Create a `.env.local` file in the root directory:

```env
# Real Estate API Configuration
RAPIDAPI_KEY=your_api_key_here

# Optional: Custom API endpoints
# API_BASE_URL=https://api.example.com
# API_TIMEOUT=30000
```

**Important**: Never commit `.env.local` to version control. It's already in `.gitignore`.

### API Key Setup

#### Option 1: RapidAPI
1. Sign up at [rapidapi.com](https://rapidapi.com)
2. Search for "Real Estate" or "Zillow" APIs
3. Subscribe to a plan (many have free tiers)
4. Copy your API key from the dashboard
5. Add it to `.env.local` as `RAPIDAPI_KEY`

#### Option 2: Direct API Access
If you have direct API access (MLS, Zillow Partner, etc.):
1. Obtain your API credentials
2. Update `lib/api.ts` with your authentication method
3. Modify the API endpoint URLs as needed

### API Integration Code

Edit `lib/api.ts` and replace the `fetchListings()` function with your API implementation. See the [API Integration](#api-integration) section for detailed examples.

---

## Features Overview

### 1. Real-Time Monitoring
- Automatic background polling
- Configurable update intervals
- No page refresh required
- Browser tab can run in background

### 2. Smart Filtering
The application automatically filters listings based on:
- **Location**: Within 100 miles of zip 98092
- **Bedrooms**: 3 or more
- **Bathrooms**: 2 or more
- **Square Footage**: 2000 or more
- **Home Type**: Single-story (Rambler) only

### 3. Comprehensive Display
Each listing shows:
- Sequential number
- Price and price per square foot
- Bedroom and bathroom count
- Total square footage
- Lot size
- Garage size (square feet)
- MLS number
- Full address
- Direct link to listing

### 4. New Listing Detection
- Compares current listings with previous results
- Highlights new listings in green
- Sends browser notifications
- Logs new listings to console

### 5. User Controls
- Pause/Resume monitoring
- Manual refresh button
- Adjustable polling interval
- Real-time status display

---

## Detailed Usage

### Starting the Application

1. **Development Mode**:
   ```bash
   npm run dev
   ```
   Opens at `http://localhost:3000`

2. **Production Mode**:
   ```bash
   npm run build
   npm start
   ```
   Opens at `http://localhost:3000` (or your configured port)

### Using the Interface

#### Initial Setup
1. Open the application in your browser
2. Allow browser notifications when prompted
3. The app automatically starts monitoring

#### Monitoring Controls

**Pause/Resume Button**
- Click to temporarily stop monitoring
- Useful when you don't want to check for updates
- Click again to resume

**Refresh Now Button**
- Immediately fetches latest listings
- Useful for manual checks
- Doesn't affect automatic polling

**Polling Interval Dropdown**
- Select how often to check for new listings:
  - 30 seconds: Most frequent, uses more API calls
  - 1 minute: Balanced option (recommended)
  - 5 minutes: Less frequent, saves API quota
  - 10 minutes: Least frequent, maximum efficiency

#### Viewing Listings

**Table Features**:
- Scroll horizontally if table is wide
- Click "View" link to open listing in new tab
- New listings are highlighted in light green
- All data is sortable by column (future feature)

**Understanding the Data**:
- **Price**: Total listing price
- **Price/Sqft**: Calculated value per square foot
- **Beds/Baths**: Number of bedrooms and bathrooms
- **Sqft**: Total living area
- **Lot Size**: Property lot size in square feet
- **Garage Size**: Garage area in square feet
- **MLS**: Multiple Listing Service number
- **Address**: Full property address

#### Notifications

**Browser Notifications**:
- Appears when new listings are found
- Shows count of new listings
- Click notification to focus browser tab
- Requires notification permission

**In-App Alerts**:
- Green banner appears when new listings detected
- Shows number of new listings
- Automatically appears at top of table

---

## API Integration

### Understanding the Data Structure

The application expects listings in this format:

```typescript
interface HomeListing {
  id: string;              // Unique identifier
  price: number;           // Listing price
  pricePerSqft: number;    // Price per square foot
  bedrooms: number;        // Number of bedrooms
  bathrooms: number;       // Number of bathrooms
  sqft: number;           // Square footage
  lotSize: number;        // Lot size in sqft
  garageSize: number;     // Garage size in sqft
  mls: string;            // MLS number
  address: string;        // Full address
  link: string;           // URL to listing
  latitude: number;       // Latitude coordinate
  longitude: number;      // Longitude coordinate
  stories: number;        // Number of stories (1 for rambler)
  listingDate?: string;   // Optional listing date
}
```

### Example API Integration

#### RapidAPI Real Estate API

```typescript
export async function fetchListings(): Promise<HomeListing[]> {
  try {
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
          'X-RapidAPI-Key': process.env.RAPIDAPI_KEY!,
          'X-RapidAPI-Host': 'realty-in-us.p.rapidapi.com',
        },
      }
    );

    // Transform API response to HomeListing format
    const listings: HomeListing[] = response.data.properties.map((prop: any) => ({
      id: prop.property_id,
      price: prop.price,
      pricePerSqft: Math.round(prop.price / (prop.building_size?.size || 1)),
      bedrooms: prop.beds,
      bathrooms: prop.baths,
      sqft: prop.building_size?.size || 0,
      lotSize: prop.lot_size?.size || 0,
      garageSize: prop.garage || 0,
      mls: prop.mls_id || 'N/A',
      address: `${prop.address?.line}, ${prop.address?.city}, ${prop.address?.state_code} ${prop.address?.postal_code}`,
      link: prop.rdc_web_url || '#',
      latitude: prop.address?.coordinate?.lat || 0,
      longitude: prop.address?.coordinate?.lon || 0,
      stories: prop.stories || 1,
      listingDate: prop.list_date,
    }));

    return filterListings(listings);
  } catch (error) {
    console.error('Error fetching listings:', error);
    return [];
  }
}
```

### Handling API Errors

The application includes error handling:
- Network errors are caught and logged
- Invalid API responses return empty array
- User sees error message in UI
- Monitoring continues after errors

### API Rate Limits

**Best Practices**:
- Use polling intervals of 1 minute or longer
- Monitor your API quota usage
- Implement exponential backoff for errors
- Cache responses when possible

---

## Customization

### Changing Search Criteria

Edit `lib/utils.ts`:

```typescript
// Change target zip code
export const TARGET_ZIP = '98092';
export const TARGET_LAT = 47.4829;  // Update coordinates
export const TARGET_LON = -122.2171;

// Change search radius
export const MAX_DISTANCE_MILES = 100;  // Change to desired radius

// Modify filterListings() function
export function filterListings(listings: HomeListing[]): HomeListing[] {
  return listings.filter(listing => {
    if (listing.bedrooms < 3) return false;      // Change minimum bedrooms
    if (listing.bathrooms < 2) return false;      // Change minimum bathrooms
    if (listing.sqft < 2000) return false;        // Change minimum sqft
    if (listing.stories !== 1) return false;      // Change story requirement
    
    const distance = calculateDistance(listing.latitude, listing.longitude);
    if (distance > MAX_DISTANCE_MILES) return false;
    
    return true;
  });
}
```

### Styling Customization

Edit `app/globals.css` for global styles, or modify component styles in:
- `app/page.tsx` - Main page styles
- `components/HomeTable.tsx` - Table styles

### Adding New Columns

1. Update `HomeListing` interface in `lib/utils.ts`
2. Add column header in `components/HomeTable.tsx`
3. Add data cell in table body
4. Update API transformation to include new field

---

## Troubleshooting

### No Listings Appearing

**Possible Causes**:
1. API not configured correctly
2. API key invalid or expired
3. No listings match criteria
4. API rate limit exceeded

**Solutions**:
- Check browser console for errors
- Verify API key in `.env.local`
- Test API endpoint directly
- Check API quota/limits
- Temporarily relax filters to test

### Notifications Not Working

**Possible Causes**:
1. Browser notifications blocked
2. Permission not granted
3. Browser doesn't support notifications

**Solutions**:
- Check browser notification settings
- Click lock icon in address bar → Permissions → Notifications
- Allow notifications when prompted
- Try different browser

### API Errors

**Common Errors**:
- `401 Unauthorized`: Invalid API key
- `429 Too Many Requests`: Rate limit exceeded
- `500 Internal Server Error`: API server issue

**Solutions**:
- Verify API key is correct
- Increase polling interval
- Check API provider status
- Contact API support

### Build Errors

**TypeScript Errors**:
```bash
npm run build
```
Fix any TypeScript errors shown.

**Missing Dependencies**:
```bash
npm install
```

### Performance Issues

**Slow Loading**:
- Reduce polling frequency
- Optimize API queries
- Check network connection
- Reduce number of listings fetched

---

## Advanced Features

### Persistent Storage (Future Enhancement)

To save listings between sessions:
1. Implement local storage or database
2. Store previous listings on page load
3. Compare on each update
4. Persist new listings

### Email Notifications (Future Enhancement)

Add email alerts:
1. Integrate email service (SendGrid, Mailgun)
2. Store user email preferences
3. Send email on new listings
4. Include listing details in email

### Multiple Search Areas

Support multiple zip codes:
1. Create array of target locations
2. Fetch listings for each
3. Combine and deduplicate
4. Display with location tags

---

## Best Practices

### API Usage
- Use appropriate polling intervals (1-5 minutes recommended)
- Monitor API quota usage
- Implement error handling
- Cache responses when possible

### Performance
- Don't poll too frequently (wastes API calls)
- Close browser tab when not needed
- Use production build for better performance

### Security
- Never commit API keys to version control
- Use environment variables for secrets
- Validate API responses
- Sanitize user inputs (if adding user features)

### Maintenance
- Regularly update dependencies
- Monitor API changes
- Test after API updates
- Keep backups of working configurations

---

## FAQ

**Q: How accurate is the distance calculation?**
A: Uses the Haversine formula, accurate to within a few meters for typical distances.

**Q: Can I search multiple zip codes?**
A: Currently supports one zip code. See Advanced Features for multi-location setup.

**Q: Will this work on mobile?**
A: Yes, the web app works on mobile browsers, but desktop is recommended for best experience.

**Q: How much does the API cost?**
A: Depends on your API provider. Many have free tiers with limited requests.

**Q: Can I export the listings?**
A: Not currently, but you can copy data from the table. Export feature can be added.

**Q: What happens if I close the browser?**
A: Monitoring stops. For 24/7 monitoring, keep browser open or deploy to a server.

**Q: Are listings updated in real-time?**
A: Yes, based on your polling interval. The app checks the API at your set interval.

**Q: Can I change the filters?**
A: Yes, edit `lib/utils.ts` to modify filtering criteria.

**Q: Does this work with all real estate APIs?**
A: Works with any API that can provide listing data. You need to adapt the transformation code.

**Q: Is my data stored anywhere?**
A: No, listings are only stored in browser memory. Refreshing clears the data.

---

## Support

For issues, questions, or contributions:
1. Check this manual first
2. Review the README.md
3. Check browser console for errors
4. Verify API configuration
5. Test with mock data first

---

**Version**: 1.0.0  
**Last Updated**: 2024  
**License**: See LICENSE file

