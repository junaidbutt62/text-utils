import React, { useEffect, useState } from 'react';
import { getRandomUser } from './api/userAPI';
import "./App.css";
import UserCard from './components/userCard';

export default function App() {

const [randomuser, setuser]= useState(null);

 useEffect(()=>{
  getRandomUser().then((users)=>setuser(users.results[0]))
 },[]
)
 const refresh = ()=> {
   getRandomUser().then((users)=>setuser(users.results[0]))
 }

  return (
    <>
      {
        randomuser && <UserCard data={randomuser} />
      }
      <button onClick={refresh} className='btn btn-success '>update user</button>
    </>
  );
}
