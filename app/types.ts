export interface Point {
  rank: number;
  type: 'task' | 'deadline' | 'meeting' | 'important_info';
  point: string;
  date: string | null;
  urgency: 'high' | 'medium' | 'low';
}

export interface Metadata {
  total_sentences: number;
  dates_found: number;
  processed_at: string;
}

export interface SummaryResult {
  top_5_points: Point[];
  overall_summary: string;
  metadata: Metadata;
}
