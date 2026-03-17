import {
AreaChart,
Area,
XAxis,
YAxis,
Tooltip,
ResponsiveContainer
} from "recharts";

export default function NiftyChart({data}){

return(

<ResponsiveContainer width="100%" height={350}>

<AreaChart data={data}>

<XAxis dataKey="time"/>

<YAxis domain={['auto','auto']}/>

<Tooltip/>

<Area
type="monotone"
dataKey="price"
stroke="#ef4444"
fill="#ef4444"
fillOpacity={0.2}
/>

</AreaChart>

</ResponsiveContainer>

)

}