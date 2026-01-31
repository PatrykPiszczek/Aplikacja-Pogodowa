import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { przelaczUlubione } from "../store/ulubioneSlice";

export default function KartaMiasta({ miasto }) {
  const dispatch = useDispatch();
  const ulubione = useSelector((state) => state.ulubione.miasta);
  const czyUlubione = ulubione.includes(miasto);

  return (
    <div className="card">
      <Link to={`/miasto/${miasto}`}>
        <strong>{miasto}</strong>
      </Link>

      <button onClick={() => dispatch(przelaczUlubione(miasto))}>
        {czyUlubione ? "★" : "☆"}
      </button>
    </div>
  );
}
