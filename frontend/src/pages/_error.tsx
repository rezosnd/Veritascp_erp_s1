// Custom error page for Next.js pages directory fallback (if needed)
import React from 'react';

function Error({ statusCode }) {
  return (
    <div style={{ padding: 40, textAlign: 'center' }}>
      <h1>{statusCode ? `An error ${statusCode} occurred` : 'An error occurred'}</h1>
      <p>Sorry, something went wrong.</p>
    </div>
  );
}

Error.getInitialProps = ({ res, err }) => {
  const statusCode = res ? res.statusCode : err ? err.statusCode : 404;
  return { statusCode };
};

export default Error;
