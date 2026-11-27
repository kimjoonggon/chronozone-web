export default function Dial({ className = 'dial' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 320 320" aria-hidden="true">
      <circle cx="160" cy="160" r="150" fill="none" stroke="rgba(140,160,255,.25)" />
      <circle cx="160" cy="160" r="112" fill="none" stroke="rgba(140,160,255,.15)" />
      {Array.from({ length: 60 }, (_, k) => (
        <line key={k} x1="160" y1={k % 5 === 0 ? 20 : 12} x2="160" y2={k % 5 === 0 ? 34 : 22}
          stroke={`rgba(140,160,255,${k % 5 === 0 ? 0.75 : 0.4})`} strokeWidth={k % 5 === 0 ? 2.2 : 1} transform={`rotate(${k * 6} 160 160)`} />
      ))}
    </svg>
  );
}
