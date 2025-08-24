// ChartComponent.js
import React, { useContext } from 'react';
import { Doughnut, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { ExpenceContext } from '../context/ContextProvider';
import './ChartComponent.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

const ChartComponent = () => {
  const { state } = useContext(ExpenceContext);
  
  // Calculate data for charts
  const income = state.transactions
    .filter(item => item.amount > 0)
    .reduce((acc, item) => acc + item.amount, 0);
    
  const expenses = state.transactions
    .filter(item => item.amount < 0)
    .reduce((acc, item) => acc + Math.abs(item.amount), 0);
  
  // Doughnut chart data
  const doughnutData = {
    labels: ['Income', 'Expenses'],
    datasets: [
      {
        data: [income, expenses],
        backgroundColor: ['#4caf50', '#f44336'],
        borderWidth: 0,
        hoverOffset: 10,
      },
    ],
  };
  
  const doughnutOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'bottom',
      },
    },
    cutout: '70%',
  };
  
  // Bar chart data (last 5 transactions)
  const recentTransactions = state.transactions.slice(0, 5);
  const barData = {
    labels: recentTransactions.map(t => t.description),
    datasets: [
      {
        label: 'Amount',
        data: recentTransactions.map(t => Math.abs(t.amount)),
        backgroundColor: recentTransactions.map(t => t.amount > 0 ? '#4caf50' : '#f44336'),
        borderWidth: 0,
        borderRadius: 5,
      },
    ],
  };
  
  const barOptions = {
    responsive: true,
    plugins: {
      legend: {
        display: false,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          drawBorder: false,
        },
      },
      x: {
        grid: {
          display: false,
        },
      },
    },
  };

  return (
    <div className="charts-container">
      <div className="chart-card">
        <h3>Income vs Expenses</h3>
        <div className="chart-wrapper">
          <Doughnut data={doughnutData} options={doughnutOptions} />
          <div className="chart-center-text">
            <span>Total</span>
            <span>${(income - expenses).toFixed(2)}</span>
          </div>
        </div>
      </div>
      
      <div className="chart-card">
        <h3>Recent Transactions</h3>
        <div className="chart-wrapper">
          <Bar data={barData} options={barOptions} />
        </div>
      </div>
    </div>
  );
};

export default ChartComponent;