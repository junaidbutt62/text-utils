import React from 'react';
import SimpleDataFetch from './components/MyComponent';
import LogoutBtn from './components/LogoutBtn';
import LoginBtn from './components/LoginBtn';
import {createBrowserRouter, RouterProvider} from 'react-router-dom';
import Navbar from './components/Navbar';
import ParamComp from './components/ParamComp';
const router=createBrowserRouter([
  {
    path:'/',
    element: (
    <div>
      <Navbar/>
      <SimpleDataFetch/>
    </div>)
  },
  {
  path: '/login',
  element: (
    <div>
      <Navbar />
      <LoginBtn />
    </div>
  ),
},
{
  path: '/logout',
  element: (
    <div>
      <Navbar />
      <LogoutBtn />
    </div>
  ),
},
{
  path: '/student/:id',
  element: (
    <div>
      <Navbar />
      <ParamComp />
    </div>
  ),
}

]
);

export default function App() {
  // const [Count, setCount] = useState(0);

  return (
    <div>
      {/* <p>you have clicked {Count} times</p>
      <button onClick={()=>setCount(Count+1)}>increament</button>
      <SimpleDataFetch /> */}

      <RouterProvider router={router}/>
    </div>
  );
}
