import { Card, Row, Col, Statistic, InputNumber, Button, message, Divider, Space } from 'antd';
import { useModel } from 'umi';
import { useState } from 'react';
import { BookOutlined, PlusCircleOutlined } from '@ant-design/icons';

export default () => {
  const { namHienTai, soVaoSoHienTai, moSoMoi } = useModel('vanbang');
  const [newYear, setNewYear] = useState(namHienTai + 1);

  return (
    <Card title="Quản lý Sổ Văn bằng">
      <Row gutter={16}>
        <Col span={12}><Statistic title="Năm hiện tại" value={namHienTai} prefix={<BookOutlined />} /></Col>
        <Col span={12}><Statistic title="Số hiệu tiếp theo" value={soVaoSoHienTai} valueStyle={{ color: 'red' }} /></Col>
      </Row>
      <Divider />
      <div style={{ background: '#f5f5f5', padding: '20px', borderRadius: '8px' }}>
        <h3>Mở sổ mới (Reset số vào sổ về 1)</h3>
        <Space>
          <InputNumber value={newYear} onChange={val => setNewYear(val || 2026)} />
          <Button type="primary" icon={<PlusCircleOutlined />} onClick={() => { moSoMoi(newYear); message.success('Đã mở sổ mới!'); }}>Xác nhận</Button>
        </Space>
      </div>
    </Card>
  );
};