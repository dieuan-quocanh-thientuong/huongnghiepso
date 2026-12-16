import React from 'react';
import { Info } from 'lucide-react';

interface DataDisclaimerProps {
  className?: string;
  bordered?: boolean;
}

export const DATA_DISCLAIMER_TEXT =
  'Lưu ý: Các thông tin về địa chỉ, điểm chuẩn, học phí và tuyển sinh trên website chỉ mang tính tham khảo, được tổng hợp trong quá trình xây dựng sản phẩm và có thể chưa phản ánh đầy đủ những thay đổi về địa giới hành chính cũng như quy định tuyển sinh của từng năm. Đặc biệt, dữ liệu tham khảo không thay thế thông báo tuyển sinh chính thức năm 2027. Học sinh vui lòng truy cập website tuyển sinh của cơ sở đào tạo để kiểm tra, xác nhận thông tin trước khi đưa ra quyết định.';

export const DataDisclaimer: React.FC<DataDisclaimerProps> = ({
  className = '',
  bordered = false,
}) => {
  return (
    <div
      role="note"
      className={`flex items-start gap-2 text-[11px] sm:text-xs text-slate-500 leading-relaxed ${
        bordered
          ? 'bg-slate-100/70 border border-slate-200/80 rounded-xl px-4 py-3'
          : 'pt-4 border-t border-slate-200/80'
      } ${className}`}
    >
      <Info className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" aria-hidden="true" />
      <p>
        <span className="font-medium text-slate-600">Lưu ý:</span>{' '}
        Các thông tin về địa chỉ, điểm chuẩn, học phí và tuyển sinh trên website chỉ mang tính tham khảo, được tổng hợp trong quá trình xây dựng sản phẩm và có thể chưa phản ánh đầy đủ những thay đổi về địa giới hành chính cũng như quy định tuyển sinh của từng năm. Đặc biệt, dữ liệu tham khảo không thay thế thông báo tuyển sinh chính thức năm 2027. Học sinh vui lòng truy cập website tuyển sinh của cơ sở đào tạo để kiểm tra, xác nhận thông tin trước khi đưa ra quyết định.
      </p>
    </div>
  );
};
