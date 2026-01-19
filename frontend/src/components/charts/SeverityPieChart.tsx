import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { ChartDataPoint } from '@/types/incident';

interface SeverityPieChartProps {
  data: ChartDataPoint[];
}

const COLORS = {
  Low: 'hsl(142 71% 45%)',
  Medium: 'hsl(38 92% 50%)',
  High: 'hsl(0 84% 60%)',
};

export function SeverityPieChart({ data }: SeverityPieChartProps) {
  return (
    <div className="glass-card p-6">
      <h3 className="font-display text-lg font-semibold text-foreground mb-4">
        Incidents by Severity
      </h3>
      <div className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={4}
              dataKey="value"
              nameKey="name"
            >
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[entry.name as keyof typeof COLORS] || 'hsl(var(--primary))'}
                  stroke="transparent"
                />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(222 47% 10%)',
                border: '1px solid hsl(217 33% 20%)',
                borderRadius: '8px',
                padding: '12px',
              }}
              itemStyle={{ color: 'hsl(210 40% 98%)' }}
            />
            <Legend
              verticalAlign="bottom"
              height={36}
              formatter={(value) => (
                <span style={{ color: 'hsl(210 40% 98%)' }}>{value}</span>
              )}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
