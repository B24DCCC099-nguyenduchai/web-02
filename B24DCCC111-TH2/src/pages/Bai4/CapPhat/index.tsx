import React from 'react';
import { Card, Form, Input, Button, Divider, message, Select, Row, Col } from 'antd';
import { useModel } from 'umi';
import DynamicFormField from '@/components/Bai4/DynamicFormField';

export default () => {
  const { fields, soVaoSoHienTai, tangSoVaoSo, quyetDinhs } = useModel('vanbang');
  const [form] = Form.useForm();

  const onFinish = () => {
    tangSoVaoSo();
    message.success('Cấp bằng thành công!');
    form.resetFields(['maSV', 'hoTen', 'dynamicData']);
  };

  return (
    <Card title="Cấp mới văn bằng">
      <Form form={form} layout="vertical" initialValues={{ soVaoSo: soVaoSoHienTai }} onFinish={onFinish}>
        <Row gutter={16}>
          <Col span={8}>
            <Form.Item label="Số vào sổ (Tự động)" name="soVaoSo"><Input disabled style={{color:'red', fontWeight:'bold'}}/></Form.Item>
          </Col>
          <Col span={16}>
            <Form.Item label="Quyết định tốt nghiệp" name="qd" rules={[{ required: true }]}>
              <Select placeholder="Chọn quyết định tốt nghiệp">
                {quyetDinhs.map(q => <Select.Option key={q.id} value={q.id}>{q.soQD} - {q.trichYeu}</Select.Option>)}
              </Select>
            </Form.Item>
          </Col>
        </Row>
        <Form.Item label="Mã sinh viên" name="maSV" rules={[{ required: true }]}><Input /></Form.Item>
        <Form.Item label="Họ tên" name="hoTen" rules={[{ required: true }]}><Input /></Form.Item>
        <Divider orientation="left">Thông tin phụ lục (Cấu hình động)</Divider>
        {fields.map(f => <DynamicFormField key={f.id} field={f} />)}
        <Button type="primary" htmlType="submit" block size="large">Lưu Văn Bằng</Button>
      </Form>
    </Card>
  );
};