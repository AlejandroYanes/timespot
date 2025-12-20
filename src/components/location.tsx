'use client';

import React from 'react';
import { useLocation } from '../hooks/use-location';
import { cn } from '@/utils/ui';

export interface LocationDisplayProps {
  /**
   * Whether to show detailed location information (state, coordinates)
   */
  showDetails?: boolean;
  /**
   * Whether to show a refresh button
   */
  showRefreshButton?: boolean;
  /**
   * Custom className for styling
   */
  className?: string;
  /**
   * Callback fired when location is successfully retrieved
   */
  onLocationReceived?: (city: string, country: string) => void;
  /**
   * Callback fired when there's an error getting location
   */
  onLocationError?: (error: string) => void;
}

export function LocationDisplay({
  showDetails = false,
  showRefreshButton = true,
  className = '',
  onLocationReceived,
  onLocationError
}: LocationDisplayProps) {
  const { data, loading, error, refetch, isSupported } = useLocation();

  // Call callbacks when state changes
  React.useEffect(() => {
    if (data && onLocationReceived) {
      onLocationReceived(data.city, data.country);
    }
  }, [data, onLocationReceived]);

  React.useEffect(() => {
    if (error && onLocationError) {
      onLocationError(error.message);
    }
  }, [error, onLocationError]);

  if (!isSupported) {
    return (
      <div className={`p-4 bg-red-50 border border-red-200 rounded-lg ${className}`}>
        <div className="flex items-center">
          <svg className="w-5 h-5 text-red-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          <span className="text-red-700">Geolocation is not supported by your browser</span>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className={`p-4 bg-blue-50 border border-blue-200 rounded-lg ${className}`}>
        <div className="flex items-center">
          <svg className="animate-spin w-5 h-5 text-blue-500 mr-2" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <span className="text-blue-700">Getting your location...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={`p-4 bg-red-50 border border-red-200 rounded-lg ${className}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <svg className="w-5 h-5 text-red-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            <div>
              <span className="text-red-700 font-medium">Unable to get location</span>
              <p className="text-red-600 text-sm mt-1">{error.message}</p>
              {error.code === 1 && (
                <p className="text-red-600 text-xs mt-1">
                  Please enable location access in your browser settings and try again.
                </p>
              )}
            </div>
          </div>
          {showRefreshButton && (
            <button
              onClick={refetch}
              className="ml-4 px-3 py-1 bg-red-100 hover:bg-red-200 text-red-700 rounded text-sm transition-colors"
            >
              Try Again
            </button>
          )}
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className={`p-4 bg-gray-50 border border-gray-200 rounded-lg ${className}`}>
        <div className="flex items-center justify-between">
          <span className="text-gray-600">Location not available</span>
          {showRefreshButton && (
            <button
              onClick={refetch}
              className="px-3 py-1 bg-blue-500 hover:bg-blue-600 text-white rounded text-sm transition-colors"
            >
              Get Location
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={`p-4 bg-green-50 border border-green-200 rounded-lg ${className}`}>
      <div className="flex items-start justify-between">
        <div className="flex items-start">
          <svg className="w-5 h-5 text-green-500 mr-2 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
          </svg>
          <div>
            <div className="text-green-800 font-medium">
              {data.city}, {data.country}
              {data.countryCode && (
                <span className="ml-2 px-2 py-0.5 bg-green-100 text-green-700 rounded text-xs font-mono">
                  {data.countryCode}
                </span>
              )}
            </div>
            {showDetails && (
              <div className="mt-2 text-sm text-green-700 space-y-1">
                {data.state && (
                  <div>State/Region: {data.state}</div>
                )}
                <div className="font-mono">
                  {data.latitude.toFixed(6)}, {data.longitude.toFixed(6)}
                </div>
              </div>
            )}
          </div>
        </div>
        {showRefreshButton && (
          <button
            onClick={refetch}
            className="ml-4 p-1 text-green-600 hover:text-green-800 transition-colors"
            title="Refresh location"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}

/**
 * Simple location display component that just shows city and country
 */
export function SimpleLocationDisplay({ className }: { className?: string }) {
  const { data, loading, error } = useLocation();

  if (loading) return <span className={className}>Loading location...</span>;
  if (error || !data) return <span className={className}>Location unavailable</span>;

  return (
    <div className={cn('flex flex-col', className)}>
      <span className="font-bold text-4xl">{data.city}</span>
      <span className="font-semibold text-2xl  text-stone-500">{data.country}</span>
    </div>
  );
}
