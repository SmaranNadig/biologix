import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, Cell } from 'recharts';
import { ChartDataPoint } from '@/types/incident';

interface RootCauseBarChartProps {
  data: ChartDataPoint[];
}

export function RootCauseBarChart({ data }: RootCauseBarChartProps) {
  return (
    <div className="glass-card p-6">
      <h3 className="font-display text-lg font-semibold text-foreground mb-4">
        Root Causes Distribution
      </h3>
      <div className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical" margin={{ left: 20, right: 20 }}>
            <XAxis
              type="number"
              tick={{ fill: 'hsl(215 20% 55%)' }}
              axisLine={{ stroke: 'hsl(217 33% 20%)' }}
            />
            <YAxis
              type="category"
              dataKey="name"
              tick={{ fill: 'hsl(215 20% 55%)', fontSize: 12 }}
              axisLine={{ stroke: 'hsl(217 33% 20%)' }}
              width={140}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(222 47% 10%)',
                border: '1px solid hsl(217 33% 20%)',
                borderRadius: '8px',
                padding: '12px',
              }}
              itemStyle={{ color: 'hsl(210 40% 98%)' }}
              cursor={{ fill: 'hsl(174 72% 50% / 0.1)' }}
            />
            <Bar dataKey="value" radius={[0, 4, 4, 0]}>
              {data.map((_, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={`hsl(174 72% ${50 - index * 5}%)`}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
