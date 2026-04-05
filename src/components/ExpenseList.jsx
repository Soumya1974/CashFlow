import React, { useState } from 'react'
import { useExpenses } from '../context/ExpenseContext';
import toast from 'react-hot-toast';
import { formatCurrency, formatDate, getcategoryTextColor } from '../utils/expenses';
import { Trash2 } from 'lucide-react';

const ExpenseList = () => {

    const { expenses, deleteExpense } = useExpenses();
    const [categoryFilter, setCategoryFilter] = useState("all");

    const categoryOptions = [
        { value: "all", label: "All Categories" },
        { value: "food", label: "Food & Dine" },
        { value: "transport", label: "Transportation" },
        { value: "entertainment", label: "Entertainment" },
        { value: "education", label: "Education" },
        { value: "shopping", label: "Shopping" },
        { value: "utilities", label: "Utilities" },
        { value: "health", label: "Health & Medicine" },
        { value: "other", label: "Other" },
    ];

    const filterExpenses = expenses.filter((expense) => categoryFilter === 'all' || expense.category === categoryFilter);

    const sortedExpenses = [...filterExpenses].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    const handleDelete = (id) => {
        deleteExpense(id);
        toast.success("Expense deleted successfully");
    }

    return (
        <div className='w-full'>
            <div className='flex justify-between items-center mb-4'>
                <h2 className='text-[5vw] md:text-2xl font-semibold text-expense-dark'>
                    Transations
                </h2>
                <select
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                    className='bg-white px-1 md:px-3 py-1 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-expense-light focus:border-transparent duration-200 text-center'
                >
                    {
                        categoryOptions.map((option) =>
                            <option
                                key={option.value}
                                value={option.value}
                            >
                                {option.label}
                            </option>)
                    }
                </select>
            </div>

            {
                sortedExpenses.length === 0 ?
                    (<div className='bg-white rounded-lg shadow-sm p-8 text-center text-gray-500'>
                        <p className='mb-2'>No transaction found</p>
                        {/* {
                            categoryFilter !== "all" && (
                                <p>Add new expenses</p>
                            )
                        } */}
                    </div>

                    ) : (
                        <div className='bg-white rounded-lg shadow-sm overflow-hidden'>
                            <div className='overflow-x-auto'>
                                <table className='min-w-full divide-y divide-gray-200'>

                                    <thead className='bg-gray-100'>
                                        <tr>
                                            <th
                                                scope='col'
                                                className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'
                                            >
                                                Date
                                            </th>
                                            <th
                                                scope='col'
                                                className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'
                                            >
                                                Discription
                                            </th>
                                            <th
                                                scope='col'
                                                className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'
                                            >
                                                Category
                                            </th>
                                            <th
                                                scope='col'
                                                className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'
                                            >
                                                Amount
                                            </th>
                                            <th
                                                scope='col'
                                                className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'
                                            >
                                                Action
                                            </th>
                                        </tr>

                                    </thead>

                                    <tbody className='bg-white divide-y divide-gray-200'>
                                        {
                                            sortedExpenses.map((expense) =>
                                                <tr
                                                    key={expense.id}
                                                    className='hover:gray-50 transition-colors'
                                                >
                                                    <td className='px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900'>
                                                        {formatDate(expense.date)}
                                                    </td>

                                                    <td className='px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900'>
                                                        {expense.description}
                                                    </td>

                                                    <td className='px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900'>
                                                        <span className={`${getcategoryTextColor(expense.category)} font-medium`}>
                                                            {expense.category.charAt(0).toUpperCase() + expense.category.slice(1)}
                                                        </span>
                                                    </td>

                                                    <td className='px-6 py-4 whitespace-nowrap text-sm font-medium'>
                                                        {formatCurrency(expense.amount)}
                                                    </td>

                                                    <td className='px-6 py-4 whitespace-nowrap text-right flex justify-center items-center'>
                                                        <button
                                                            onClick={() => handleDelete(expense.id)}
                                                            className='text-red-500 hover:text-red-800 transition-colors'
                                                        >
                                                            <Trash2 size={18} className='hover:scale-120 hover:cursor-pointer duration-200' />
                                                        </button>
                                                    </td>
                                                </tr>)
                                        }
                                    </tbody>

                                </table>
                            </div>
                        </div>
                    )
            }
        </div>
    );
};

export default ExpenseList