import React, { useState } from 'react'
import { useExpenses } from '../context/ExpenseContext'
import toast from 'react-hot-toast';

const ExpenseForm = () => {

  const { addExpense } = useExpenses();
  const [description, setDiscription] = useState("");
  // console.log(description);
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("food");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const categoryOptions = [
    { value: "food", label: "Food & Dine" },
    { value: "transport", label: "Transportation" },
    { value: "entertainment", label: "Entertainment" },
    { value: "education", label: "Education" },
    { value: "shopping", label: "Shopping" },
    { value: "utilities", label: "Utilities" },
    { value: "health", label: "Health & Medicine" },
    { value: "other", label: "Other" },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {

      if (!description.trim()) {
        throw new Error("Description is required");
      }
      if (!amount || isNaN(Number(amount)) || Number(amount) <= 0) {
        throw new Error("Enter a valid amount");
      }

      addExpense({
        description: description.trim(),
        amount: Number(amount),
        category,
        date,
      })

      toast.success("Expense added successfully");

      setDiscription("");
      setAmount("");
      setCategory("food");
      setDate(new Date().toISOString().split("T")[0]);
      // console.log(description);
      // console.log(category);

    } catch (error) {

      toast.error(error.message);

    } finally {

      setIsSubmitting(false);

    }
  }

  return (

    <div className='bg-white rounded-lg shadow-md p-6 w-full mx-auto max-w-md animate-[fadeIn_0.6s_ease-out_forwards]'>

      <h2 className='text-lg md:text-2xl font-semibold text-expense-dark mb-6 text-center'>Add Expense</h2>

      <form onSubmit={handleSubmit} className='space-y-4' >

        <div>

          <label htmlFor="description" className='block text-sm text-gray-700 font-medium mb-1'>
            Description
          </label>

          <input
            type="text"
            id='description'
            placeholder='Spend on?'
            value={description}
            onChange={
              (e) => {
                const getDesc = (e.target.value);
                if (/[0-9]/.test(getDesc)) {
                  toast.error("Numbers are not allowed");
                  return;
                }
                else{
                  setDiscription(getDesc);
                }
              }
            }
            className='w-full px-4 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring focus:ring-expense-light focus:border-transparent duration-200 hover:border-gray-500'
            disabled={isSubmitting}
          />

        </div>

        <div>

          <label htmlFor="amount" className='block text-sm text-gray-700 font-medium mb-1'>
            Amount
          </label>

          <input
            type="number"
            id='amount'
            placeholder='₹0.00'
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className='w-full px-4 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring focus:ring-expense-light focus:border-transparent duration-200 hover:border-gray-500'
            disabled={isSubmitting}
          />

        </div>

        <div>
          <label htmlFor="category" className='block text-sm text-gray-700 font-medium mb-1'>
            Category
          </label>

          <select
            id='category'
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className='w-full px-4 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring focus:ring-expense-light focus:border-transparent duration-200 hover:border-gray-500'
            disabled={isSubmitting}
          >
            {categoryOptions.map((option) => (
              <option
                key={option.value}
                value={option.value}
              >
                {option.label}
              </option>
            ))}
          </select>

        </div>

        <div>
          <label htmlFor="date" className='block text-sm text-gray-700 font-medium mb-1'>
            Date
          </label>

          <input
            type="date"
            id='date'
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className='w-full px-4 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring focus:ring-expense-light focus:border-transparent duration-200 hover:border-gray-500'
            disabled={isSubmitting}
          />

        </div>

        <button
          type='submit'
          className='w-full bg-expense text-white py-2 px-4 rounded-md hover:bg-expense-dark transition-all hover:scale-103 hover:shadow-md shadow-gray-500 duration-200'
          disabled={isSubmitting}
        >
          {isSubmitting ? "Wait a sec..." : "Add expense >"}

        </button>


      </form >

    </div >

  )
}

export default ExpenseForm