'use client';

import { HomeListing, formatPrice, formatNumber } from '@/lib/utils';
import { useEffect, useState } from 'react';

interface HomeTableProps {
  listings: HomeListing[];
  onNewListings?: (newListings: HomeListing[]) => void;
}

export default function HomeTable({ listings, onNewListings }: HomeTableProps) {
  const [previousListings, setPreviousListings] = useState<HomeListing[]>([]);
  const [newListings, setNewListings] = useState<HomeListing[]>([]);

  useEffect(() => {
    if (previousListings.length > 0) {
      const newOnes = listings.filter(
        listing => !previousListings.some(prev => prev.id === listing.id)
      );
      if (newOnes.length > 0) {
        setNewListings(newOnes);
        if (onNewListings) {
          onNewListings(newOnes);
        }
        // Show notification
        if ('Notification' in window && Notification.permission === 'granted') {
          new Notification(`New ${newOnes.length} listing(s) found!`, {
            body: `Found ${newOnes.length} new home listing(s) matching your criteria.`,
            icon: '/icon.png',
          });
        }
      }
    }
    setPreviousListings(listings);
  }, [listings, previousListings, onNewListings]);

  if (listings.length === 0) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <p>No listings found matching your criteria.</p>
        <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: '#666' }}>
          Make sure your API is configured correctly.
        </p>
      </div>
    );
  }

  return (
    <div style={{ overflowX: 'auto', marginTop: '2rem' }}>
      {newListings.length > 0 && (
        <div
          style={{
            backgroundColor: '#4CAF50',
            color: 'white',
            padding: '1rem',
            marginBottom: '1rem',
            borderRadius: '4px',
          }}
        >
          🎉 {newListings.length} new listing(s) found!
        </div>
      )}
      <table
        style={{
          width: '100%',
          borderCollapse: 'collapse',
          backgroundColor: 'white',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        }}
      >
        <thead>
          <tr style={{ backgroundColor: '#f8f9fa', borderBottom: '2px solid #dee2e6' }}>
            <th style={{ padding: '12px', textAlign: 'left', fontWeight: '600' }}>#</th>
            <th style={{ padding: '12px', textAlign: 'left', fontWeight: '600' }}>Price</th>
            <th style={{ padding: '12px', textAlign: 'left', fontWeight: '600' }}>Price/Sqft</th>
            <th style={{ padding: '12px', textAlign: 'left', fontWeight: '600' }}>Beds</th>
            <th style={{ padding: '12px', textAlign: 'left', fontWeight: '600' }}>Baths</th>
            <th style={{ padding: '12px', textAlign: 'left', fontWeight: '600' }}>Sqft</th>
            <th style={{ padding: '12px', textAlign: 'left', fontWeight: '600' }}>Lot Size</th>
            <th style={{ padding: '12px', textAlign: 'left', fontWeight: '600' }}>Garage (Sqft)</th>
            <th style={{ padding: '12px', textAlign: 'left', fontWeight: '600' }}>MLS</th>
            <th style={{ padding: '12px', textAlign: 'left', fontWeight: '600' }}>Address</th>
            <th style={{ padding: '12px', textAlign: 'left', fontWeight: '600' }}>Link</th>
          </tr>
        </thead>
        <tbody>
          {listings.map((listing, index) => {
            const isNew = newListings.some(nl => nl.id === listing.id);
            return (
              <tr
                key={listing.id}
                style={{
                  borderBottom: '1px solid #dee2e6',
                  backgroundColor: isNew ? '#e8f5e9' : 'white',
                }}
              >
                <td style={{ padding: '12px' }}>{index + 1}</td>
                <td style={{ padding: '12px', fontWeight: '600' }}>
                  {formatPrice(listing.price)}
                </td>
                <td style={{ padding: '12px' }}>
                  {formatPrice(listing.pricePerSqft)}
                </td>
                <td style={{ padding: '12px' }}>{listing.bedrooms}</td>
                <td style={{ padding: '12px' }}>{listing.bathrooms}</td>
                <td style={{ padding: '12px' }}>{formatNumber(listing.sqft)}</td>
                <td style={{ padding: '12px' }}>
                  {listing.lotSize ? formatNumber(listing.lotSize) : 'N/A'}
                </td>
                <td style={{ padding: '12px' }}>
                  {listing.garageSize ? formatNumber(listing.garageSize) : 'N/A'}
                </td>
                <td style={{ padding: '12px' }}>{listing.mls}</td>
                <td style={{ padding: '12px' }}>{listing.address}</td>
                <td style={{ padding: '12px' }}>
                  <a
                    href={listing.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      color: '#0066cc',
                      textDecoration: 'underline',
                    }}
                  >
                    View
                  </a>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

