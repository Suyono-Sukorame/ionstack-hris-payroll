import React, { useState } from 'react';

interface AvatarProps {
  src?: string;
  name: string;
  initials: string;
  tone?: 'info' | 'neutral' | 'success' | 'warning';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const TONE_CLASSES: Record<NonNullable<AvatarProps['tone']>, string> = {
  info: 'bg-info-container text-on-info-container',
  neutral: 'bg-subtle-gray text-light-on-surface',
  success: 'bg-success-container text-on-success-container',
  warning: 'bg-warning-container text-on-warning-container',
};

const SIZE_CLASSES: Record<NonNullable<AvatarProps['size']>, string> = {
  sm: 'w-8 h-8 text-label-sm',
  md: 'w-9 h-9 text-label-md',
  lg: 'w-20 h-20 text-headline-md',
};

export const Avatar: React.FC<AvatarProps> = ({
  src,
  name,
  initials,
  tone = 'neutral',
  size = 'md',
  className = '',
}) => {
  const [imgError, setImgError] = useState(false);

  if (src && !imgError) {
    return (
      <img
        src={src}
        alt={name}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className={`${SIZE_CLASSES[size]} rounded-full object-cover border border-border-subtle shrink-0 ${className}`}
      />
    );
  }

  return (
    <span
      aria-label={name}
      className={`${SIZE_CLASSES[size]} ${TONE_CLASSES[tone]} inline-flex items-center justify-center rounded-full font-label shrink-0 border border-border-subtle ${className}`}
    >
      {initials}
    </span>
  );
};
