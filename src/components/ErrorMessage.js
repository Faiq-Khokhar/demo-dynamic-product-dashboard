import React from 'react';

const ErrorMessage = ({ error }) => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="glass rounded-xl p-8 text-center">
      <div className="text-red-500 font-semibold">Error: {error}</div>
    </div>
  </div>
);

export default ErrorMessage;