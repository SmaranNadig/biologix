import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, Cell } from 'recharts';
import { TopicInfo } from '@/types/incident';

interface TopicDistributionChartProps {
  data: TopicInfo[];
}

export function TopicDistributionChart({ data }: TopicDistributionChartProps) {
  const filteredData = data.filter(d => d.Topic !== -1).slice(0, 10);

  return (
    <div className="glass-card p-6">
      <h3 className="font-display text-lg font-semibold text-foreground mb-4">
        Top 10 Topics by Document Count
      </h3>
      <div className="h-[350px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={filteredData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <XAxis
              dataKey="Topic"
              tick={{ fill: 'hsl(215 20% 55%)' }}
              axisLine={{ stroke: 'hsl(217 33% 20%)' }}
              tickFormatter={(value) => `Topic ${value}`}
            />
            <YAxis
              tick={{ fill: 'hsl(215 20% 55%)' }}
              axisLine={{ stroke: 'hsl(217 33% 20%)' }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(222 47% 10%)',
                border: '1px solid hsl(217 33% 20%)',
                borderRadius: '8px',
                padding: '12px',
              }}
              itemStyle={{ color: 'hsl(210 40% 98%)' }}
              formatter={(value: number) => [`${value} incidents`, 'Count']}
              labelFormatter={(label) => `Topic ${label}`}
            />
            <Bar dataKey="Count" radius={[4, 4, 0, 0]}>
              {filteredData.map((_, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={`hsl(${174 + index * 8} 72% 50%)`}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
