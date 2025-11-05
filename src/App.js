import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { decrement, increment, incrementByAmount, reset } from './features/counter/counterSlice';

export default function App() {
  const [amount, setamount]= useState(0)
  const count = useSelector((state)=>state.counter.value);
  const dispatch = useDispatch();

  function handleincreamentclick() {
    dispatch(increment());
  }

  function handledecreamentclick() {
    dispatch(decrement());
  }
  function handleresetclick() {
    dispatch(reset());
  }
  function handlepayloadclick() {
    dispatch(incrementByAmount(amount));
  }
  return (
    <div>
     <button onClick={handleincreamentclick}>
      +
     </button>
     <p>
      count:  {count}
     </p>
     <button onClick={handledecreamentclick}>
      -
     </button>
     <br/>
     <br/>
     <button onClick={handleresetclick}>
      reset
     </button>
     <br/>
     <br/>
    <input type='number' onChange={(e)=>setamount(e.target.value)} />
    <button onClick={handlepayloadclick}>increment By Amount</button>
    </div> 
  );
}
