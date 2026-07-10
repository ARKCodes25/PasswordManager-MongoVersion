import React from 'react'
const Navbar = () => {
  return (
    <nav className='bg-blue-950 text-white'>
      <div className='mycontainer flex justify-between items-center px-4 py-5 h-14'>
        <div className='logo font-bold text-white text-2xl'>
          <span className='text-blue-400'>&lt;</span>
          <span>Pass</span>
          <span className='text-blue-400'>OP/&gt;</span>
        </div>
        <ul className='flex gap-4'>
          <li><a className='hover:font-bold' href='/'>Home</a></li>
          <li><a className='hover:font-bold' href='#'>About</a></li>
          <li><a className='hover:font-bold' href='#'>Contact</a></li>
        </ul>
          <button className='flex gap-2'><a href="https://github.com/ARKCodes25/PasswordManager">Github</a>
          <img className='invert' height={20} width={20} src="icons/github.png" alt="" />
        </button>
      </div>
    </nav>
  )
}

export default Navbar
