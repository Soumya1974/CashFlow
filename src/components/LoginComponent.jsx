import { useState } from "react";
import Logo from '../assets/Logo.svg';
import toast, {Toaster} from 'react-hot-toast';
import DarkVeil from "./DarkVeil";
import './LoginComponent.css'

const KEY = "app_user_name";

export default function LoginComponent({ onLogin }) {
    const [name, setName] = useState("");
    const [error, setError] = useState(false);

    const handleLogin = () => {
        const trimmed = name.trim();
        if (!trimmed) {
            setError(true);
            toast.error("Name is required.");
            return;
        }
        localStorage.setItem(KEY, trimmed);
        onLogin?.(trimmed);
        setError(false);
        setName("");
    };

    return (
        <div className="min-h-screen w-full flex items-center justify-center bg-gray-300 px-4 py-10">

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

            <div className='absolute inset-0 z-0 contain-content'>
                <DarkVeil
                    hueShift={55}
                    noiseIntensity={0}
                    scanlineIntensity={1}
                    speed={0.5}
                    scanlineFrequency={0}
                    warpAmount={0}
                    resolutionScale={1}
                />
            </div>

            <div className="w-full max-w-md bg-white border border-gray-200 rounded-2xl p-8 
     relative overflow-hidden shadow-sm fadeInUp z-10">

                {/* Logo */}
                <div className="flex items-center gap-2 mb-8">
                    <img className="w-8 md:w-10" src={Logo} alt="Cash Flow Logo" />
                    <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-expense">
                        Cash <span className="text-[3vw] md:text-sm">Flow</span>
                    </h1>
                </div>

                {/* ── Login view ── */}
                <div>
                    <span className="inline-block text-xs font-medium text-gray-500 tracking-widest uppercase bg-expense-light border border-gray-200 rounded-full px-3 py-1 mb-5">
                        Welcome to Cashflow
                    </span>
                    <span className="about-hero-deco" aria-hidden>₹</span>
                    <h1 className="text-3xl font-semibold text-gray-900 leading-snug mb-1">
                        Sign in to
                        <br />
                        your account
                    </h1>
                    <p className="text-sm text-gray-400 font-light mb-7">
                        Enter your name to get started.
                    </p>

                    <div className="mb-5">
                        <label className="block text-xs font-medium text-gray-900 uppercase tracking-widest mb-1.5">
                            Your name
                        </label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => {
                                // setName(e.target.value);
                                const val = e.target.value;
                                if (/[0-9]/.test(val)) {
                                    setError(true);
                                    toast.error("Digits are not permited");
                                    return;
                                }
                                else {
                                    setName(val);
                                    setError(false);
                                }
                            }}
                            onKeyDown={(e) => e.key === "Enter" && handleLogin()}
                            placeholder="Let us know your name"
                            autoComplete="name"
                            className={`w-full px-4 py-3 rounded-lg bg-expense-light border text-gray-900 text-sm placeholder-gray-500 outline-none transition-all focus:bg-white focus:ring-2 focus:ring-expense-light duration-200 ${error ? "border-red-400" : "border-gray-200"
                                }`}
                        />
                        {error && (
                            <p className="text-xs text-red-400 mt-1.5">
                                Please enter your name to continue.
                            </p>
                        )}
                    </div>

                    <button
                        onClick={handleLogin}
                        className="w-full bg-expense-dark text-white text-sm font-medium py-3 rounded-lg hover:opacity-80 active:scale-[0.99] transition-all hover:scale-105 hover:cursor-pointer duration-200"
                    >
                        Continue
                    </button>
                </div>
            </div>
        </div>
    );
}