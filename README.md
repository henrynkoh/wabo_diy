# Home Search Monitor

A Next.js application that monitors homes for sale within 100 miles of zip code 98092 (Renton, WA) in real-time.

## Features

- **Real-time Monitoring**: Automatically checks for new listings at configurable intervals (30 seconds to 10 minutes)
- **Smart Filtering**: Only shows homes matching your criteria:
  - 3+ bedrooms
  - 2+ bathrooms
  - 2000+ square feet
  - Rambler (1 story) homes
  - Within 100 miles of zip code 98092
- **Comprehensive Table**: Displays all listing details including price, price/sqft, bedrooms, bathrooms, square footage, lot size, garage size, MLS number, and address
- **New Listing Alerts**: Notifies you when new listings appear (browser notifications)
- **Direct Links**: Click through to view full listing details

## Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Configure Real Estate API**

   The application needs a real estate API to fetch listings. You have several options:

   ### Option 1: RapidAPI Real Estate API
   
   Sign up at [RapidAPI](https://rapidapi.com/) and subscribe to a real estate API like:
   - Realty in US API
   - Zillow API (via RapidAPI)
   
   Then update `lib/api.ts` with your API key:
   ```typescript
   const response = await axios.get('YOUR_API_ENDPOINT', {
     headers: {
       'X-RapidAPI-Key': process.env.RAPIDAPI_KEY,
     }
   });
   ```

   Create a `.env.local` file:
   ```
   RAPIDAPI_KEY=your_api_key_here
   ```

   ### Option 2: Zillow API
   
   If you have direct access to Zillow API, update `lib/api.ts` accordingly.

   ### Option 3: MLS API
   
   If you have MLS access, integrate your MLS API in `lib/api.ts`.

3. **Update API Integration**

   Edit `lib/api.ts` and replace the `fetchListings()` function with your actual API implementation. The function should return an array of `HomeListing` objects with the following structure:

   ```typescript
   {
     id: string;
     price: number;
     pricePerSqft: number;
     bedrooms: number;
     bathrooms: number;
     sqft: number;
     lotSize: number;
     garageSize: number;
     mls: string;
     address: string;
     link: string;
     latitude: number;
     longitude: number;
     stories: number;
   }
   ```

4. **Run the Development Server**
   ```bash
   npm run dev
   ```

5. **Open Browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Usage

1. **Start Monitoring**: The app automatically starts monitoring when you open it
2. **Adjust Polling Interval**: Use the dropdown to change how often the app checks for new listings
3. **Pause/Resume**: Click the pause button to temporarily stop monitoring
4. **Manual Refresh**: Click "Refresh Now" to immediately check for new listings
5. **View Listings**: All matching listings are displayed in the table
6. **New Listing Alerts**: Browser notifications will appear when new listings are found (you'll need to allow notifications)

## Customization

### Change Search Criteria

Edit `lib/utils.ts` to modify:
- Target zip code and coordinates
- Maximum distance (currently 100 miles)
- Minimum bedrooms, bathrooms, square footage
- Home type (currently 1 story/rambler)

### Adjust Filtering

Modify the `filterListings()` function in `lib/utils.ts` to change filtering logic.

## Technologies Used

- Next.js 14 (App Router)
- React 18
- TypeScript
- Axios (for API calls)
- Geolib (for distance calculations)

## Notes

- The application uses browser notifications to alert you of new listings. Make sure to allow notifications when prompted.
- API rate limits may apply depending on your chosen real estate API provider.
- The app stores previous listings in memory to detect new ones. Refreshing the page will reset this.

## Troubleshooting

- **No listings showing**: Check that your API is properly configured and returning data
- **Notifications not working**: Ensure you've allowed browser notifications
- **API errors**: Verify your API key is correct and you haven't exceeded rate limits

