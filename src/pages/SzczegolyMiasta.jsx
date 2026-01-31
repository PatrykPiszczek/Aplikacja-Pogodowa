import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { pobierzPogode } from "../services/apiPogoda";

export default function SzczegolyMiasta() {
  const { nazwa } = useParams();
  const [pogoda, setPogoda] = useState(null);
  const [blad, setBlad] = useState(null);

  useEffect(() => {
    pobierzPogode(nazwa)
      .then((data) => setPogoda(data))
      .catch(() => setBlad("Nie udało się pobrać pogody"));
  }, [nazwa]);

  if (blad) {
    return <p>{blad}</p>;
  }

  if (!pogoda) {
    return <p>Ładowanie pogody...</p>;
  }

  return (
    <div
      className="card"
      style={{ flexDirection: "column", alignItems: "flex-start" }}
    >
      <h2>{pogoda.name}</h2>
      <p>🌡 Temperatura: {pogoda.main.temp} °C</p>
      <p>🤒 Odczuwalna: {pogoda.main.feels_like} °C</p>
      <p>☁ {pogoda.weather[0].description}</p>
      <p>💨 Wiatr: {pogoda.wind.speed} m/s</p>
    </div>
  );
}
