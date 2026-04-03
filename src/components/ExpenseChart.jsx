import React, { useState } from 'react'
import { useExpenses } from '../context/ExpenseContext'
import { getChartData, getExpensesByMonth } from '../utils/expenses';
import PieChart from '../assets/pieChart.svg';
import barChart from '../assets/barChart.svg';
import ExpensePieChart from './ExpensePieChart';
import ExpenseBarChart from './ExpenseBarChart';

const ExpenseChart = () => {

    const { expenses } = useExpenses();
    const [chartType, setChartType] = useState("pie");
    const chartData = getChartData(expenses);
    const monthlyData = getExpensesByMonth(expenses);

    if (expenses.length === 0) {
        return (

            <div className='bg-white rounded-lg text-center shadow-md p-6'>
                <h2 className='md:text-2xl text-md font-semibold text-expense-dark mb-4'>
                    Expense Charts
                </h2>
                <div className='flex justify-center mb-6 space-x-4'>

                    <button onClick={() => setChartType("pie")} className={`flex items-center hover:shadow-md shadow-gray-500 duration-200 px-4 py-2 gap-2 rounded-md cursor-pointer hover:scale-105 transition-all ${chartType === "pie" ? "bg-expense text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                        }`}>
                        <img src={PieChart} width={25} />
                        <span>Pie Chart</span>
                    </button>

                    <button onClick={() => setChartType("bar")} className={`flex items-center px-4 py-2 gap-2 rounded-md cursor-pointer hover:scale-105 hover:shadow-md shadow-gray-500 duration-200 transition-all ${chartType === "bar" ? "bg-expense text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200 hover:shadow-md shadow-gray-500 duration-200"
                        }`}>
                        <img src={barChart} width={25} />
                        <span>Bar Chart</span>
                    </button>

                </div>
                <p className='text-gray-500'>
                    Add some expenses to explore analytics
                </p>
            </div>
        )
    }

    return (
        <div className='bg-white rounded-lg shadow-md p-6'>
            <h2 className='text-2xl font-semibold text-expense-dark mb-4'>Expense Analytics</h2>

            <div className='flex justify-center mb-6 space-x-4'>

                <button onClick={() => setChartType("pie")} className={`flex items-center px-4 py-2 gap-2 rounded-md cursor-pointer hover:scale-105 duration-200 transition-all ${chartType === "pie" ? "bg-expense text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}>
                    <img src={PieChart} width={25} />
                    <span>Pie Chart</span>
                </button>

                <button onClick={() => setChartType("bar")} className={`flex items-center px-4 py-2 gap-2 rounded-md cursor-pointer hover:scale-105 duration-200 transition-all ${chartType === "bar" ? "bg-expense text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}>
                    <img src={barChart} width={25} />
                    <span>Bar Chart</span>
                </button>

            </div>

            <div>
                {
                    chartType === "pie" ?
                        (<ExpensePieChart data={chartData} />)
                        :
                        (<ExpenseBarChart data={monthlyData} />)
                }
            </div>
        </div>
    )
}

export default ExpenseChart