import React from 'react'
import { ExpenseProvider } from '../context/ExpenseContext'
import ExpenseSummary from './ExpenseSummary'
import ExpenseChart from './ExpenseChart'
import ExpenseForm from './ExpenseForm'
import ExpenseList from './ExpenseList'
import IncomeForm from './IncomeForm'
// import LoginComponent from './LoginComponent'

const Dashboard = () => {
  return (
    <div className='space-y-4 md:space-y-8'>

      <ExpenseSummary />

      <div className='grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6'>

        <div className='md:col-span-2 animate-[fadeIn_0.6s_ease-out_forwards]'>

           <ExpenseChart />

        </div>

        <div>

          <ExpenseForm />

        </div>

      </div>

      <ExpenseList />
      
    </div>
  )
}

export default Dashboard