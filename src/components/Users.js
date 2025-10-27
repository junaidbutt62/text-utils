import React from 'react';

export default function Users() {
  const users = {
    name: 'Ali',
    email: 'ali@gmail.com'
  };

  return (
    <div>
      <p>Name: {users.name}</p>
      <p>Email: {users.email}</p>
    </div>
  );
}
