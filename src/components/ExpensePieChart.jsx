import React from 'react'
import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';

const CATEGORY_COLORS = {
  Food: "#F16D34",
  Transport: "#D75656",
  Entertainment: "#4C8CE4",
  Education: "#574964",
  Utilities: "#003049",
  Health: "#237227",
  Shopping: "#8A7650",
  Other: "#547792",
};

const ExpensePieChart = ({ data }) => {

  if (data.length === 0) {
    return (
      <div className='text-center text-gray-500'>
        No expenses to display
      </div>
    );
  }

  const getColor = (name) => {
    return CATEGORY_COLORS[name] || "#8E9196";
  }

  const CustomTooltip = ({ active, payload }) => {
    
    if (active && payload && payload.length) {
      const { name, value } = payload[0].payload;
      const total = data.reduce((sum, item) => sum + item.value, 0);
      const percentage = ((value / total) * 100).toFixed(0);

      return (
        <div className='bg-white p-4 rounded-md shadow-md border border-gray-100'>
          <p className='font-medium'>{name}</p>
          <p className='text-lg'>
            ₹{value.toFixed(2)}
            <span className='text-sm text-gray-500 ml-1'>({percentage}%)</span>
          </p>
        </div>
      )
    }
    return null;
  }

  return <ResponsiveContainer width="100%" height={300}>
    <PieChart>
      <Pie
        data={data}
        cx="50%"
        cy="50%"
        labelLine={false}
        outerRadius={90}
        dataKey="value"
        isAnimationActive={true}
        animationDuration={1300}
        animationBegin={0}
        animationEasing="ease-in-out"
      >
        {data.map((entry, index) => (
          <Cell
            key={`cell-${index}`}
            fill={getColor(entry.name)}
            style={{
              transition: "transform 0.3s ease, opacity 0.3s ease",
              cursor: "pointer"
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = "scale(1.08)";
              e.target.style.opacity = "0.9";
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = "scale(1)";
              e.target.style.opacity = "1";
            }}
          />
        ))}
      </Pie>

      <Tooltip content={<CustomTooltip />} /> { }

      <Legend
        layout="horizontal"
        verticalAlign="bottom"
        align="center"
        formatter={(value) => (
          <span className='text-sm font-medium'>{value}</span>
        )}
      />

    </PieChart>
  </ResponsiveContainer>
}

export default ExpensePieChart