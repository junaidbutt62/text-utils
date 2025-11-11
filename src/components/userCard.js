import React from 'react'

export default function UserCard(props) {
  return (
    <div className='user-card flex flex-col w-1/1 border border-black p-3 justify-center items-center' >
        <img src={props.data.picture.large} alt='image if a user' />
      <h3>{props.data.name.first}</h3>
        <p>Ph no: {props.data.cell}</p>
        <p> Address: {props.data.location.city},{props.data.location.state}</p>
        <p>Email: {props.data.email}</p>
        
    </div>
  )
}
