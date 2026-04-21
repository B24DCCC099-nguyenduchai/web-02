import { useState } from 'react';

export default () => {

	const [nhanVien,setNhanVien] = useState<any[]>([])
	const [dichVu,setDichVu] = useState<any[]>([])
	const [lichHen,setLichHen] = useState<any[]>([])
	const [danhGia,setDanhGia] = useState<any[]>([])

	return {

		nhanVien,
		setNhanVien,

		dichVu,
		setDichVu,

		lichHen,
		setLichHen,

		danhGia,
		setDanhGia,

	}

}