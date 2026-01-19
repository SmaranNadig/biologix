import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip, Area, AreaChart } from 'recharts';
import { TimeSeriesDataPoint } from '@/types/incident';

interface TrendLineChartProps {
  data: TimeSeriesDataPoint[];
}

export function TrendLineChart({ data }: TrendLineChartProps) {
  return (
    <div className="glass-card p-6">
      <h3 className="font-display text-lg font-semibold text-foreground mb-4">
        Incident Trends Over Time
      </h3>
      <div className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(174 72% 50%)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="hsl(174 72% 50%)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis
              dataKey="date"
              tick={{ fill: 'hsl(215 20% 55%)', fontSize: 12 }}
              axisLine={{ stroke: 'hsl(217 33% 20%)' }}
              tickLine={{ stroke: 'hsl(217 33% 20%)' }}
            />
            <YAxis
              tick={{ fill: 'hsl(215 20% 55%)' }}
              axisLine={{ stroke: 'hsl(217 33% 20%)' }}
              tickLine={{ stroke: 'hsl(217 33% 20%)' }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(222 47% 10%)',
                border: '1px solid hsl(217 33% 20%)',
                borderRadius: '8px',
                padding: '12px',
              }}
              itemStyle={{ color: 'hsl(210 40% 98%)' }}
              labelStyle={{ color: 'hsl(215 20% 55%)' }}
            />
            <Area
              type="monotone"
              dataKey="count"
              stroke="hsl(174 72% 50%)"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorCount)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
