// Balance.js
import React, { useContext } from "react";
import { ExpenceContext } from "../context/ContextProvider";
import './Balance.css';

const Balance = () => {
  const { state } = useContext(ExpenceContext);
  const amounts = state.transactions.map((t) => t.amount);
  const total = amounts.reduce((acc, item) => acc + item, 0);

  const income = state.transactions
    .filter((item) => item.amount > 0)
    .reduce((acc, item) => acc + item.amount, 0);

  const expense = state.transactions
    .filter((item) => item.amount < 0)
    .reduce((acc, item) => acc + Math.abs(item.amount), 0);

  return (
    <div className="balance-card">
      <h2>Your Balance</h2>
      <h1 className={total >= 0 ? "positive" : "negative"}>${Math.abs(total).toFixed(2)}</h1>
      
      <div className="balance-details">
        <div className="income-section">
          <h3>Income</h3>
          <p className="amount income">${income.toFixed(2)}</p>
        </div>
        
        <div className="divider"></div>
        
        <div className="expense-section">
          <h3>Expenses</h3>
          <p className="amount expense">${expense.toFixed(2)}</p>
        </div>
      </div>
    </div>
  );
};

export default Balance;