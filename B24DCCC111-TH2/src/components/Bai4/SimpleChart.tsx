import React from 'react';
import { Progress, Space, Typography } from 'antd';

const { Text } = Typography;

const SimpleChart = ({ data }: { data: { name: string, value: number }[] }) => {
  // Tìm giá trị lớn nhất để tính toán tỷ lệ phần trăm thanh biểu đồ
  const maxValue = Math.max(...data.map(d => d.value), 1);

  return (
    <div style={{ padding: '10px' }}>
      {data.map((item, index) => (
        <div key={index} style={{ marginBottom: 15 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <Text strong>{item.name}</Text>
            <Text type="secondary">{item.value} lượt</Text>
          </div>
          <Progress 
            percent={(item.value / maxValue) * 100} 
            showInfo={false} 
            strokeColor="#1890ff" 
          />
        </div>
      ))}
    </div>
  );
};

export default SimpleChart;