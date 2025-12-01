import React from 'react';

interface HudCornerProps {
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  className?: string;
}

const HudCorner: React.FC<HudCornerProps> = ({ position, className = '' }) => {
  const isTop = position.includes('top');
  const isLeft = position.includes('left');

  return (
    <div
      className={`absolute w-4 h-4 border-cyber-primary/50 transition-all duration-300 group-hover:border-cyber-primary group-hover:w-6 group-hover:h-6 ${className}`}
      style={{
        top: isTop ? 0 : undefined,
        bottom: !isTop ? 0 : undefined,
        left: isLeft ? 0 : undefined,
        right: !isLeft ? 0 : undefined,
        borderTopWidth: isTop ? '2px' : '0',
        borderBottomWidth: !isTop ? '2px' : '0',
        borderLeftWidth: isLeft ? '2px' : '0',
        borderRightWidth: !isLeft ? '2px' : '0',
      }}
    />
  );
};

export default HudCorner;