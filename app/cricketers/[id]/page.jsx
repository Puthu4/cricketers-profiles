import { cricketers } from "../../../data/cricketers";
import Link from "next/link";

export default function PlayerPage({ params }) {
  const player = cricketers.find(p => p.id === params.id);
  if (!player) return <p>Player not found</p>;

  return (
    <main className="container">
      <div className="card">
        <img src={player.image} alt={player.name} style={{height:'300px', width:'100%', objectFit:'cover', borderRadius:'8px'}} />
        <h1>{player.name}</h1>
        <p>{player.shortBio}</p>
        <Link href="/" className="btn">Back</Link>
      </div>
    </main>
  );
}
