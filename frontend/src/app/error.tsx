// Custom error page for Next.js App Router
'use client';

import React from 'react';

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div style={{ padding: 40, textAlign: 'center' }}>
      <h1>Something went wrong</h1>
      <p>{error?.message || 'An unexpected error occurred.'}</p>
      <button onClick={() => reset()} style={{ marginTop: 20, padding: '8px 16px' }}>
        Try again
      </button>
    </div>
  );
}
