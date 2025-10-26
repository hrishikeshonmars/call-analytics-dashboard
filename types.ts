
export interface CallDurationDataPoint {
  name: string;
  duration: number;
}

export interface SadPathDataPoint {
  name: string;
  value: number;
  fill: string;
}

export interface SupabaseChartData {
    email: string;
    sad_path_data: SadPathDataPoint[];
}
   