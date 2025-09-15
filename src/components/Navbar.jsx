import React from 'react'
import { NavLink} from 'react-router-dom';

const Navbar = () => {
  return (
    <div className='flex flex-row rounded-2xl justify-between gap-4 p-2 bg-gray-800 text-white'>
      <NavLink to="/">
       Home
       </NavLink>

      <NavLink to="/pastes">
        Pastes
      </NavLink>
    </div>
  )
}

export default Navbar;