// App.js
import React from 'react';
import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';
import Balance from './components/Balance';
import ChartComponent from './components/ChartComponent';

const App = () => {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Expense Tracker</h1>
        <p>Track your income and expenses</p>
      </header>
      
      <div className="app-content">
        <div className="left-panel">
          <Balance/>
          <ChartComponent/>
        </div>
        
        <div className="right-panel">
          <TransactionForm/>
          <TransactionList/>
        </div>
      </div>
    </div>
  )
}

export default App;