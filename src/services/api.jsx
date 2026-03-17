// import axios from "axios";

// const BASE_URL = "http://localhost:5000";

// export const fetchNifty = async (range, interval) => {

//  const res = await axios.get(
//    `${BASE_URL}/nifty?range=${range}&interval=${interval}`
//  );

//  const result = res.data.chart.result[0];

//  const price = result.meta.regularMarketPrice;
//  const prevClose = result.meta.chartPreviousClose;

//  const timestamps = result.timestamp;
//  const prices = result.indicators.quote[0].close;

//  const chartData = timestamps.map((t,i)=>({

//    time:new Date(t*1000).toLocaleTimeString(),
//    price:prices[i]

//  }));

//  return {price,prevClose,chartData};

// };

// export const fetchOptionChain = async ()=>{

//  const res = await axios.get(
//    `${BASE_URL}/option-chain?_=${Date.now()}`
//  );

//  const records = res?.data?.records?.data || [];

//  const options = records.slice(0,15).map((item)=>({

//   strike:item?.strikePrice,
//   call:item?.CE?.lastPrice || 0,
//   put:item?.PE?.lastPrice || 0,
//   callOI:item?.CE?.openInterest || 0,
//   putOI:item?.PE?.openInterest || 0

//  }));

//  return options;

// };







import axios from "axios";

// Use environment variable for API URL
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_URL,
  timeout: 15000,
});

export const fetchNifty = async (range, interval) => {
  try {
    const res = await api.get(`/nifty?range=${range}&interval=${interval}`);
    const result = res.data.chart.result[0];

    const price = result.meta.regularMarketPrice;
    const prevClose = result.meta.chartPreviousClose || result.meta.previousClose;

    const timestamps = result.timestamp;
    const prices = result.indicators.quote[0].close;

    const chartData = timestamps.map((t, i) => ({
      time: new Date(t * 1000).toLocaleTimeString(),
      price: prices[i]
    }));

    return { price, prevClose, chartData };
  } catch (error) {
    console.error("Error fetching Nifty data:", error);
    throw error;
  }
};

export const fetchOptionChain = async () => {
  try {
    const res = await api.get(`/option-chain?_=${Date.now()}`);
    const records = res?.data?.records?.data || [];

    const options = records.slice(0, 15).map((item) => ({
      strike: item?.strikePrice,
      call: item?.CE?.lastPrice || 0,
      put: item?.PE?.lastPrice || 0,
      callOI: item?.CE?.openInterest || 0,
      putOI: item?.PE?.openInterest || 0
    }));

    return options;
  } catch (error) {
    console.error("Error fetching option chain:", error);
    return [];
  }
};