import React from 'react'
import { useExpenses } from '../context/ExpenseContext';
import { formatCurrency, getExpensesBycategory, getTotalExpenses } from '../utils/expenses';
import wallet from '../assets/wallet.svg'
import trendingUP from '../assets/trendingUP.svg'
import trendingDown from '../assets/trendingDown.svg'

const ExpenseSummary = () => {

    const { expenses } = useExpenses();
    const totalExpenses = getTotalExpenses(expenses);
    const categoriesData = getExpensesBycategory(expenses);

    let highestCategory = {
        name: "none",
        amount: 0,
    };

    Object.entries(categoriesData).forEach(([category, amount]) => {
        if (amount > highestCategory.amount) {
            highestCategory = {
                name: category,
                amount: amount
            };
        }
    });
    // console.log(highestCategory);

    return (

        <>
            <style>
                {`
                    @keyframes fadeIn {
                    from {
                        opacity: 0;
                        transform: translateY(10px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                    }
                `}
            </style>
            
            <div className='grid grid-cols-1 md:grid-cols-3 gap-2 md:gap-6 z-10'>

                <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg 
                opacity-0 animate-[fadeIn_0.6s_ease-out_forwards]">
                    <div className='flex items-center space-x-4'>
                        <div className='bg-slate-300 p-3 rounded-full'>
                            <img src={wallet} width={24} />
                        </div>
                        <div>
                            <h3 className='text-sm font-medium text-gray-500'>Total Transations</h3>
                            <p className='text-2xl font-bold text-expense'>
                                {formatCurrency(totalExpenses)}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg 
                opacity-0 animate-[fadeIn_0.6s_ease-out_forwards]">
                    <div className='flex items-center space-x-4'>
                        <div className='bg-red-100 p-3 rounded-full'>
                            <img src={trendingUP} width={24} />
                        </div>
                        <div>
                            <h3 className='text-sm font-medium text-gray-500'>Highest Category</h3>
                            <p className='text-2xl font-bold text-expense'>
                                {highestCategory.name !== "none" ?
                                    (<>
                                        <span className='capitalize'>{highestCategory.name}</span>
                                        <span className='text-sm font-normal text-gray-500 ml-2'>({formatCurrency(highestCategory.amount)})</span>
                                    </>) : "No data"
                                }
                            </p>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg 
                opacity-0 animate-[fadeIn_0.6s_ease-out_forwards]">
                    <div className='flex items-center space-x-4'>
                        <div className='bg-green-100 p-3 rounded-full'>
                            <img src={trendingDown} width={24} />
                        </div>
                        <div>
                            <h3 className='text-sm font-medium text-gray-500'>Total Expenses</h3>
                            <p className='text-2xl font-bold text-expense'>
                                {expenses.length}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
export default ExpenseSummary