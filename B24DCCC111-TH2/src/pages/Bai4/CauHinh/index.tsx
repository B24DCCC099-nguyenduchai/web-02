import { Card, Table, Button, Form, Input, Select, message, Space } from 'antd';
import { useModel } from 'umi';
import { PlusOutlined, DeleteOutlined } from '@ant-design/icons';

export default () => {
  const { fields, setFields } = useModel('vanbang'); // Kết nối với model vanbang
  const [form] = Form.useForm();

  const handleAdd = (values: any) => {
    const newField = { 
      ...values, 
      id: Date.now().toString() 
    };
    setFields([...fields, newField]); // Cập nhật danh sách trường động vào model
    form.resetFields();
    message.success('Đã thêm trường thông tin mới!');
  };

  const columns = [
    { title: 'Tên trường (Nhãn)', dataIndex: 'name', key: 'name' },
    { title: 'Kiểu dữ liệu', dataIndex: 'type', key: 'type' },
    {
      title: 'Hành động',
      key: 'action',
      render: (_: any, record: any) => (
        <Button 
          danger 
          icon={<DeleteOutlined />} 
          onClick={() => setFields(fields.filter(f => f.id !== record.id))} 
        >
          Xóa
        </Button>
      ),
    },
  ];

  return (
    <Card title="Cấu hình biểu mẫu phụ lục văn bằng">
      <Form form={form} layout="inline" onFinish={handleAdd} style={{ marginBottom: 20 }}>
        <Form.Item name="name" rules={[{ required: true, message: 'Nhập tên trường' }]}>
          <Input placeholder="Ví dụ: Nơi sinh, Hệ đào tạo..." />
        </Form.Item>
        <Form.Item name="type" initialValue="String">
          <Select style={{ width: 150 }}>
            <Select.Option value="String">Văn bản (String)</Select.Option>
            <Select.Option value="Number">Số (Number)</Select.Option>
            <Select.Option value="Date">Ngày tháng (Date)</Select.Option>
          </Select>
        </Form.Item>
        <Button type="primary" icon={<PlusOutlined />} htmlType="submit">Thêm trường</Button>
      </Form>

      <Table 
        dataSource={fields} 
        columns={columns} 
        rowKey="id" 
        pagination={false} 
      />
    </Card>
  );
};