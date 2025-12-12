'use client';

import { Loader2 } from 'lucide-react';

export default function LoadingSpinner() {
  return (
    <div className="bg-white rounded-2xl shadow-lg border p-12 text-center">
      <div className="w-24 h-24 mx-auto mb-6 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full animate-pulse" />
        <div className="absolute inset-2 bg-white rounded-full flex items-center justify-center">
          <Loader2 className="w-10 h-10 text-blue-600 animate-spin" />
        </div>
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-2">
        Processing Your Document
      </h3>
      <p className="text-gray-600">Extracting critical information...</p>
    </div>
  );
}
