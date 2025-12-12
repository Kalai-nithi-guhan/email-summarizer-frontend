// components/SummaryDisplay.tsx

'use client';

import { CheckCircle, Clock, Calendar, AlertCircle } from 'lucide-react';
import { SummaryResult, Point } from '@/app/types';

interface SummaryDisplayProps {
  result: SummaryResult;
}

export default function SummaryDisplay({ result }: SummaryDisplayProps) {
  const getTypeIcon = (type: Point['type']) => {
    switch (type) {
      case 'task':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'deadline':
        return <Clock className="w-5 h-5 text-red-600" />;
      case 'meeting':
        return <Calendar className="w-5 h-5 text-blue-600" />;
      default:
        return <AlertCircle className="w-5 h-5 text-yellow-600" />;
    }
  };

  const getTypeColor = (type: Point['type']) => {
    switch (type) {
      case 'task':
        return 'bg-green-50 border-green-200';
      case 'deadline':
        return 'bg-red-50 border-red-200';
      case 'meeting':
        return 'bg-blue-50 border-blue-200';
      default:
        return 'bg-yellow-50 border-yellow-200';
    }
  };

  const getTypeTextColor = (type: Point['type']) => {
    switch (type) {
      case 'task':
        return 'text-green-800';
      case 'deadline':
        return 'text-red-800';
      case 'meeting':
        return 'text-blue-800';
      default:
        return 'text-yellow-800';
    }
  };

  const getUrgencyBadge = (urgency: Point['urgency']) => {
    const colors = {
      high: 'bg-red-500 text-white',
      medium: 'bg-yellow-500 text-white',
      low: 'bg-green-500 text-white',
    };

    return (
      <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase tracking-wide ${colors[urgency]}`}>
        {urgency}
      </span>
    );
  };

  const formatType = (type: Point['type']) => {
    return type.replace('_', ' ').replace(/\b\w/g, (l) => l.toUpperCase());
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 text-white">
        <h2 className="text-2xl font-bold mb-2">📊 Analysis Results</h2>
        <p className="text-blue-100">{result.overall_summary}</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 p-6 bg-gray-50 border-b">
        <div>
          <p className="text-sm text-gray-600 mb-1">Total Sentences</p>
          <p className="text-2xl font-bold text-gray-900">{result.metadata.total_sentences}</p>
        </div>
        <div>
          <p className="text-sm text-gray-600 mb-1">Dates Found</p>
          <p className="text-2xl font-bold text-gray-900">{result.metadata.dates_found}</p>
        </div>
      </div>

      {/* Points */}
      <div className="p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4">
          Top 5 Critical Points
        </h3>
        
        <div className="space-y-4">
          {result.top_5_points.map((point) => (
            <div
              key={point.rank}
              className={`border-2 rounded-xl p-5 transition-all duration-200 hover:shadow-md ${getTypeColor(point.type)}`}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center font-bold text-gray-900">
                    {point.rank}
                  </div>
                  <div className="flex items-center gap-2">
                    {getTypeIcon(point.type)}
                    <span className={`text-sm font-semibold ${getTypeTextColor(point.type)}`}>
                      {formatType(point.type)}
                    </span>
                  </div>
                </div>
                {getUrgencyBadge(point.urgency)}
              </div>

              {/* Content */}
              <p className="text-gray-800 leading-relaxed mb-3 ml-11">
                {point.point}
              </p>

              {/* Date */}
              {point.date && (
                <div className="ml-11 flex items-center gap-2 text-sm">
                  <Calendar className="w-4 h-4 text-gray-500" />
                  <span className="text-gray-700 font-medium">{point.date}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="bg-gray-50 px-6 py-4 border-t">
        <div className="flex items-center justify-between text-sm text-gray-600">
          <span>Processed at: {new Date(result.metadata.processed_at).toLocaleString()}</span>
          <span className="flex items-center gap-1">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            Complete
          </span>
        </div>
      </div>
    </div>
  );
}