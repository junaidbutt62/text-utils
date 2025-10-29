import React from 'react'
import { useNavigate } from 'react-router-dom'
import LoginBtn from './LoginBtn';

export default function LogoutBtn() {
  const navigate = useNavigate();
  function handleClick (){
    navigate('/login')
  }

  return (
    <div>
        <h2>You're <strong>logged in</strong></h2>
      <button className='danger' onClick={handleClick} >logout</button>
    </div>
  )
}
