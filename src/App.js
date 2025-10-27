import React from 'react';
import WithLoader from './components/WithLoader';
import Users from './components/Users';

const UsersWithLoader = WithLoader(Users);

export default function App() {
  return (
    <div>
      <UsersWithLoader />
    </div>
  );
}
