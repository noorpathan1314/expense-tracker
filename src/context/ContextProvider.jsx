// ContextProvider.js
import React, { createContext, useReducer } from "react";

export const ExpenceContext = createContext();

const initialState = {
  transactions: [],
};

const reducerFunction = (state, action) => {
  if(action.type === "ADD_TRANSACTION"){
    return {
      ...state,
      transactions: [action.payload, ...state.transactions]
    };
  }
  if(action.type === "DELETE"){
    return {
      ...state,
      transactions: state.transactions.filter((tran) => tran.id !== action.payload.id)
    };
  }
  return state;
};

const ContextProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducerFunction, initialState);

  return (
    <ExpenceContext.Provider value={{ state, dispatch}}>
      {children}
    </ExpenceContext.Provider>
  );
};

export default ContextProvider;