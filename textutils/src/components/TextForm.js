import React, {useState} from 'react'



export default function TextForm(props) {
  const handleUpClick =()=>{
    // console.log("uapper case was clicked" + text);
    let newText = text.toUpperCase();
    setTest(newText)
  }

  const handleLowClick =()=>{
    // console.log("uapper case was clicked" + text);
    let newText = text.toLowerCase();
    setTest(newText)
  }

  const handClearClick =()=>{
    // console.log("uapper case was clicked" + text);
    let newText = '';
    setTest(newText)
  }

  const handleOnChange =(event)=>{
    // console.log("On change");
    setTest(event.target.value);
  }

  const [text, setTest] = useState('');
  return (
    <>
      <div className="container">
          <h1>{props.heading}</h1>
          <div className="mb-3">
          <textarea className="form-control" value ={text} onChange={handleOnChange} id="mybox" rows="10"></textarea>
          </div>
          <button className="btn btn-primary mx-1" onClick={handleUpClick}>Convert to uapper case</button>
          <button className="btn btn-primary mx-1" onClick={handleLowClick}>Convert to lower case</button>
          <button className="btn btn-primary mx-1" onClick={handClearClick}>Clear text</button>
      </div>
      <div className="container my-3">
        <h2>Your text summary</h2>
        <p>{text.split(" ").length} words and {text.length} char.</p>
        <p>{0.008 * text.split(" ").length} Minutes to read</p>
        <h2>Preview</h2>
        <p>{text}</p>
      </div>
    </>
  )
}
