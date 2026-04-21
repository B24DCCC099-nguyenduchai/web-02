import React, { useState } from 'react'
import { Table, Input, Button, DatePicker, message } from 'antd'
import dayjs from 'dayjs'

export default function LichHen() {

  const [data,setData] = useState<any[]>([])
  const [ten,setTen] = useState('')
  const [ngay,setNgay] = useState<any>(null)

  const datLich = () => {

    if(!ngay){
      message.error("Chọn ngày")
      return
    }

    const time = dayjs(ngay).format("YYYY-MM-DD HH:mm")

    const trung = data.find((i)=>i.ngay === time)

    if(trung){
      message.error("Trùng lịch")
      return
    }

    const item = {
      key: Date.now(),
      ten,
      ngay: time
    }

    setData([...data,item])
  }

  const columns = [
    {title:'Khách hàng',dataIndex:'ten'},
    {title:'Thời gian',dataIndex:'ngay'}
  ]

  return (

    <div>

      <h2>Đặt lịch hẹn</h2>

      <Input
        placeholder="Tên khách"
        onChange={(e)=>setTen(e.target.value)}
      />

      <DatePicker
        showTime
        style={{marginTop:10}}
        onChange={setNgay}
      />

      <br/>

      <Button
        type="primary"
        style={{marginTop:10}}
        onClick={datLich}
      >
        Đặt lịch
      </Button>

      <Table
        columns={columns}
        dataSource={data}
        style={{marginTop:20}}
      />

    </div>

  )
}