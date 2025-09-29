import Link from "next/link";

export default function CricketerCard({ player }) {
  return (
    <div className="card">
      <img src={player.image} alt={player.name} className="player-img" />
      <h3>{player.name}</h3>
      <p>{player.shortBio}</p>
      <Link href={`/cricketers/${player.id}`} className="btn">View</Link>
    </div>
  );
}
