// import {
// AreaChart,
// Area,
// XAxis,
// YAxis,
// Tooltip,
// ResponsiveContainer
// } from "recharts";

// export default function NiftyChart({data}){

// return(

// <ResponsiveContainer width="100%" height={350}>

// <AreaChart data={data}>

// <XAxis dataKey="time"/>

// <YAxis domain={['auto','auto']}/>

// <Tooltip/>

// <Area
// type="monotone"
// dataKey="price"
// stroke="#ef4444"
// fill="#ef4444"
// fillOpacity={0.2}
// />

// </AreaChart>

// </ResponsiveContainer>

// )

// }










import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from "recharts";

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="custom-tooltip">
        <p className="tooltip-time">{label}</p>
        <p className="tooltip-price">
          ₹{payload[0].value.toLocaleString(undefined, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
          })}
        </p>
      </div>
    );
  }
  return null;
};

export default function NiftyChart({ data }) {
  if (!data || data.length === 0) {
    return (
      <div className="chart-area">
        <h3 className="chart-title">NIFTY 50 Live Chart</h3>
        <div className="loading">Loading chart data...</div>
      </div>
    );
  }

  // Calculate min and max for better domain
  const prices = data.map(d => d.price);
  const minPrice = Math.min(...prices);
  const maxPrice = Math.max(...prices);
  const padding = (maxPrice - minPrice) * 0.1;

  return (
    <div className="chart-area">
      <h3 className="chart-title">NIFTY 50 Live Chart</h3>
      <div className="chart-container">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart 
            data={data}
            margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#667eea" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#667eea" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid 
              strokeDasharray="3 3" 
              vertical={false}
              stroke="#e2e8f0"
            />
            <XAxis 
              dataKey="time" 
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#64748b', fontSize: 12 }}
              dy={10}
            />
            <YAxis 
              domain={[minPrice - padding, maxPrice + padding]}
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#64748b', fontSize: 12 }}
              dx={-10}
              tickFormatter={(value) => `₹${value.toLocaleString()}`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="price"
              stroke="#667eea"
              strokeWidth={2}
              fill="url(#colorPrice)"
              dot={false}
              activeDot={{ r: 6, fill: "#667eea", stroke: "#fff", strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}