import React from 'react'
import { NavLink } from 'react-router-dom'
import errorImg from '../assets/error.png'
import Header from '../components/Header'

const Error = () => {
    return (

        <div className='flex min-h-screen justify-center items-center flex-col bg-gray-400 gap-20'>

            <Header />

            <div className='flex min-h-screen justify-center items-cent'>

                <div className='flex justify-center items-center flex-col gap-2 text-center md:w-[40vw] w-[85vw] h-[25vh] md:h-[45vh] bg-white shadow-md rounded-md'>
                    <div>

                        <h1 className='text-4xl font-bold mb-4'>404</h1>
                        <p className='text-xl text-gray-700 mb-4'>Something went wrong! Page not found</p>

                        <NavLink
                            to={"/"}
                            className={"text-blue-500 hover:text-blue-800 hover:underline"}
                        >
                            &#8640; Return to Home
                        </NavLink>
                    </div>

                    <div>
                        <img className='w-[10vw] ' src={errorImg} alt="" />
                    </div>

                </div>

            </div>
        </div>
    )
}

export default Error