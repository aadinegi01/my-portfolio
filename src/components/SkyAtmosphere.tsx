interface CloudBankProps {
  variant?: 'day' | 'night';
  className?: string;
}

export function CloudLayer({ variant = 'day', className = '' }: CloudBankProps) {
  const fillPrimary = variant === 'day' ? '#FFFFFF' : '#247BA0';
  const fillSecondary = variant === 'day' ? '#EAF7FF' : '#87CEEB';
  const opacityMain = variant === 'day' ? 0.92 : 0.24;
  const opacitySoft = variant === 'day' ? 0.72 : 0.14;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-hidden ${className}`}
    >
      <svg
        viewBox="0 0 1440 260"
        preserveAspectRatio="none"
        className="w-full h-full"
      >
        <defs>
          <filter id={`cloud-blur-${variant}`} x="-10%" y="-20%" width="120%" height="140%">
            <feGaussianBlur stdDeviation="8" />
          </filter>
        </defs>

        {/* Soft Back Cloud Bank */}
        <g opacity={opacitySoft} filter={`url(#cloud-blur-${variant})`}>
          <path
            fill={fillSecondary}
            d="M-60,260 L-60,150 C35,105 145,115 220,148 C295,88 430,82 520,136 C610,96 740,104 820,145 C905,86 1055,84 1140,138 C1240,94 1365,102 1500,148 L1500,260 Z"
          />
        </g>

        {/* Fluffy Foreground Cloud Silhouettes */}
        <g opacity={opacityMain} filter={`url(#cloud-blur-${variant})`}>
          <ellipse cx="140" cy="210" rx="220" ry="75" fill={fillPrimary} />
          <ellipse cx="340" cy="225" rx="210" ry="68" fill={fillPrimary} />
          <ellipse cx="620" cy="232" rx="250" ry="64" fill={fillPrimary} />
          <ellipse cx="940" cy="220" rx="240" ry="74" fill={fillPrimary} />
          <ellipse cx="1220" cy="205" rx="260" ry="82" fill={fillPrimary} />
          <ellipse cx="1410" cy="218" rx="190" ry="70" fill={fillPrimary} />
        </g>
      </svg>
    </div>
  );
}

export function FloatingCloudPuff({
  variant = 'day',
  className = '',
}: CloudBankProps) {
  const fill = variant === 'day' ? '#FFFFFF' : '#247BA0';
  const groupOpacity = variant === 'day' ? 0.94 : 0.24;
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 360 150"
      className={`pointer-events-none select-none ${className}`}
    >
      <defs>
        <filter id={`puff-blur-${variant}`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
      </defs>
      <g filter={`url(#puff-blur-${variant})`} fill={fill} opacity={groupOpacity}>
        <ellipse cx="110" cy="95" rx="82" ry="38" opacity="0.88" />
        <ellipse cx="178" cy="72" rx="76" ry="44" opacity="0.92" />
        <ellipse cx="248" cy="94" rx="72" ry="35" opacity="0.84" />
        <ellipse cx="176" cy="108" rx="118" ry="28" opacity="0.8" />
      </g>
    </svg>
  );
}
