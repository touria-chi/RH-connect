export default function Logo({ withTagline = false, size = 40 }) {
  return (
    <div className="rh-logo">
      <svg
        className="rh-logo-mark"
        width={size}
        height={size}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect width="40" height="40" rx="12" fill="#1A3B5A" />
        {/* Deux noeuds reliés = "Connect" */}
        <circle cx="14" cy="16" r="5.5" fill="#F5A623" />
        <circle cx="26" cy="26" r="5.5" fill="#FFFFFF" />
        <path
          d="M17.8 19.6L22.2 22.4"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
      <div>
        <span className="rh-logo-word">
          RH<span className="accent">Connect</span>
        </span>
        {withTagline && <span className="rh-logo-sub">Espace Ressources Humaines</span>}
      </div>
    </div>
  );
}