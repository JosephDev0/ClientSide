export default function PriceCard({price,prevClose}){

const change=(price-prevClose).toFixed(2);
const percent=((change/prevClose)*100).toFixed(2);
const positive=change>0;

return(

<div className="bg-slate-800 p-6 rounded-xl shadow-lg">

<p className="text-gray-400">NIFTY 50</p>

<h2 className="text-4xl font-bold mt-2">
{price}
</h2>

<p className={positive ? "text-green-400":"text-red-400"}>
{change} ({percent}%)
</p>

</div>

)

}