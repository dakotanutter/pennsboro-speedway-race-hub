const heroImage =
  'https://images.unsplash.com/photo-1741171047099-af0708d7f9e6?auto=format&fit=crop&fm=jpg&q=80&w=2200';

function BackgroundHero() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden">
      <div
        className="absolute inset-0 animate-drift bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(29,155,255,0.28),transparent_38%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.38),rgba(0,0,0,0.82)_55%,rgba(0,0,0,0.96))]" />
      <div className="absolute inset-0 bg-hero-grid bg-[length:72px_72px] opacity-20" />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-black" />
    </div>
  );
}

export default BackgroundHero;
