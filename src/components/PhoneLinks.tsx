import React from 'react';
import { parsePhoneSegments } from '../utils/phoneUtils';

interface PhoneLinksProps {
  value: string;
  className?: string;
  linkClassName?: string;
}

export const PhoneLinks: React.FC<PhoneLinksProps> = ({
  value,
  className = '',
  linkClassName = 'text-emerald-700 hover:text-emerald-900 hover:underline font-semibold',
}) => {
  const segments = parsePhoneSegments(value);

  return (
    <span className={className}>
      {segments.map((seg, idx) =>
        seg.tel ? (
          <a
            key={idx}
            href={`tel:${seg.tel}`}
            className={linkClassName}
            title={`Gọi ${seg.text}`}
          >
            {seg.text}
          </a>
        ) : (
          <React.Fragment key={idx}>{seg.text}</React.Fragment>
        )
      )}
    </span>
  );
};
