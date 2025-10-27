import React, { useState, useEffect } from 'react';

const WithLoader = (WrappedComponent) => {
  const LoaderComponent = (props) => {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
      const timer = setTimeout(() => {
        setLoading(false);
      }, 2000);

      return () => clearTimeout(timer);
    }, []);

    return (
      <>
        {loading ? <p>Loading . . .</p> : <WrappedComponent {...props} />}
      </>
    );
  };

  return LoaderComponent;
};

export default WithLoader;
