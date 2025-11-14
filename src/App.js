import React, { useEffect, useState } from 'react';
import axios from 'axios';


export default function App() {
  const [userdata, setuserdata] = useState([])
  const [iserror, setiserror] = useState("")
  // useEffect(()=>{
  //   axios.get("https://jsonplaceholder.typicode.com/users")
  //   .then((res)=>setuserdata(res.data))
  //   .catch((error)=>setiserror(error.message))
  // }, [])

  const getapidata = async () => {
    try {
      const res = await axios.get("https://jsonplaceholder.typicode.com/users");
      setuserdata(res.data);
    }
   catch (error) {
    setiserror(error.message)
  }
}

  useEffect(() => {
    getapidata();
  }, [])

  return (
    <div className='main-body '>
      <h1 className='pt-4 text-center text-2xl text-blue-900'>Axios</h1>
      <h1 className='pb-4 text-center text-2xl text-blue-900' >fetching api data through axios</h1>
      {iserror != "" && <h2 className='text-center'>⚠️ {iserror}</h2>}
      <div className='container flex flex-wrap'>
        {
          userdata.map((users) => {
            const { id, name, email, address } = users;
            return <div className='card p-4 w-1/4 ' key={id}>
              <p className='text-xl text-blue-900'>{name}</p>
              <p>{email}</p>
              <p>{address.suite},{address.street}, {address.city}</p>
              <p>{ }</p>
              <p>{ }</p>
            </div>
          })
        }
      </div>
    </div>
  );
}
