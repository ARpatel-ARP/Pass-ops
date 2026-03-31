import React, { use } from 'react'
import { useRef } from 'react';
import { useState } from 'react';
import { useEffect } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import { v4 as uuidv4 } from 'uuid';

const Manager = () => {
  const ref = useRef();
  const passwordRef = useRef();

  const [form, setform] = useState({ site: "", username: "", password: "" })
  const [passwordArray, setpasswordArray] = useState([])

  useEffect(() => {
    let passwords = localStorage.getItem("passwords");
    let passwordsArray;
    if (passwords) {
      setpasswordArray(JSON.parse(passwords));
    }
    else {

    }
  }, []);

  const copyText = (text) => {
    toast.success('Text copied to clipboard!', {
      position: "top-right",
      autoClose: 2000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "light",
    });
    navigator.clipboard.writeText(text);
  }

  const showPassword = () => {
    passwordRef.current.type = passwordRef.current.type === "password" ? "text" : "password";
    if (ref.current.src.includes("icons/eyeoff.svg")) {
      ref.current.src = "icons/eye.svg";
    }
    else {
      ref.current.src = "icons/eyeoff.svg";
    }
  }
  const savePassword = () => {
    if (form.site.length > 3 && form.username.length > 3 && form.password.length > 3) {
    setpasswordArray([...passwordArray, {...form, id: uuidv4()}]);
    localStorage.setItem("passwords", JSON.stringify([...passwordArray, {...form, id: uuidv4()}]));
    setform({ site: "", username: "", password: "" })
    toast.success('Password saved successfully!', {
      position: "top-right",
      autoClose: 2000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
    });

  }
  else {
    toast.error('Please fill in all fields with at least 4 characters.', {
      position: "top-right",
      autoClose: 2000,
      hideProgressBar: false,
      closeOnClick: false,
    });
  } }

const deletePassword = (id) => {
  if (!confirm("Are you sure you want to delete this password?")) return;

  const updated = passwordArray.filter(item => item.id !== id);

  setpasswordArray(updated);
  localStorage.setItem("passwords", JSON.stringify(updated));
  toast.success('Password deleted successfully!', {
      position: "top-right",
      autoClose: 2000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
    });
  
}


  const editPassword = (id) => {
    setform(passwordArray.filter(i=>i.id === id)[0]);
    // editPassword(id);
  }

  const handleChange = (e) => {
    setform({ ...form, [e.target.name]: e.target.value })
  }

  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
      <div className="    min-h-screen bg-linear-to-br from-slate-200 to-slate-400 flex items-center justify-center">

        <div className=" md:container w-[45ch] min-h-[70ch] md:w-[90ch] shadow-[0_0_50px_rgba(77,170,296,2.5)] m-2 backdrop-blur-lg opacity-50 border-2 border-blue-200 bg-white/30 md:p-12  rounded-2xl  text-center">
          <h1 className="text-xl font-bold  text-blue-600">PASS-OP</h1> 
          <p className="text-slate-800 font-thin mt-1">Secure Password Manager</p>
          <div className=' mx-auto flex flex-col '>

            <input type="text" value={form.site} onChange={handleChange} name='site' className="border border-gray-300 rounded-md bg-slate-500 text-white p-2 m-2" placeholder="Enter website name" />
            <div className="flex flex-col md:flex-row md:space-x-4   ">
              <input type="text" value={form.username} onChange={handleChange} name="username" id="username" className="border md:w-150 border-gray-300 rounded-md bg-slate-500 text-white p-2 m-2" placeholder="Enter username" />
              <div className='relative'>
                <input type="password" ref={passwordRef} value={form.password} onChange={handleChange} name="password" id="password" className="border md:w-80 border-gray-300 rounded-md bg-slate-500 text-white p-2 m-2" placeholder="Enter password" />
                <span className=' showpass absolute right-23 md:right-4 top-4 md:top-4 cursor-pointer ' onClick={showPassword} >
                  <img ref={ref} src="icons/eyeoff.svg" alt="" /> </span>
              </div>
            </div>
          </div>
          <div className="button ml-27 md:ml-65 mt-4">
            <button className="bg-blue-500 gap-x-2  hover:bg-blue-700 text-white font-bold py-2 px-4 rounded" onClick={savePassword}>
              <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="20px" fill="#F3F3F3"><path d="M440-280h80v-160h160v-80H520v-160h-80v160H280v80h160v160Zm40 200q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-80q134 0 227-93t93-227q0-134-93-227t-227-93q-134 0-227 93t-93 227q0 134 93 227t227 93Zm0-320Z" /></svg>
              Add Password</button>
          </div>

            {passwordArray.length === 0 && <p className="text-black font-bold mt-4">No passwords saved yet.</p>}
            {passwordArray.length != 0 &&<div className="passwords bg-slate-400 md:m-10 md:p-4 rounded-lg mt-3 md:mt-8 md:w-[90%] w-fit p-2  border border-red-400 shadow-[0_0_40px_rgba(255,0,0,0.3)] m-3">
            
            {passwordArray.length != 0 && <h2 className="text-xl mt-2 font-bold text-white">Your Saved Passwords</h2>}
            {passwordArray.length != 0 && <table className="table-auto m-4 mx-auto border-collapse border border-slate-400  w-[90%] overflow-hidden rounded-lg">
              <thead className='m-6 bg-blue-600 rounded-lg  '>
                <tr className='md:p-11'>
                  <th className='m-3 py-1.5'>Website</th>
                  <th className='m-3 py-1.5'>Username</th>
                  <th className='m-3 py-1.5'>Password</th>
                  <th className='m-3 py-1.5'>Actions</th>
                </tr>
              </thead>
              <tbody className='mt-4 bg-black rounded-lg  '>
                {passwordArray.map((item, index) => {
                  return (
                    <tr key={index}>
                      <td className=' py-2 border-transparent w-32' >
                        <div className=' copybtn  flex items-center justify-center' onClick={() => { copyText(item.site) }} >
                          <a href={item.site} target="_blank">
                          </a>
                          <span>{item.site}</span>
                          <span className='ml-1 cursor-pointer' ><svg xmlns="http://www.w3.org/2000/svg" height="14px" viewBox="0 -960 960 960" width="14px" fill="#EFEFEF"><path d="M760-200H320q-33 0-56.5-23.5T240-280v-560q0-33 23.5-56.5T320-920h280l240 240v400q0 33-23.5 56.5T760-200ZM560-640v-200H320v560h440v-360H560ZM160-40q-33 0-56.5-23.5T80-120v-560h80v560h440v80H160Zm160-800v200-200 560-560Z" /></svg>
                          </span>
                        </div>
                      </td>
                      <td className='py-2 border-transparent w-32' >
                        <div className=' copybtn  flex items-center justify-center' onClick={() => { copyText(item.username) }} >
                          <a href={item.username} target="_blank">
                          </a>
                          <span>{item.username}</span>
                          <span className='ml-1 cursor-pointer' ><svg xmlns="http://www.w3.org/2000/svg" height="14px" viewBox="0 -960 960 960" width="14px" fill="#EFEFEF"><path d="M760-200H320q-33 0-56.5-23.5T240-280v-560q0-33 23.5-56.5T320-920h280l240 240v400q0 33-23.5 56.5T760-200ZM560-640v-200H320v560h440v-360H560ZM160-40q-33 0-56.5-23.5T80-120v-560h80v560h440v80H160Zm160-800v200-200 560-560Z" /></svg>
                          </span>
                        </div>
                      </td>
                      <td className='py-2 border-transparent w-32' >
                        <div className=' copybtn  flex items-center justify-center' onClick={() => { copyText(item.password) }} >
                          <a href={item.password} target="_blank">
                          </a>
                          <span>{item.password}</span>
                          <span className='ml-1 cursor-pointer' ><svg xmlns="http://www.w3.org/2000/svg" height="14px" viewBox="0 -960 960 960" width="14px" fill="#EFEFEF"><path d="M760-200H320q-33 0-56.5-23.5T240-280v-560q0-33 23.5-56.5T320-920h280l240 240v400q0 33-23.5 56.5T760-200ZM560-640v-200H320v560h440v-360H560ZM160-40q-33 0-56.5-23.5T80-120v-560h80v560h440v80H160Zm160-800v200-200 560-560Z" /></svg>
                          </span>
                        </div>
                      </td>

                        <td className=' Actions py-2.5 border-transparent md:w-33 flex items-center justify-center' >
                          <button>
                          <span className=' delete ml-1 cursor-pointer' onClick={() => {deletePassword(item.id)
  
                          }}>
                            <svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#F3F3F3"><path d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z"/></svg>
                            
                          </span>
                          </button>

                          <button>
                            <span className='edit ml-1 cursor-pointer' onClick={() => {editPassword(item.id)
                          }}>
                            <svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#F3F3F3"><path d="M200-200h57l391-391-57-57-391 391v57Zm-80 80v-170l528-527q12-11 26.5-17t30.5-6q16 0 31 6t26 18l55 56q12 11 17.5 26t5.5 30q0 16-5.5 30.5T817-647L290-120H120Zm640-584-56-56 56 56Zm-141 85-28-29 57 57-29-28Z"/></svg>

                          </span>
                            </button>
                        </td>
                    </tr>
                  )
                })}

              </tbody>
            </table>}
            </div>}
          </div>
      </div>
    </>
  )
}

export default Manager
