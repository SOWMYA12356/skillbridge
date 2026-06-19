function Card({ title, children, accent }) {
  return (
    <div className={`rounded-3xl border border-slate-800 bg-slate-950/90 p-6 shadow-glow ${accent || ''}`}>
      <h3 className="mb-4 text-xl font-semibold text-white">{title}</h3>
      <div className="text-slate-300">{children}</div>
    </div>
  );
}

export default Card;
