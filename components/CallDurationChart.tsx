
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { CallDurationDataPoint } from '../types';

const data: CallDurationDataPoint[] = [
  { name: 'Mon', duration: 120 },
  { name: 'Tue', duration: 180 },
  { name: 'Wed', duration: 200 },
  { name: 'Thu', duration: 150 },
  { name: 'Fri', duration: 220 },
  { name: 'Sat', duration: 90 },
  { name: 'Sun', duration: 130 },
];

const CallDurationChart: React.FC = () => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-lg transition-shadow hover:shadow-xl h-96">
      <h2 className="text-xl font-semibold text-gray-700 mb-4">Call Duration Analysis (Avg seconds)</h2>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 20 }}>
          <defs>
            <linearGradient id="colorDuration" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#8884d8" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Area type="monotone" dataKey="duration" stroke="#8884d8" fillOpacity={1} fill="url(#colorDuration)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CallDurationChart;
   