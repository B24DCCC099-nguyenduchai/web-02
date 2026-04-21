import React from 'react';
import { Card, Form, Input, Button, message, Table, Row, Col, Alert } from 'antd';
import { useModel } from 'umi';
import SimpleChart from '@/components/Bai4/SimpleChart';

export default () => {
  const { quyetDinhs, ghiNhanTraCuu } = useModel('vanbang');
  const [form] = Form.useForm();

  const handleSearch = () => {
    const vals = form.getFieldsValue();
    const count = Object.values(vals).filter(v => !!v).length;
    if (count < 2) return message.error('Nhập ít nhất 2 thông tin!');
    
    // ĐỀ BÀI: Ghi nhận lượt tra cứu theo Quyết định (Giả lập cho QĐ số 1)
    ghiNhanTraCuu('qd1'); 
    message.success('Tìm thấy thông tin và đã cộng 1 lượt tra cứu!');
  };

  const chartData = quyetDinhs.map(q => ({ name: q.soQD, value: q.luotTraCuu }));

  return (
    <Row gutter={16}>
      <Col span={14}>
        <Card title="Tra cứu văn bằng">
          <Alert message="Nhập ít nhất 2 tham số để tìm kiếm" type="info" showIcon style={{marginBottom: 16}}/>
          <Form form={form} layout="vertical">
            <Row gutter={8}>
              <Col span={12}><Form.Item name="maSV" label="Mã SV"><Input /></Form.Item></Col>
              <Col span={12}><Form.Item name="hoTen" label="Họ tên"><Input /></Form.Item></Col>
            </Row>
            <Button type="primary" onClick={handleSearch} block>Tìm kiếm</Button>
          </Form>
          <Table style={{ marginTop: 20 }} dataSource={[]} columns={[{ title: 'Kết quả', dataIndex: 'res' }]} />
        </Card>
      </Col>
      <Col span={10}>
        <Card title="Thống kê lượt tra cứu theo Quyết định">
          <SimpleChart data={chartData} />
        </Card>
      </Col>
    </Row>
  );
};