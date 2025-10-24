import './App.css';
import Greeting from './components/Greeting';
import NewComponent from './components/NewComponent';
import Gallery from './components/Data';
import NewGallery from './components/NewData';
import { useState } from 'react';
import LoginBtn from './components/LoginBtn';
import LogoutBtn from './components/LogoutBtn';

function App() {
  //now by using logical operator and early return
  const [isLoggedIn, setLoggedIn] = useState(true);
  if (!isLoggedIn) {
    return (
      <LoginBtn />
    );
  }
  return (
    <>
      {isLoggedIn && <LogoutBtn />}
    </>
  )









  //now by using ternary operator
  //  const [isLoggedIn, setLoggedIn]=useState(true);
  //  return(
  //    <>
  //    {isLoggedIn ? <LogoutBtn/> : <LoginBtn/>}
  //    </>
  //  );









  //conditional rendering by using if condition
  //  const [isLoggedIn, setLoggedIn]=useState(false);
  //    if (isLoggedIn) {
  //      return(
  //        <>
  //          <LogoutBtn />
  //          <Greeting />
  //          <NewComponent title='This is a tilte' description='tilte and discription using props' />
  //          <br />
  //          <hr />
  //          <div className='container'>
  //            {/*this will not change the sculpture as it will not rerender the component */}
  //            <h1 className='text-center fw-bold'>component by using variable</h1>
  //            <Gallery />
  //            <br />
  //           <br />
  //            {/*this will  change the sculpture as it will  rerender the component */}
  //            <h1 className='text-center fw-bold'>component by using usestate hook</h1>
  //            <NewGallery />
  //          </div>
  //        </>
  //      );
  //      
  //    } else {
  //      return(
  //        <>
  //          <LoginBtn />
  //          <Greeting />
  //          <NewComponent title='This is a tilte' description='tilte and discription using props' />
  //          <br />
  //          <hr />
  //          <div className='container'>
  //            {/*this will not change the sculpture as it will not rerender the component */}
  //            <h1 className='text-center fw-bold'>component by using variable</h1>
  //            <Gallery />
  //            <br />
  //            <br />
  //            {/*this will  change the sculpture as it will  rerender the component */}
  //            <h1 className='text-center fw-bold'>component by using usestate hook</h1>
  //           <NewGallery />
  //          </div>
  //        </>
  //      );
  //    }





}

export default App;
