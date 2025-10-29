import React from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <div>
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/logout">Logout</Link></li>
        <li><Link to="/login">Login</Link></li>
        <li><Link to="/student/">Student</Link></li>
      </ul>
    </div>
  );
}
