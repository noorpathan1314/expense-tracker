// TransactionForm.js
import React, { useContext, useState } from "react";
import { ExpenceContext } from "../context/ContextProvider";
import './TransactionForm.css';

const TransactionForm = () => {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("expense");
  const { dispatch } = useContext(ExpenceContext);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!description.trim() || !amount) return;
    
    const newTransaction = {
      id: Date.now(),
      description,
      amount: type === "expense" ? -Math.abs(Number(amount)) : Number(amount),
      type,
    };
    dispatch({ type: "ADD_TRANSACTION", payload: newTransaction });
    setDescription("");
    setAmount("");
  };

  return (
    <div className="transaction-form-card">
      <h2>Add Transaction</h2>
      <form onSubmit={handleSubmit} className="transaction-form">
        <div className="form-group">
          <label>Description</label>
          <input
            type="text"
            placeholder="Enter description..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </div>
        
        <div className="form-group">
          <label>Amount ($)</label>
          <input
            type="number"
            placeholder="0.00"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            min="0"
            step="0.01"
            required
          />
        </div>
        
        <div className="form-group">
          <label>Type</label>
          <div className="type-selector">
            <button 
              type="button"
              className={type === "income" ? "type-btn active" : "type-btn"}
              onClick={() => setType("income")}
            >
              Income
            </button>
            <button 
              type="button"
              className={type === "expense" ? "type-btn active" : "type-btn"}
              onClick={() => setType("expense")}
            >
              Expense
            </button>
          </div>
        </div>
        
        <button type="submit" className="submit-btn">
          Add Transaction
        </button>
      </form>
    </div>
  );
};

export default TransactionForm;