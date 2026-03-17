// export default function Header({price,prevClose,ranges,selected,setSelected}){

// const change=(price-prevClose).toFixed(2);
// const percent=((change/prevClose)*100).toFixed(2);

// const positive=change>=0;

// const color=positive?"#22c55e":"#ef4444";

// return(

// <div className="header">

// <h2>NIFTY 50</h2>

// <div className="price-section">

// <span className="price">
// {price?.toLocaleString()}
// </span>

// <span style={{color}}>
// {positive?"▲":"▼"} {percent}% ({change})
// </span>

// </div>

// <div className="range-buttons">

// {Object.keys(ranges).map((r)=>(
// <button
// key={r}
// className={selected===r?"range active":"range"}
// onClick={()=>setSelected(r)}
// >
// {r}
// </button>
// ))}

// </div>

// </div>

// )

// }






export default function Header({ 
  price, 
  prevClose, 
  ranges, 
  selected, 
  setSelected,
  loading 
}) {
  const change = (price - prevClose).toFixed(2);
  const percent = ((change / prevClose) * 100).toFixed(2);
  const positive = change >= 0;

  return (
    <div className="header">
      <h2>NIFTY 50</h2>

      <div className="price-section">
        <span className="price">
          ₹{price?.toLocaleString(undefined, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
          })}
        </span>
        
        <span className={`change ${positive ? 'positive' : 'negative'}`}>
          {positive ? "▲" : "▼"} {Math.abs(percent)}% 
          ({positive ? '+' : ''}{change})
          {loading && <span className="loading-dot"> ⟳</span>}
        </span>
      </div>

      <div className="range-buttons">
        {Object.keys(ranges).map((r) => (
          <button
            key={r}
            className={`range-btn ${selected === r ? 'active' : ''}`}
            onClick={() => setSelected(r)}
          >
            {r}
          </button>
        ))}
      </div>
    </div>
  );
}