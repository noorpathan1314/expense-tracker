// TransactionList.js
import React, { useContext } from 'react';
import { ExpenceContext } from '../context/ContextProvider';
import './TransactionList.css';

const TransactionList = () => {
  const {state, dispatch} = useContext(ExpenceContext);
  
  const handleDelete = (id) => {
    dispatch({
      type: "DELETE",
      payload: { id }
    });
  };

  return (
    <div className="transaction-list-card">
      <h2>Transaction History</h2>

      {state.transactions.length === 0 ? (
        <p className="no-transactions">No transactions yet</p>
      ) : (
        <ul className="transaction-list">
          {state.transactions.map((tran) => (
            <li key={tran.id} className={`transaction-item ${tran.amount > 0 ? 'income' : 'expense'}`}>
              <div className="transaction-info">
                <span className="description">{tran.description}</span>
                <span className="amount">${Math.abs(tran.amount).toFixed(2)}</span>
              </div>
              <button 
                onClick={() => handleDelete(tran.id)}
                className="delete-btn"
                aria-label="Delete transaction"
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default TransactionList;