interface RingProps {
  size?: number;
  color?: string;
}

const Ring = ({ size = 32, color = "#0c2840" }: RingProps) => (
  <div className="flex h-full min-h-[inherit] w-full items-center justify-center">
    <svg width={size} height={size} viewBox="0 0 50 50" className="animate-spin" role="status" aria-label="Loading">
      <circle cx="25" cy="25" r="20" fill="none" stroke="currentColor" strokeOpacity={0.15} strokeWidth={5} style={{ color }} />
      <circle
        cx="25" cy="25" r="20" fill="none" stroke={color} strokeWidth={5}
        strokeLinecap="round" strokeDasharray="90 150"
      />
    </svg>
  </div>
);

export default Ring;
