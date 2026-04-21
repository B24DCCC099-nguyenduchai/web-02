import React, { useState } from 'react'
import { Table, Input, Button } from 'antd'

export default function NhanVien() {

  const [data, setData] = useState<any[]>([])
  const [ten, setTen] = useState('')
  const [gioiHan, setGioiHan] = useState('')

  const themNhanVien = () => {

    const item = {
      key: Date.now(),
      ten,
      gioiHan,
    }

    setData([...data, item])
  }

  const columns = [
    { title: 'Tên nhân viên', dataIndex: 'ten' },
    { title: 'Số khách tối đa/ngày', dataIndex: 'gioiHan' },
  ]

  return (
    <div>

      <h2>Quản lý nhân viên</h2>

      <Input
        placeholder="Tên nhân viên"
        onChange={(e) => setTen(e.target.value)}
      />

      <Input
        placeholder="Giới hạn khách/ngày"
        style={{ marginTop: 10 }}
        onChange={(e) => setGioiHan(e.target.value)}
      />

      <Button
        type="primary"
        style={{ marginTop: 10 }}
        onClick={themNhanVien}
      >
        Thêm
      </Button>

      <Table
        columns={columns}
        dataSource={data}
        style={{ marginTop: 20 }}
      />

    </div>
  )
}