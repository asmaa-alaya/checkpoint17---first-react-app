import logo from './logo.svg';
import './App.css';
import Mynav from './component/Mynav';
import 'bootstrap/dist/css/bootstrap.min.css';
import Myheader from './component/Myheader';
import Mybody from './component/Mybody';
import Myfooter from './component/Myfooter';

function App() {
  return (
    <div className="App" style={{margin:"30px 200px"}}>
    <Mynav/>
    <Myheader/>
    <Mybody/>
    <Myfooter/>

    </div>
  );
}

export default App;
