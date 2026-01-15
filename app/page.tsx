'use client';

import { useEffect, useState, useCallback } from 'react';
import HomeTable from '@/components/HomeTable';
import { HomeListing } from '@/lib/utils';

export default function Home() {
  const [listings, setListings] = useState<HomeListing[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);
  const [isPolling, setIsPolling] = useState(true);
  const [pollInterval, setPollInterval] = useState(60000); // 60 seconds default

  const fetchListings = useCallback(async () => {
    try {
      const response = await fetch('/api/listings');
      if (!response.ok) {
        throw new Error('Failed to fetch listings');
      }
      const data = await response.json();
      setListings(data.listings || []);
      setLastUpdate(new Date());
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
      console.error('Error fetching listings:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // Initial fetch
    fetchListings();

    // Request notification permission
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }
  }, [fetchListings]);

  useEffect(() => {
    if (!isPolling) return;

    const interval = setInterval(() => {
      fetchListings();
    }, pollInterval);

    return () => clearInterval(interval);
  }, [isPolling, pollInterval, fetchListings]);

  const handleNewListings = useCallback((newListings: HomeListing[]) => {
    console.log('New listings detected:', newListings);
  }, []);

  return (
    <main
      style={{
        minHeight: '100vh',
        padding: '2rem',
        maxWidth: '1400px',
        margin: '0 auto',
      }}
    >
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>
          Home Search Monitor
        </h1>
        <p style={{ color: '#666', marginBottom: '1rem' }}>
          Monitoring homes for sale within 100 miles of zip code 98092 (Renton, WA)
        </p>
        <div style={{ marginBottom: '1rem' }}>
          <p style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>
            <strong>Filters:</strong> 3+ bedrooms, 2+ bathrooms, 2000+ sqft, Rambler (1 story)
          </p>
        </div>

        <div
          style={{
            display: 'flex',
            gap: '1rem',
            alignItems: 'center',
            flexWrap: 'wrap',
            marginBottom: '1rem',
          }}
        >
          <button
            onClick={() => {
              setIsPolling(!isPolling);
            }}
            style={{
              padding: '0.5rem 1rem',
              backgroundColor: isPolling ? '#dc3545' : '#28a745',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontWeight: '600',
            }}
          >
            {isPolling ? '⏸ Pause Monitoring' : '▶ Resume Monitoring'}
          </button>

          <button
            onClick={fetchListings}
            style={{
              padding: '0.5rem 1rem',
              backgroundColor: '#007bff',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontWeight: '600',
            }}
          >
            🔄 Refresh Now
          </button>

          <select
            value={pollInterval}
            onChange={(e) => setPollInterval(Number(e.target.value))}
            style={{
              padding: '0.5rem',
              borderRadius: '4px',
              border: '1px solid #ccc',
            }}
          >
            <option value={30000}>Check every 30 seconds</option>
            <option value={60000}>Check every 1 minute</option>
            <option value={300000}>Check every 5 minutes</option>
            <option value={600000}>Check every 10 minutes</option>
          </select>

          {lastUpdate && (
            <span style={{ color: '#666', fontSize: '0.9rem' }}>
              Last updated: {lastUpdate.toLocaleTimeString()}
            </span>
          )}

          <span style={{ color: '#666', fontSize: '0.9rem' }}>
            Total listings: <strong>{listings.length}</strong>
          </span>
        </div>

        {isPolling && (
          <div
            style={{
              padding: '0.5rem',
              backgroundColor: '#e7f3ff',
              borderRadius: '4px',
              fontSize: '0.9rem',
              color: '#0066cc',
            }}
          >
            🔍 Monitoring active - Checking for new listings every{' '}
            {pollInterval / 1000} seconds
          </div>
        )}
      </div>

      {loading && (
        <div style={{ textAlign: 'center', padding: '2rem' }}>
          <p>Loading listings...</p>
        </div>
      )}

      {error && (
        <div
          style={{
            padding: '1rem',
            backgroundColor: '#f8d7da',
            color: '#721c24',
            borderRadius: '4px',
            marginBottom: '1rem',
          }}
        >
          <strong>Error:</strong> {error}
          <p style={{ marginTop: '0.5rem', fontSize: '0.9rem' }}>
            Make sure your API is configured correctly. Check the README for setup instructions.
          </p>
        </div>
      )}

      {!loading && !error && <HomeTable listings={listings} onNewListings={handleNewListings} />}
    </main>
  );
}

