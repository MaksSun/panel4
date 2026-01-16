// components/Tile.jsx
export function Tile({
  children,
  onClick,
  video,
  textColor = "white",
  className = "",
  style,
}) {
  return (
    <button
      onClick={onClick}
      className={`relative w-full rounded-xl shadow-lg overflow-hidden text-white text-lg font-semibold ${className}`}
      style={{ color: textColor, ...style }}
    >
      {video && (
        <video
          className="absolute inset-0 w-full h-full object-cover"
          src={video}
          autoPlay
          loop
          muted
          playsInline
        />
      )}
      <span
        className="relative z-10 flex items-center justify-center h-full"
        style={{
          textShadow: `
            -1px -1px 0 #000,
             1px -1px 0 #000,
            -1px  1px 0 #000,
             1px  1px 0 #000
          `,
        }}
      >
        {children}
      </span>
    </button>
  );
}
