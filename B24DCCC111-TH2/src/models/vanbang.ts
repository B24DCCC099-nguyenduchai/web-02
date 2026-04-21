import { useState } from 'react';

export default function useVanBangModel() {
  // 1. Cấu hình biểu mẫu phụ lục
  const [fields, setFields] = useState([
    { id: '1', name: 'Dân tộc', type: 'String' },
    { id: '2', name: 'Xếp loại', type: 'String' }
  ]);

  // 2. Quản lý Sổ & Số vào sổ
  const [soVaoSoHienTai, setSoVaoSoHienTai] = useState(1);
  const [namHienTai, setNamHienTai] = useState(2026);

  // 3. Quản lý Quyết định tốt nghiệp (MỚI - ĐÚNG ĐỀ)
  const [quyetDinhs, setQuyetDinhs] = useState([
    { id: 'qd1', soQD: '100/QĐ-ĐH', trichYeu: 'Tốt nghiệp đợt 1', luotTraCuu: 5 },
    { id: 'qd2', soQD: '255/QĐ-ĐH', trichYeu: 'Tốt nghiệp đợt 2', luotTraCuu: 2 },
  ]);

  const moSoMoi = (nam: number) => {
    setNamHienTai(nam);
    setSoVaoSoHienTai(1); 
  };

  const tangSoVaoSo = () => setSoVaoSoHienTai(prev => prev + 1);

  // Hàm ghi nhận lượt tra cứu theo Quyết định
  const ghiNhanTraCuu = (idQD: string) => {
    setQuyetDinhs(prev => prev.map(q => q.id === idQD ? { ...q, luotTraCuu: q.luotTraCuu + 1 } : q));
  };

  return { 
    fields, setFields, 
    soVaoSoHienTai, tangSoVaoSo, 
    namHienTai, moSoMoi, 
    quyetDinhs, ghiNhanTraCuu 
  };
}
