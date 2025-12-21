'use client';

import React from 'react';
import { useCurrentLocation } from '../hooks/use-location';
import { cn } from '@/utils/ui';

export function CurrentLocation({ className }: { className?: string }) {
  const { data, loading } = useCurrentLocation();

  if (loading) return <span className={cn('h-18 content-end', className)}>Loading location...</span>;
  if (!data) return <span className={cn('h-18 content-end', className)}>Location unavailable</span>;

  return (
    <div className={cn('flex flex-col', className)}>
      <span className="font-bold text-4xl">{data.city}</span>
      <span className="font-semibold text-2xl  text-stone-400">{data.country}</span>
    </div>
  );
}
