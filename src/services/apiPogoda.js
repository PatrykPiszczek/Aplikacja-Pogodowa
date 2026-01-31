import axios from "axios";

const KLUCZ_API = "795dd1b5f387c01a6b9321da474eb266";

export const pobierzPogode = async (miasto) => {
  const res = await axios.get(
    "https://api.openweathermap.org/data/2.5/weather",
    {
      params: {
        q: miasto,
        units: "metric",
        lang: "pl",
        appid: KLUCZ_API
      }
    }
  );

  return res.data;
};
