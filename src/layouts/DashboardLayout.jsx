import React from 'react';
import { Toaster } from 'react-hot-toast';
import DarkVeil from '../components/DarkVeil';
import Header from '../components/Header';

const items = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Login", href: "/login" },
];

export default function DashboardLayout({ children }) {

    const getName = localStorage.getItem("app_user_name");

    return (
        <div className="min-h-screen w-full relative flex flex-col">

            <div className='absolute inset-0 z-0'>
                <DarkVeil
                    hueShift={0}
                    noiseIntensity={0}
                    scanlineIntensity={0}
                    speed={0.5}
                    scanlineFrequency={0}
                    warpAmount={0}
                />
            </div>

            <Toaster
                position="top-right"
                toastOptions={{
                    duration: 3000,
                    style: {
                        background: "#363636",
                        color: "#FFF",
                        borderRadius: "8px",
                    },
                    success: {
                        iconTheme: {
                            primary: "#10B981",
                            secondary: "#FFF"
                        },
                    },
                    error: {
                        iconTheme: {
                            primary: "#EF4444",
                            secondary: "#FFF"
                        },
                    },
                }}
            />

            <Header />

            <main className="w-full md:w-[90vw] md:mx-auto flex-1 px-4 sm:px-6 lg:px-8 py-8 z-10">
                <h1 className='z-10 text-md md:text-3xl text-white font-semibold mb-4'>Welcome, {getName.charAt(0).toUpperCase() + getName.slice(1)}</h1>
                {children}
            </main>

            <footer className="w-full bg-transparent mt-auto z-10 rounded-t-md">
                <div className="w-full md:w-[90vw] flex justify-center items-center gap-5 md:mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <span className="text-center text-[2vw] md:text-sm text-gray-200">
                        Cash Flow &copy; {new Date().getFullYear()}: All rights reserved
                    </span>
                    <span className="text-center text-[2vw] md:text-sm text-gray-200"> 
                        Made with Hardwork By <span>
                            <a 
                                href="https://www.instagram.com/1974.soumya?igsh=MXU4b3RodGE2d3dpaw==" 
                                target='_blank'
                                className='hover:underline md:text-sm hover:text-cyan-500 duration-200' 
                            >
                                Soumya
                            </a>

                        </span>
                    </span>
                </div>
            </footer>

        </div>
    );
}