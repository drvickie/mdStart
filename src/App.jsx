import React, { useState } from 'react'
import { marked } from 'marked';
import Markdown from 'react-markdown';
import './App.css';

function App() {
  const [markdown, setMarkdown] = useState("Type here...")
function handleChange(e) {setMarkdown(e.target.value)}
  return (
    <>
      <div className='app'>
       <textarea className='texts' onChange={handleChange} value={markdown}/>
       {/* <div className="'preview' 'flex1'" dangerouslySetInnerHTML={{__html: marked(markdown)}}/> */}
    
      <div className="preview">
        <Markdown>{markdown}</Markdown>
      </div>
      </div>
    </>
  )
}

export default App
