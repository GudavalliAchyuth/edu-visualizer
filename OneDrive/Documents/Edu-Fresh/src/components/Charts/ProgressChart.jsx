import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

const data = [
  { day: "Mon", score: 20 },
  { day: "Tue", score: 30 },
  { day: "Wed", score: 40 },
  { day: "Thu", score: 55 },
  { day: "Fri", score: 70 },
  { day: "Sat", score: 80 },
];

function ProgressChart() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data}>
        <XAxis dataKey="day" />
        <YAxis />
        <Tooltip />
        <Line
          type="monotone"
          dataKey="score"
        />
      </LineChart>
    </ResponsiveContainer>
  );
}

export default ProgressChart;