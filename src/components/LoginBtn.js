import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function LoginBtn() {
  const navigate = useNavigate();
  function handleClick(){
    navigate('/logout')
  }
  return (
    <div>
    <h2><strong>LOGGED OUT</strong></h2>
      <button className='success' onClick={handleClick}>login</button>
    </div>
  )
}
