import React, { useEffect, useState } from 'react';
import getUsers from './api/userAPI';
import PostCard from './components/postCard';
import "./App.css";

export default function App() {

const [usersdata, setdata]= useState(null)

 useEffect(()=>{

  getUsers().then((users)=>setdata(users))
 },[]
)
  return (
    <>
      {
      usersdata ? usersdata.map((e)=> <PostCard title={e.name} body={e.email} /> ) : <p>no data found</p>
      
      }
    </>
  );
}
