import React, { useState } from 'react';
import SimpleDataFetch from './components/MyComponent';

export default function App() {
  const [Count, setCount] = useState(0);

  return (
    <div>
      <p>you have clicked {Count} times</p>
      <button onClick={()=>setCount(Count+1)}>increament</button>

      <SimpleDataFetch />
    </div>
  );
}
