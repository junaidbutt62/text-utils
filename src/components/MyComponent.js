import React, { useState, useEffect } from 'react';

function SimpleDataFetch() {
  const [data, setData] = useState([]);

  useEffect(() => {
    // Define an async function and call it immediately
    const fetchData = async () => {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts');
      const result = await response.json();
      setData(result);
    };

    fetchData();
  }, []); // The empty dependency array means it runs once on mount

  return (
    <div>
      <h1>Posts</h1>
      <ul>
        {data.map(post => (
          <li key={post.id}>{post.title}</li>
        ))}
      </ul>
    </div>
  );
}

export default SimpleDataFetch;
