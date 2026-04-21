import React, { useState } from 'react'
import { Table, Input, Button } from 'antd'

export default function DichVu() {

  const [data, setData] = useState<any[]>([])
  const [ten, setTen] = useState('')
  const [gia, setGia] = useState('')
  const [thoiGian, setThoiGian] = useState('')

  const them = () => {

    const item = {
      key: Date.now(),
      ten,
      gia,
      thoiGian,
    }

    setData([...data, item])
  }

  const columns = [
    { title: 'Tên dịch vụ', dataIndex: 'ten' },
    { title: 'Giá', dataIndex: 'gia' },
    { title: 'Thời gian (phút)', dataIndex: 'thoiGian' },
  ]

  return (
    <div>

      <h2>Quản lý dịch vụ</h2>

      <Input placeholder="Tên dịch vụ" onChange={(e)=>setTen(e.target.value)} />

      <Input
        placeholder="Giá"
        style={{marginTop:10}}
        onChange={(e)=>setGia(e.target.value)}
      />

      <Input
        placeholder="Thời gian"
        style={{marginTop:10}}
        onChange={(e)=>setThoiGian(e.target.value)}
      />

      <Button
        type="primary"
        style={{marginTop:10}}
        onClick={them}
      >
        Thêm
      </Button>

      <Table
        columns={columns}
        dataSource={data}
        style={{marginTop:20}}
      />

    </div>
  )
}