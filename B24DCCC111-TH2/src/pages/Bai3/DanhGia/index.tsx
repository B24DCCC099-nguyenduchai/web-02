import React, { useState } from 'react'
import { Table, Input, Button, Rate } from 'antd'

export default function DanhGia(){

  const [data,setData] = useState<any[]>([])
  const [ten,setTen] = useState('')
  const [sao,setSao] = useState(0)

  const guiDanhGia = () => {

    const item = {
      key:Date.now(),
      ten,
      sao
    }

    setData([...data,item])
  }

  const columns = [
    {title:'Nhân viên',dataIndex:'ten'},
    {title:'Số sao',dataIndex:'sao'}
  ]

  return(

    <div>

      <h2>Đánh giá</h2>

      <Input
        placeholder="Tên nhân viên"
        onChange={(e)=>setTen(e.target.value)}
      />

      <div style={{marginTop:10}}>
        <Rate onChange={setSao}/>
      </div>

      <Button
        type="primary"
        style={{marginTop:10}}
        onClick={guiDanhGia}
      >
        Gửi
      </Button>

      <Table
        columns={columns}
        dataSource={data}
        style={{marginTop:20}}
      />

    </div>

  )
}