interface DetectionGaugeProps {
  score: number; // 0-1
}

export function DetectionGauge({ score }: DetectionGaugeProps) {
  // Convert 0-1 score to degrees (0-180 for a semicircle)
  const degrees = score * 180;
  
  // Determine color based on score
  const getColor = () => {
    if (score >= 0.8) return '#10b981'; // Green
    if (score >= 0.6) return '#eab308'; // Yellow
    return '#ef4444'; // Red
  };

  const color = getColor();
  const percentage = Math.round(score * 100);

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-48 h-24">
        {/* Background arc */}
        <svg viewBox="0 0 200 100" className="w-full h-full">
          <path
            d="M 10 90 A 90 90 0 0 1 190 90"
            fill="none"
            stroke="#e5e7eb"
            strokeWidth="20"
            strokeLinecap="round"
          />
          {/* Colored arc */}
          <path
            d="M 10 90 A 90 90 0 0 1 190 90"
            fill="none"
            stroke={color}
            strokeWidth="20"
            strokeLinecap="round"
            strokeDasharray={`${degrees * 1.57} 283`}
            className="transition-all duration-1000"
          />
          {/* Center text */}
          <text
            x="100"
            y="80"
            textAnchor="middle"
            className="text-3xl"
            fill="#1f2937"
          >
            {percentage}%
          </text>
        </svg>
      </div>
      <div className="mt-2 text-center">
        <p className="text-sm text-gray-600">Detection Confidence</p>
      </div>
    </div>
  );
}
