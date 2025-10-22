import './App.css';
import Greeting from './components/Greeting';
import NewComponent from './components/NewComponent';

function App() {
  return (
    <>
    <Greeting/>
    <NewComponent title='This is a tilte' description='tilte and discription using props'/>
    </>
  );
}

export default App;
