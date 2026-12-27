import React from 'react';

export function ShimmerCard() {
  return (
    <div className="bg-white rounded-3xl p-4 shadow-warm border border-blush/60 overflow-hidden">
      <div className="h-52 w-full rounded-2xl shimmer-surface mb-4" />
      <div className="h-4 w-2/3 rounded-full shimmer-surface mb-2" />
      <div className="h-3 w-full rounded-full shimmer-surface mb-4" />
      <div className="flex items-center justify-between">
        <div className="h-5 w-16 rounded-full shimmer-surface" />
        <div className="h-9 w-24 rounded-full shimmer-surface" />
      </div>
    </div>
  );
}

export function PageShimmer() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="h-12 w-72 rounded-2xl shimmer-surface" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <ShimmerCard />
        <ShimmerCard />
        <ShimmerCard />
      </div>
    </div>
  );
}
