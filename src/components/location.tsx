'use client';

import React from 'react';
import { useCurrentLocation } from '../hooks/use-location';
import { cn } from '@/utils/ui';
import { Button } from '@/ui/button';
import { CircleQuestionMarkIcon } from 'lucide-react';

export function CurrentLocation({ className }: { className?: string }) {
  const { data, loading, error, permission, refetch } = useCurrentLocation();

  if (loading) return <span className={cn('h-18 content-end', className)}>Loading location...</span>;

  if (!data) {
    if (permission === 'prompt') {
      return (
        <div className="flex flex-col gap-1 p-3 border border-stone-600 rounded-md md:max-w-1/3">
          <span className="font-semibold">Location</span>
          <div className="flex gap-4">
            <span className="text-sm text-stone-600">This website needs to access location data to provide the best experience</span>
            <Button variant="black" onClick={refetch}>Grant</Button>
          </div>
        </div>
      );
    }

    return (
      <span className={cn('h-18 content-end', className)} title={error ?? 'Current location'}>
        Location unavailable
        <CircleQuestionMarkIcon className="size-4 ml-2 text-stone-600" />
      </span>
    );
  }

  return (
    <div className={cn('flex flex-col', className)}>
      <span className="font-bold text-4xl">{data.city}</span>
      <span className="font-semibold text-2xl  text-stone-400">{data.country}</span>
    </div>
  );
}
