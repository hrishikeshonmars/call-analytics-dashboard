
import React from 'react';
import { RadialBarChart, RadialBar, Legend, Tooltip, ResponsiveContainer } from 'recharts';
import { SadPathDataPoint } from '../types';

interface SadPathChartProps {
  data: SadPathDataPoint[];
}

const SadPathChart: React.FC<SadPathChartProps> = ({ data }) => {
    const style = {
        top: '50%',
        right: 0,
        transform: 'translate(0, -50%)',
        lineHeight: '24px',
      };
      
  return (
    <div className="bg-white p-6 rounded-lg shadow-lg transition-shadow hover:shadow-xl h-96">
      <h2 className="text-xl font-semibold text-gray-700 mb-4">Sad Path Analysis</h2>
      <ResponsiveContainer width="100%" height="100%">
        <RadialBarChart 
            cx="50%" 
            cy="50%" 
            innerRadius="10%" 
            outerRadius="80%" 
            barSize={10} 
            data={data}
            startAngle={180}
            endAngle={-180}
        >
          <RadialBar
            background
            dataKey="value"
          />
          <Legend 
            iconSize={10} 
            layout="vertical" 
            verticalAlign="middle" 
            wrapperStyle={style} 
          />
          <Tooltip />
        </RadialBarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SadPathChart;
   