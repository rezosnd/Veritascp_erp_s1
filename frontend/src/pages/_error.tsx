// Custom error page for Next.js pages directory fallback (if needed)
import React from 'react';
import type { NextPageContext } from 'next';

type ErrorPageProps = {
  statusCode: number;
};

function Error({ statusCode }: ErrorPageProps) {
  return (
    <div style={{ padding: 40, textAlign: 'center' }}>
      <h1>{statusCode ? `An error ${statusCode} occurred` : 'An error occurred'}</h1>
      <p>Sorry, something went wrong.</p>
    </div>
  );
}

Error.getInitialProps = ({ res, err }: NextPageContext) => {
  const statusCode = res ? res.statusCode : err ? err.statusCode : 404;
  return { statusCode };
};

export default Error;
