// import {useState,useEffect} from "react";
// import Header from "./components/Header";
// import NiftyChart from "./components/NiftyChart";
// import OptionChain from "./components/OptionChain";
// import {fetchNifty,fetchOptionChain} from "./services/api";

// function App(){

// const ranges={
//  "1D":{range:"1d",interval:"5m"},
//  "5D":{range:"5d",interval:"15m"},
//  "1M":{range:"1mo",interval:"1h"},
//  "6M":{range:"6mo",interval:"1d"},
//  "1Y":{range:"1y",interval:"1d"},
//  "MAX":{range:"max",interval:"1wk"}
// };

// const [selected,setSelected]=useState("1D");
// const [price,setPrice]=useState(0);
// const [prevClose,setPrevClose]=useState(0);
// const [chart,setChart]=useState([]);
// const [options,setOptions]=useState([]);

// const loadData=async()=>{

// const r=ranges[selected];

// const [nifty,option]=await Promise.all([
//  fetchNifty(r.range,r.interval),
//  fetchOptionChain()
// ]);

// setPrice(nifty.price);
// setPrevClose(nifty.prevClose);
// setChart(nifty.chartData);
// setOptions(option);

// };

// useEffect(()=>{

// loadData();
// const interval=setInterval(loadData,5000);

// return()=>clearInterval(interval);

// },[selected]);

// return(

// <div className="app">

// <Header
// price={price}
// prevClose={prevClose}
// ranges={ranges}
// selected={selected}
// setSelected={setSelected}
// />

// <div className="dashboard">

// <div className="chart-area">
// <NiftyChart data={chart}/>
// </div>

// <div className="option-area">
// <OptionChain data={options}/>
// </div>

// </div>

// </div>

// )

// }

// export default App;








import { useState, useEffect } from "react";
import Header from "./components/Header";
import NiftyChart from "./components/NiftyChart";
import OptionChain from "./components/OptionChain";
import { fetchNifty, fetchOptionChain } from "./services/api";
import "./App.css";

function App() {
  const ranges = {
    "1D": { range: "1d", interval: "5m" },
    "5D": { range: "5d", interval: "15m" },
    "1M": { range: "1mo", interval: "1h" },
    "6M": { range: "6mo", interval: "1d" },
    "1Y": { range: "1y", interval: "1d" },
    "MAX": { range: "max", interval: "1wk" }
  };

  const [selected, setSelected] = useState("1D");
  const [price, setPrice] = useState(0);
  const [prevClose, setPrevClose] = useState(0);
  const [chart, setChart] = useState([]);
  const [options, setOptions] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadData = async () => {
    setLoading(true);
    try {
      const r = ranges[selected];
      
      const [nifty, option] = await Promise.all([
        fetchNifty(r.range, r.interval),
        fetchOptionChain()
      ]);

      setPrice(nifty.price);
      setPrevClose(nifty.prevClose);
      setChart(nifty.chartData);
      setOptions(option);
    } catch (error) {
      console.error("Error loading data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
    const interval = setInterval(loadData, 10000); // Update every 10 seconds

    return () => clearInterval(interval);
  }, [selected]);

  return (
    <div className="app">
      <Header
        price={price}
        prevClose={prevClose}
        ranges={ranges}
        selected={selected}
        setSelected={setSelected}
        loading={loading}
      />

      <div className="dashboard">
        <div className="chart-area">
          <NiftyChart data={chart} />
        </div>

        <div className="option-area">
          <OptionChain data={options} />
        </div>
      </div>
    </div>
  );
}

export default App;