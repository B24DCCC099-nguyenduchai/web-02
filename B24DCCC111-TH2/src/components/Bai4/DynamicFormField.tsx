import React from 'react';
import { Form, Input, InputNumber, DatePicker } from 'antd';

export default ({ field }: { field: any }) => (
  <Form.Item label={field.name} name={['dynamicData', field.id]}>
    {field.type === 'Number' ? (
      <InputNumber style={{ width: '100%' }} placeholder="Nhập số..." />
    ) : field.type === 'Date' ? (
      <DatePicker style={{ width: '100%' }} format="DD/MM/YYYY" />
    ) : (
      <Input placeholder="Nhập văn bản..." />
    )}
  </Form.Item>
);