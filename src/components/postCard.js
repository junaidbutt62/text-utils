import React from 'react'

export default function PostCard (props) {
  return (
    <div className='post-card'>
      <h1>{props.title}</h1>
      <p>{props.body}</p>
    </div>
  )
}
