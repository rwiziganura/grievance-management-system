import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'

interface StatusPieChartProps {
  data: {
    pending: number
    inProgress: number
    resolved: number
  }
}

const COLORS = {
  Pending: '#ef4444',
  'In Progress': '#f59e0b',
  Resolved: '#10b981'
}

export function StatusPieChart({ data }: StatusPieChartProps) {
  const chartData = [
    { name: 'Pending', value: data.pending },
    { name: 'In Progress', value: data.inProgress },
    { name: 'Resolved', value: data.resolved }
  ]

  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie
          data={chartData}
          cx="50%"
          cy="50%"
          labelLine={false}
          label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
          outerRadius={80}
          fill="#8884d8"
          dataKey="value"
        >
          {chartData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[entry.name as keyof typeof COLORS]} />
          ))}
        </Pie>
        <Tooltip />
      </PieChart>
    </ResponsiveContainer>
  )
}
