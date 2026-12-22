import React, { useState } from 'react';
import { Clock } from 'lucide-react';
import { Contact } from '../data/mockData';

interface AvatarProps {
  contact: Contact;
  size?: number;
  ring?: 'status' | 'none';
  className?: string;
}

export const Avatar: React.FC<AvatarProps> = ({
  contact,
  size = 48,
  ring = 'none',
  className = '',
}) => {
  const [imgError, setImgError] = useState(false);

  const ringWrapper =
    ring === 'status'
      ? {
          width: size + 6,
          height: size + 6,
          padding: 2,
          border: '2px solid #1DAA61',
          borderRadius: '9999px',
        }
      : undefined;

  const innerStyle: React.CSSProperties = {
    width: size,
    height: size,
    background: contact.bgGradient,
  };

  const renderInner = () => {
    if (contact.isMetaAI) {
      return (
        <div
          className={`rounded-full flex items-center justify-center shrink-0 bg-white border border-black/5 ${className}`}
          style={{ width: size, height: size }}
        >
          <div
            className="rounded-full meta-ai-ring flex items-center justify-center"
            style={{ width: size * 0.72, height: size * 0.72, padding: Math.max(3, size * 0.1) }}
          >
            <div className="w-full h-full rounded-full bg-white" />
          </div>
        </div>
      );
    }

    if (contact.isGroup) {
      return (
        <div
          className={`rounded-full flex items-center justify-center shrink-0 text-white shadow-inner ${className}`}
          style={innerStyle}
        >
          <Clock size={Math.round(size * 0.48)} strokeWidth={2.2} />
        </div>
      );
    }

    if (contact.avatarUrl && !imgError) {
      return (
        <img
          src={contact.avatarUrl}
          alt={contact.name}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className={`rounded-full object-cover object-top shrink-0 bg-[#E5E5EA] ${className}`}
          style={{ width: size, height: size }}
        />
      );
    }

    return (
      <div
        className={`rounded-full flex items-center justify-center shrink-0 text-white font-semibold tracking-tight select-none ${className}`}
        style={{
          ...innerStyle,
          fontSize: Math.max(11, Math.round(size * 0.36)),
        }}
        aria-label={contact.name}
      >
        {contact.initials}
      </div>
    );
  };

  if (ring === 'status') {
    return (
      <div className="flex items-center justify-center shrink-0" style={ringWrapper}>
        {renderInner()}
      </div>
    );
  }

  return renderInner();
};
