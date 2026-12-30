type SilverSparklesProps = {
  positions?: Array<{ left: string; top: string }>;
};

const defaultPositions = [
  { left: "8%", top: "12%" },
  { left: "88%", top: "30%" },
  { left: "22%", top: "88%" },
];

export default function SilverSparkles({ positions = defaultPositions }: SilverSparklesProps) {
  return (
    <span aria-hidden="true" className="pointer-events-none absolute inset-0">
      {positions.map((position, index) => (
        <span
          key={`${position.left}-${position.top}`}
          className="silver-sparkle absolute"
          style={{
            left: position.left,
            top: position.top,
            animationDelay: `${index * 0.35}s`,
          }}
        />
      ))}
    </span>
  );
}
