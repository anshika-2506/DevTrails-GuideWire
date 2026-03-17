import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";

const pieColors = ["#4deeea", "#ffd166", "#ff7a59", "#bed6ff"];

export function EarningsChart({ data }: { data: Array<Record<string, string | number>> }) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <AreaChart data={data}>
        <defs>
          <linearGradient id="earningsFill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#4deeea" stopOpacity={0.7} />
            <stop offset="100%" stopColor="#4deeea" stopOpacity={0.02} />
          </linearGradient>
        </defs>
        <CartesianGrid stroke="rgba(255,255,255,0.08)" vertical={false} />
        <XAxis dataKey="label" stroke="#bed6ff" />
        <YAxis stroke="#bed6ff" />
        <Tooltip contentStyle={{ background: "#081221", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 16 }} />
        <Area type="monotone" dataKey="earnings" stroke="#4deeea" fill="url(#earningsFill)" strokeWidth={3} />
        <Area type="monotone" dataKey="protected" stroke="#ffd166" fillOpacity={0} strokeWidth={3} />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function ExposureChart({ data }: { data: Array<Record<string, string | number>> }) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={data}>
        <CartesianGrid stroke="rgba(255,255,255,0.08)" vertical={false} />
        <XAxis dataKey="city" stroke="#bed6ff" />
        <YAxis stroke="#bed6ff" />
        <Tooltip contentStyle={{ background: "#081221", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 16 }} />
        <Bar dataKey="users" fill="#4deeea" radius={[16, 16, 0, 0]} />
        <Bar dataKey="risk" fill="#ff7a59" radius={[16, 16, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function PortfolioChart({ data }: { data: Array<Record<string, string | number>> }) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <PieChart>
        <Pie data={data} dataKey="value" nameKey="name" innerRadius={70} outerRadius={100} paddingAngle={6}>
          {data.map((entry, index) => (
            <Cell key={`${entry.name}-${index}`} fill={pieColors[index % pieColors.length]} />
          ))}
        </Pie>
        <Tooltip contentStyle={{ background: "#081221", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 16 }} />
      </PieChart>
    </ResponsiveContainer>
  );
}
