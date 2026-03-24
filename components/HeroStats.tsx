const stats = [
  {
    label: "1000+ Happy\nClients",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke="#B45309" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="9" cy="7" r="4" stroke="#B45309" strokeWidth="1.8" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" stroke="#B45309" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: "Trusted by\nExperts Worldwide",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
        <path d="M12 2a10 10 0 1 0 0 20A10 10 0 0 0 12 2z" stroke="#B45309" strokeWidth="1.8" />
        <path d="M2 12h20M12 2a15 15 0 0 1 4 10 15 15 0 0 1-4 10A15 15 0 0 1 8 12a15 15 0 0 1 4-10z" stroke="#B45309" strokeWidth="1.2" strokeOpacity=".6" />
      </svg>
    ),
  },
  {
    label: "24/7 Live\nConsultations",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" stroke="#B45309" strokeWidth="1.8" />
        <path d="M12 6v6l4 2" stroke="#B45309" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
];

export default function HeroStats() {
  return (
    <div className="flex gap-5 mt-3 mb-4">
      {stats.map(({ label, icon }) => (
        <div key={label} className="flex items-center gap-2">
          <div
            className="w-9 h-9 rounded-full flex items-center justify-center bg-white/55"
            style={{ border: "1.5px solid rgba(180,83,9,.35)" }}
          >
            {icon}
          </div>
          <p
            className="text-amber-900 text-[11px] font-medium leading-snug whitespace-pre-line"
          >
            {label}
          </p>
        </div>
      ))}
    </div>
  );
}