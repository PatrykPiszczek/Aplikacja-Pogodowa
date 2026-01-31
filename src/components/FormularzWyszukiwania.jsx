export default function FormularzWyszukiwania({ wartosc, zmien }) {
  return (
    <input
      type="text"
      placeholder="Wpisz nazwę miasta..."
      value={wartosc}
      onChange={(e) => zmien(e.target.value)}
    />
  );
}
