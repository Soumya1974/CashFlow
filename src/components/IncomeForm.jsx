import React from 'react'

const IncomeForm = () => {
    return (
        <div className='bg-white rounded-lg shadow-md p-6 w-full mx-auto max-w-md'>

            <h2 className='text-lg md:text-2xl font-semibold text-expense-dark mb-6 text-center'>Add Income</h2>

            <form className='space-y-4' >

                <div>

                    <label htmlFor="amount" className='block text-sm text-gray-700 font-medium mb-1'>
                        Amount
                    </label>

                    <input
                        type="number"
                        id='amount'
                        placeholder='₹0.00'
                        // value={amount}
                        // onChange={(e) => setAmount(e.target.value)}
                        className='w-full px-4 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring focus:ring-expense-light focus:border-transparent duration-200 hover:border-gray-500'
                        // disabled={isSubmitting}
                    />

                </div>

                <button
                    type='submit'
                    className='w-full bg-expense text-white py-2 px-4 rounded-md hover:bg-expense-dark transition-all hover:scale-103 hover:shadow-md shadow-gray-500 duration-200'
                    // disabled={isSubmitting}
                >
                    {/* {isSubmitting ? "Wait a sec..." : "Add expense >"} */}
                    Add income 

                </button>


            </form >

            <div>
                <h1>
                    Total income
                </h1>
                <h1>
                    Total Expenditure
                </h1>
                <h1>
                    Remaining
                </h1>
            </div>

        </div >
    )
}

export default IncomeForm