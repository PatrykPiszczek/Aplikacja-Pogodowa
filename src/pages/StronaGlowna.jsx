import { useState, useMemo } from "react";
import KartaMiasta from "../components/KartaMiasta";
import FormularzWyszukiwania from "../components/FormularzWyszukiwania";

const miasta = ["Warszawa", "Berlin", "Londyn", "Paryż", "Rzym"];

export default function StronaGlowna() {
  const [szukaj, setSzukaj] = useState("");

  const lista = useMemo(() => {
    return miasta.filter((m) =>
      m.toLowerCase().includes(szukaj.toLowerCase())
    );
  }, [szukaj]);

  return (
    <>
      <h1>Prognoza pogody</h1>
      <FormularzWyszukiwania wartosc={szukaj} zmien={setSzukaj} />
      <div style={{ marginTop: 24 }}>
        {lista.map((m) => (
          <KartaMiasta key={m} miasto={m} />
        ))}
      </div>
    </>
  );
}
