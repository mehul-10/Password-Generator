import { useState,useCallback,useEffect,useRef, use } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
const[length,setLength]=useState(8);
const[numberAllowed,setNumberAllowed]=useState(false);
const[charAllowed,setCharAllowed]=useState(false);
const[password,setPassword]=useState("");

//useref hook
const passwordRef=useRef(null);

const generatePassword=useCallback(() => {
  let pass="";
  let str="AaBbCcDdEeFfGgHhIiJjKkLlMmNnOoPpQqRrSsTtUuVvWwXxYyZz";
  if (numberAllowed) str+="0123456789";
  if (charAllowed) str+="!@#$%^&*()-+";

for(let i=0;i<length;i++){
pass += str[Math.floor(Math.random() * str.length)];
}
setPassword(pass);

}  , [length, numberAllowed, charAllowed,setPassword])

const copyPassword=useCallback(() => {
  passwordRef.current?.select();
  passwordRef.current?.setSelectionRange(0, 25) ;
window.navigator.clipboard.writeText(password);
}, [password]);

useEffect(() => {
  generatePassword();
 }, [length, numberAllowed, charAllowed, generatePassword])

  return (
  <>
    <div className="min-h-screen bg-cover bg-center flex items-center justify-center" style={{ backgroundImage: `url(http://www.pixelstalk.net/wp-content/uploads/2016/06/Free-Download-Gif-Pictures.gif)` }}>
<div className='w-full max-w-md mx-auto shadow-md rounded-lg px-6 py-5 my-8 bg-gray-800'>
  
  <h1 className='text-3xl font-bold text-white text-center mb-4 my-3'>
    Password Generator
  </h1>

  <div className='flex shadow rounded-xl overflow-hidden'>
    <input 
      type='text'
      value={password}
      readOnly
      ref={passwordRef}
      placeholder='Password'
      className='w-full px-4 py-2 my-2 bg-white text-gray-800 outline-none rounded-l-2xl'
    />
    <button
     className='bg-blue-500 text-white px-4 py-2 my-2 rounded-r-2xl hover:bg-blue-600 transition-colors duration-300'
     onClick={copyPassword}
    >
      Copy
    </button>
  </div>
<div className='flex text-sm gap-x-2'>
  <div className='flex items-center gap-x-1'>
    <input type='range' min="4" max="25" value={length} onChange={(e) => setLength(e.target.value)} />
    <label className='text-orange-500'>length: {length}</label>
  </div>
  <div className='flex items-center gap-x-1'>
    <input type='checkbox' checked={numberAllowed} onChange={() => setNumberAllowed((prev) => !prev)} />
    <label className='text-orange-500'>Include Numbers</label>
  </div>
  <div className='flex items-center gap-x-1'>
    <input type='checkbox' checked={charAllowed} onChange={() => setCharAllowed((prev) => !prev)} />
    <label className='text-orange-500'>Include Characters</label>
  </div>
</div>
</div>
    </div>
  </>
)
}

export default App
