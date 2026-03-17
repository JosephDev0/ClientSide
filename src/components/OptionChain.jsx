// export default function OptionChain({data}){

// return(

// <div className="option-box">

// <h3>NIFTY OPTION CHAIN</h3>

// <table>

// <thead>

// <tr>
// <th>Call OI</th>
// <th>Call LTP</th>
// <th>Strike</th>
// <th>Put LTP</th>
// <th>Put OI</th>
// </tr>

// </thead>

// <tbody>

// {data.map((row,i)=>(

// <tr key={i}>

// <td className="call">{row.callOI.toLocaleString()}</td>

// <td>{row.call}</td>

// <td className="strike">{row.strike}</td>

// <td>{row.put}</td>

// <td className="put">{row.putOI.toLocaleString()}</td>

// </tr>

// ))}

// </tbody>

// </table>

// </div>

// )

// }













export default function OptionChain({ data }) {
  if (!data || data.length === 0) {
    return (
      <div className="option-area">
        <div className="option-header">
          <h3>NIFTY Option Chain</h3>
          <span className="option-badge">Live</span>
        </div>
        <div className="loading">Loading option chain...</div>
      </div>
    );
  }

  return (
    <div className="option-area">
      <div className="option-header">
        <h3>NIFTY Option Chain</h3>
        <span className="option-badge">Live</span>
      </div>
      <div className="option-table-container">
        <table className="option-table">
          <thead>
            <tr>
              <th>Call OI</th>
              <th>Call LTP</th>
              <th>Strike</th>
              <th>Put LTP</th>
              <th>Put OI</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row, i) => (
              <tr key={i}>
                <td className="call-oi">{row.callOI.toLocaleString()}</td>
                <td className="call-ltp">
                  ₹{row.call.toFixed(2)}
                </td>
                <td className="strike-price">
                  {row.strike.toLocaleString()}
                </td>
                <td className="put-ltp">
                  ₹{row.put.toFixed(2)}
                </td>
                <td className="put-oi">{row.putOI.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}