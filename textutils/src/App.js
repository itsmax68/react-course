import './App.css';
// import About from './components/About';
import Navbar from './components/Navbar';
import TextForm from './components/TextForm';
import React, { useState } from 'react';
import Alert from './components/Alert'



function App() {
  const [mode, setmode] = useState('light');
  const [alert, setAlert] = useState(null);

  const showAlert =(message,type) =>{
    setAlert({
      msg: message,
      type: type
    })
  }

  const toggleMode = () =>{
    if(mode === 'light'){
      setmode ('dark')
      document.body.style.backgroundColor ='#212529';
    }
    else{
      setmode ('light')
      document.body.style.backgroundColor ='light';
    }
  }

  return (
    <>
      <Navbar title="Textutils" abouttext="About" mode={mode} toggleMode = {toggleMode} />
      <Alert alert={alert}/>
      <div className="container my-3" >
        <TextForm heading ="Enter the text to analize below" mode={mode}/>
        {/* <About/> */}
      </div>
    </>
  );
}

export default App;
