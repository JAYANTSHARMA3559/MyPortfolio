import React from 'react'
import { navIcons, navLinks } from '../constants'
import dayjs from 'dayjs';

export const Navbar = () => {
  return (
    <nav>
        <div>
            <img src="/images/logo.svg" alt="Logo" />
            <p className='font-bold'>Jayant's Portfolio</p>
            <ul>
                {navLinks.map(({id ,name})=> (
                <li key={id}>
                    <p>{name}</p>
                    </li>
                ))}
            </ul>
        </div>
        <div>
            <ul>
                {navIcons.map(({id ,img})=> (
                <li key={id}>
                    <img src={img} className='icon-Hover' alt="Icon-$id"/>
                    </li>
                ))}
            </ul>
            <time>{dayjs().format('DD-MMMM-YYYY HH:mm A')}</time>
        </div>

    </nav>
  )
}

export default Navbar