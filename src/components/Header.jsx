import React from 'react'
import NavButtons from '../components/NavButtons';
import Logo from '../assets/Logo.svg';

const Header = () => {

    return (
        <>
            <header className="w-full z-10 md:w-[90vw] md:mx-auto flex justify-between items-center px-3 py-2 md:px-6 md:py-4 mt-4 rounded-sm md:rounded-lg shadow-md bg-white">

                <div className="flex items-center gap-2">
                    <img className="w-10" src={Logo} alt="Cash Flow Logo" />
                    <h1 className="text-2xl sm:text-xl md:text-4xl font-bold text-expense">
                        Cash <span className='text-[4vw] md:text-sm'>Flow</span>
                    </h1>
                </div>

                <NavButtons />

            </header>
        </>
    )
}

export default Header