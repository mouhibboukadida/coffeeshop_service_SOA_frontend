import axios from 'axios';

// Appel direct au service externe (facultatif, le backend le fait déjà)
export const getExchangeRate = async (from, to) => {
  const res = await axios.get(`https://api.exchangerate-api.com/v4/latest/${from}`);
  return res.data.rates[to];
};