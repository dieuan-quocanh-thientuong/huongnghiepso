import { VerificationStatus } from '../types/admissions';

export interface ParsedPhoneSegment {
  text: string;
  tel?: string;
}

/**
 * Parses a phone string (preserving exact official formatting for display)
 * into clickable tel: segments when valid phone numbers are present.
 */
export function parsePhoneSegments(raw: string): ParsedPhoneSegment[] {
  if (!raw) return [];

  // Split by common multi-number separators while keeping surrounding text intact
  const parts = raw.split(/\s+[-–/]\s+/);
  const segments: ParsedPhoneSegment[] = [];
  let lastAreaPrefix = '';

  parts.forEach((part, idx) => {
    if (idx > 0) {
      segments.push({ text: ' - ' });
    }

    // Match optional prefix label, phone number core, and optional trailing note in parentheses
    const phoneMatch = part.match(
      /^([^+\d(]*)((?:\(\+?|\+)?\d[\d\s.\-()]{5,20}\d)(.*)$/
    );

    if (!phoneMatch) {
      segments.push({ text: part });
      return;
    }

    const [, prefixText, numberCore, suffixText] = phoneMatch;
    if (prefixText) {
      segments.push({ text: prefixText });
    }

    const trimmedCore = numberCore.trim();
    const hasPlus = trimmedCore.startsWith('+') || trimmedCore.startsWith('(+');
    let digits = numberCore.replace(/[^\d]/g, '');

    // Remember area code (e.g. 028, 0292, 0296, 0277, 0270) for short second numbers like "37720407"
    const areaMatch = numberCore.trim().match(/^\(?(\d{3,4})\)?[.\s]/);
    if (areaMatch && digits.length >= 9) {
      lastAreaPrefix = areaMatch[1];
    } else if (digits.length <= 8 && !digits.startsWith('0') && !digits.startsWith('1900') && lastAreaPrefix) {
      digits = `${lastAreaPrefix}${digits}`;
    }

    const tel = digits.length >= 7 ? `${hasPlus ? '+' : ''}${digits}` : undefined;
    segments.push({ text: numberCore.trim(), tel });

    if (suffixText) {
      segments.push({ text: suffixText });
    }
  });

  return segments;
}

export function getPrimaryTel(raw: string): string | undefined {
  const segs = parsePhoneSegments(raw);
  return segs.find((s) => Boolean(s.tel))?.tel;
}

export function getVerificationBadgeInfo(status?: VerificationStatus): {
  label: string;
  className: string;
} {
  switch (status) {
    case 'verified_updated':
      return {
        label: 'Đã xác minh và cập nhật',
        className: 'bg-emerald-50 text-emerald-800 border-emerald-200',
      };
    case 'verified_unchanged':
      return {
        label: 'Đã xác minh (không thay đổi)',
        className: 'bg-sky-50 text-sky-800 border-sky-200',
      };
    case 'manual_check':
      return {
        label: 'Cần kiểm tra thủ công',
        className: 'bg-amber-50 text-amber-800 border-amber-200',
      };
    case 'unverified':
    default:
      return {
        label: 'Chưa xác minh được thông tin cập nhật',
        className: 'bg-slate-100 text-slate-700 border-slate-300',
      };
  }
}
