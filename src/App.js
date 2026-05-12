import './App.css';
import { useState } from 'react';
import Navbar from './components/Navbar'
import Card from './components/Card'
import Modal from './components/Modal'
import Footer from './components/Footer'

function App() {
  const [modal, setModal] = useState(false)
  return (
    <div className="App">
      <Navbar/>
      <main>
        <Card/>
      </main>
      {modal && <Modal setModal={setModal}/>}
      <Footer/>
      <button onClick={()=>setModal(true)} className='cu_btn'>Create User</button>
    </div>
  );
}

export default App;
