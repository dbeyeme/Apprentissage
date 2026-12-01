export function HeroGlobe() {
  return (
    <svg
      className="orbits"
      viewBox="0 0 640 640"
      aria-hidden="true"
      role="presentation"
    >
      <circle className="orbits__ring" cx="320" cy="320" r="210" />
      <circle className="orbits__ring" cx="320" cy="320" r="150" />
      <circle className="orbits__ring" cx="320" cy="320" r="90" />
      <ellipse
        className="orbits__path"
        cx="320"
        cy="320"
        rx="210"
        ry="70"
        transform="rotate(-18 320 320)"
      />
      <ellipse
        className="orbits__path"
        cx="320"
        cy="320"
        rx="180"
        ry="210"
        transform="rotate(32 320 320)"
      />
      <path
        className="orbits__path"
        d="M110 300C180 220 260 200 320 240C400 292 470 250 530 180"
      />
      <circle className="orbits__node" cx="180" cy="250" r="4" />
      <circle className="orbits__node" cx="420" cy="190" r="4" style={{ animationDelay: "0.8s" }} />
      <circle className="orbits__node" cx="500" cy="360" r="4" style={{ animationDelay: "1.4s" }} />
      <circle className="orbits__node" cx="260" cy="430" r="4" style={{ animationDelay: "2s" }} />
      <g fill="none" stroke="rgba(232,242,240,0.35)" strokeWidth="1.2">
        <path d="M220 360c40-70 90-90 140-40c40 40 90 20 120-30" />
        <path d="M250 250c30 20 40 70 10 110" />
        <path d="M360 200c10 50-10 100-50 130" />
      </g>
      <circle cx="320" cy="320" r="8" fill="#E8F2F0" />
    </svg>
  );
}
