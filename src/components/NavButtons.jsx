import React from 'react'
import { NavLink } from 'react-router-dom'
import { useContext } from 'react';
import { AuthContext } from '../App';

const NavButtons = () => {
    const { handleLogout } = useContext(AuthContext);

    const linkClass = ({ isActive }) =>
        `flex items-center transition-all duration-200 md:hover:scale-105 text-sm sm:text-base ${
            isActive
                ? 'md:border md:border-expense text-black md:rounded md:px-2.5 md:py-1'
                : 'text-expense-dark font-semibold'
        }`;

    return (
        <div className="flex items-center">
            <ul className="flex items-center gap-3 sm:gap-5 md:gap-7">
                <li>
                    <NavLink to="/" end className={linkClass}>
                        Home
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/about" className={linkClass}>
                        About
                    </NavLink>
                </li>
                <li
                    onClick={handleLogout}
                    className="flex items-center text-sm sm:text-base font-semibold text-expense-dark hover:scale-105 transition-all duration-200 cursor-pointer"
                >
                    Logout
                </li>
            </ul>
        </div>
    );
}

export default NavButtons