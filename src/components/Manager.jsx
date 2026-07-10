import React, { useRef, useState, useEffect } from 'react'
import { ToastContainer, toast } from 'react-toastify';
import { v4 as uuidv4 } from 'uuid';

const Manager = () => {
    const ref = useRef()
    const passwordRef = useRef()
    const [form, setForm] = useState({ site: "", username: "", password: "" })
    const [passwordArray, setPasswordArray] = useState([])
    const getPasswords = async () => {
        let req = await fetch("http://localhost:3000/")
        let passwords = await req.json()
        // let passwords = localStorage.getItem("passwords")
        console.log(passwords)
        setPasswordArray(passwords)
    }

    useEffect(() => {
        getPasswords()
    }, [])

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    const copyText = (text) => {
        toast('Copied to Clipboard!', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light",
        });
        navigator.clipboard.writeText(text)
    }
    const savePassword = async () => {

        if (form.site.length > 3 && form.username.length > 3 && form.password.length) {
            await fetch("http://localhost:3000/", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id:form.id }) })
            

            setPasswordArray([...passwordArray, { ...form, id: uuidv4() }])
            await fetch("http://localhost:3000/", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...form, id: uuidv4() }) })
            // localStorage.setItem("passwords", JSON.stringify([...passwordArray, { ...form, id: uuidv4() }]))
            setForm({ site: "", username: "", password: "" })
        }
        else {
            toast("Password is not defined.")
        }
    }
    const deletePassword = async (id) => {

        const c = confirm("Do you want to delete this password?")
        if (c) {
            let res = await fetch("http://localhost:3000/", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...form, id: uuidv4() }) })
            setPasswordArray([...passwordArray, { id }])
            setPasswordArray(passwordArray.filter(item => item.id !== id))
            // localStorage.setItem("passwords", JSON.stringify(passwordArray.filter(item => item.id !== id)))
        }
    }
    const editPassword = (id) => {
        setForm({...passwordArray.filter(i => i.id == id)[0], id:id})
        setPasswordArray(passwordArray.filter(item => item.id != id))
    }


    const showPassword = () => {
        passwordRef.current.type = "text"
        if (ref.current.src.includes("icons/eye.png")) {
            ref.current.src = "icons/visible.png"
            passwordRef.current.type = "password"
        }
        else {
            ref.current.src = "icons/eye.png"
            passwordRef.current.type = "icons/eye.png"
        }
    }
    return (
        <>
            <ToastContainer
                position="top-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick={false}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
                transition="Bounce"
            />

            <div className="absolute inset-0 -z-10 h-full w-full bg-blue-50 
        bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),
        linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] 
        bg-[size:14px_24px]">

                <div className="absolute left-0 right-0 top-0 -z-10 m-auto 
          h-[310px] w-[310px] rounded-full bg-blue-500 opacity-20 
          blur-[100px]">
                </div>
            </div>


            <div>
                <h1 className="text-4xl font-bold text-center">
                    <span className='text-blue-400'>&lt;</span>
                    <span>Pass</span>
                    <span className='text-blue-400'>OP/&gt;</span>
                </h1>
                <p className="text-blue-800 text-center text-shadow-2xs font-extrabold">Your own Password Manager</p>


                <div className="flex flex-col gap-8 p-4 items-center">
                    <input id='site' onChange={handleChange} value={form.site} name='site' type="text" placeholder='Enter website URL' className=" bg-blue-100 rounded-full border-2 border-blue-500 w-full p-4 py-1" />
                    <div className="flex w-full justify-between gap-4">
                        <input id='username' onChange={handleChange} value={form.username} name='username' type="text" placeholder='Enter your Username' className=' bg-blue-100 rounded-full border-2 border-blue-500 w-full p-4 py-1' />
                        <div className="relative">
                            <input id='password' ref={passwordRef} onChange={handleChange} value={form.password} name='password' type="password" placeholder='Enter Password' className=' bg-blue-100 rounded-full border-2 border-blue-500 w-full p-4 py-1' />
                            <span className="absolute right-[1px] top-[1px] cursor-pointer" onClick={showPassword}>
                                <img className='pt-1.5 pr-1' width={25} ref={ref} src="icons/visible.png" alt="visible" />
                            </span>
                        </div>
                    </div>

                    <button onClick={savePassword} className='bg-blue-950 gap-2 text-white font-bold flex justify-center items-center rounded-full py-2 px-2 w-fit'>
                        <lord-icon
                            src="https://cdn.lordicon.com/efxgwrkc.json"
                            trigger="hover"
                            colors="primary:#9cc2f4">
                        </lord-icon>
                        Add Password</button>
                </div>
                <div className="passwords">
                    <h2 className='font-extrabold font-stretch-50% text-blue-950 hover:font-mono '>Your Passwords</h2>
                    {passwordArray.length === 0 && <div>No Passwords To Show.</div>}
                    {passwordArray.length !== 0 && <table className="table-auto w-full bg-blue-200 font-semibold text-center">
                        <thead>
                            <tr className='bg-blue-300 border-2 border-blue-900'>
                                <th>S.No</th>
                                <th>Site</th>
                                <th>Username</th>
                                <th>Password</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {passwordArray.map((item, index) => {
                                return <tr key={index}>
                                    <td>1</td>
                                    <td>
                                        <div className='flex items-center justify-center'>
                                            <a href={item.site} target='_blank'>{item.site}</a>
                                            <div className="lordCopy size-5 cursor-pointer" onClick={() => copyText(item.site)}>
                                                <lord-icon
                                                    src="https://cdn.lordicon.com/xuoapdes.json"
                                                    trigger="hover"
                                                    colors="primary:#0a2e5c"
                                                    style={{ width: "20px", height: "20px", paddingBottom: "3.5px", paddingLeft: "3px" }}
                                                >
                                                </lord-icon>
                                            </div>
                                        </div>
                                    </td>
                                    <td>
                                        <div className='flex items-center justify-center'>
                                            <span>{item.username}</span>
                                            <div className="lordCopy size-5 cursor-pointer" onClick={() => copyText(item.username)}>
                                                <lord-icon
                                                    src="https://cdn.lordicon.com/xuoapdes.json"
                                                    trigger="hover"
                                                    colors="primary:#0a2e5c"
                                                    style={{ width: "20px", height: "20px", paddingBottom: "3.5px", paddingLeft: "3px" }}
                                                >
                                                </lord-icon>
                                            </div>
                                        </div>
                                    </td>
                                    <td>
                                        <div className='flex items-center justify-center'>
                                            <span>{"*".repeat(item.password.length)}</span>
                                            <div className="lordCopy size-5 cursor-pointer" onClick={() => copyText(item.password)}>
                                                <lord-icon
                                                    src="https://cdn.lordicon.com/xuoapdes.json"
                                                    trigger="hover"
                                                    colors="primary:#0a2e5c"
                                                    style={{ width: "20px", height: "20px", paddingBottom: "3.5px", paddingLeft: "3px" }}
                                                >
                                                </lord-icon>
                                            </div>
                                        </div>
                                    </td>
                                    <td>
                                        <div className='flex items-center justify-around'>
                                            <span className='cursor-pointer' onClick={() => editPassword(item.id)}>Edit</span>
                                            <span className='cursor-pointer' onClick={() => deletePassword(item.id)}>
                                                <lord-icon
                                                    src="https://cdn.lordicon.com/xyfswyxf.json"
                                                    trigger="hover"
                                                    colors="primary:#0a2e5c">
                                                </lord-icon>
                                            </span>
                                        </div>
                                    </td>
                                </tr>
                            })}
                        </tbody>
                    </table>}

                </div>
            </div>

        </>
    )
}

export default Manager
