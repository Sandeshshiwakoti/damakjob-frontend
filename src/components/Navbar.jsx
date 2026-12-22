
import React, { useState, useRef, useEffect } from 'react'
import logo from '../assets/logo.webp'
import { NavLink, Link, useNavigate } from 'react-router-dom'
import { LuLogIn } from "react-icons/lu";
import { IoMdPersonAdd } from "react-icons/io";
import { FaAngleDown, FaAngleUp } from "react-icons/fa6";
import { IoMdMenu } from "react-icons/io";
import { RxCross2 } from "react-icons/rx";

const Navbar = () => {
    const [login, setLogin] = useState(false)
    const [emplog, setEmplog] = useState(false)
    const [menu, setMenu] = useState(false)

    const loginRef = useRef(null)
    const empRef = useRef(null)

    const navigate = useNavigate();

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (loginRef.current && !loginRef.current.contains(e.target)) {
                setLogin(false)
            }

            if (empRef.current && !empRef.current.contains(e.target)) {
                setEmplog(false)
            }
        }

        document.addEventListener('mousedown', handleClickOutside)

        return () => {
            document.removeEventListener('mousedown', handleClickOutside)
        }
    }, [])

    const closeMenu = () => setMenu(false)

    const navClass = ({ isActive }) =>
        `px-4 py-2 rounded-full transition-all duration-300 ${
            isActive
                ? 'bg-violet-100 text-violet-700'
                : 'text-gray-600 hover:bg-violet-50 hover:text-violet-700'
        }`

    return (
        <>
            {/* Navbar */}
            <nav className='sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-violet-100'>

                <div className='h-16 md:h-20 px-4 md:px-8 lg:px-12 flex justify-between items-center'>

                    {/* Logo */}
                    <img
                        onClick={() => navigate('/')}
                        src={logo}
                        className='w-40 md:w-48 h-14 object-cover cursor-pointer'
                        alt="Logo"
                    />

                    {/* Desktop Navigation */}
                    <div className='hidden md:flex items-center gap-2 font-semibold text-[14px]'>

                        <NavLink to='/' className={navClass}>Home</NavLink>
                        <NavLink to='/services' className={navClass}>Business Hub</NavLink>
                        <NavLink to='/contact' className={navClass}>Contact Us</NavLink>
                        <NavLink to='/about' className={navClass}>About</NavLink>

                    </div>

                    {/* Desktop Authentication */}
                    <div className='hidden md:flex items-center gap-3'>

                        {/* Jobseekers */}
                        <div ref={loginRef} className='relative'>

                            <button
                                onClick={() => {
                                    setLogin(!login)
                                    setEmplog(false)
                                }}
                                className={`flex items-center gap-2 px-4 py-2.5 rounded-full border font-semibold text-sm transition-all ${
                                    login
                                        ? 'bg-violet-50 border-violet-300 text-violet-700'
                                        : 'border-gray-200 text-gray-600 hover:border-violet-300 hover:text-violet-700'
                                }`}
                            >
                                Jobseekers
                                {login ? <FaAngleUp /> : <FaAngleDown />}
                            </button>

                            {login && (
                                <div className='absolute top-14 right-0 w-52 bg-white border border-violet-100 shadow-xl rounded-2xl p-2'>

                                    <p className='text-xs font-semibold text-gray-400 px-3 py-2 uppercase'>
                                        Jobseekers Portal
                                    </p>

                                    <Link
                                        to='/loginseekers'
                                        onClick={() => setLogin(false)}
                                        className='flex items-center gap-3 px-3 py-3 rounded-xl text-gray-600 hover:bg-violet-50 hover:text-violet-700 transition-all'
                                    >
                                        <LuLogIn className='text-lg' />
                                        Login
                                    </Link>

                                    <Link
                                        to='/signupseekers'
                                        onClick={() => setLogin(false)}
                                        className='flex items-center gap-3 px-3 py-3 rounded-xl text-violet-600 hover:bg-violet-50 transition-all'
                                    >
                                        <IoMdPersonAdd className='text-lg' />
                                        Sign Up
                                    </Link>

                                </div>
                            )}
                        </div>

                        {/* Employers */}
                        <div ref={empRef} className='relative'>

                            <button
                                onClick={() => {
                                    setEmplog(!emplog)
                                    setLogin(false)
                                }}
                                className={`flex items-center gap-2 px-4 py-2.5 rounded-full font-semibold text-sm transition-all ${
                                    emplog
                                        ? 'bg-violet-600 text-white'
                                        : 'bg-violet-600 text-white hover:bg-violet-700'
                                }`}
                            >
                                Employers
                                {emplog ? <FaAngleUp /> : <FaAngleDown />}
                            </button>

                            {emplog && (
                                <div className='absolute top-14 right-0 w-52 bg-white border border-violet-100 shadow-xl rounded-2xl p-2'>

                                    <p className='text-xs font-semibold text-gray-400 px-3 py-2 uppercase'>
                                        Employers Portal
                                    </p>

                                    <Link
                                        to='/login'
                                        onClick={() => setEmplog(false)}
                                        className='flex items-center gap-3 px-3 py-3 rounded-xl text-gray-600 hover:bg-violet-50 hover:text-violet-700 transition-all'
                                    >
                                        <LuLogIn className='text-lg' />
                                        Login
                                    </Link>

                                    <Link
                                        to='/signup'
                                        onClick={() => setEmplog(false)}
                                        className='flex items-center gap-3 px-3 py-3 rounded-xl text-violet-600 hover:bg-violet-50 transition-all'
                                    >
                                        <IoMdPersonAdd className='text-lg' />
                                        Sign Up
                                    </Link>

                                </div>
                            )}
                        </div>

                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setMenu(!menu)}
                        className='md:hidden text-2xl text-violet-700 p-2 rounded-xl hover:bg-violet-50'
                    >
                        {menu ? <RxCross2 /> : <IoMdMenu />}
                    </button>

                </div>
            </nav>

            {/* Mobile Menu */}
            {menu && (
                <div className='md:hidden bg-white border-b border-violet-100 shadow-lg px-5 py-5'>

                    {/* Navigation */}
                    <div className='flex flex-col gap-2 font-semibold border-b border-violet-100 pb-5'>

                        <NavLink onClick={closeMenu} to='/' className={navClass}>Home</NavLink>
                        <NavLink onClick={closeMenu} to='/services' className={navClass}>Business Hub</NavLink>
                        <NavLink onClick={closeMenu} to='/contact' className={navClass}>Contact Us</NavLink>
                        <NavLink onClick={closeMenu} to='/about' className={navClass}>About</NavLink>

                    </div>

                    {/* Jobseekers */}
                    <div className='py-5 border-b border-violet-100'>

                        <h2 className='text-xs font-bold tracking-widest text-gray-400 mb-3'>
                            FOR JOBSEEKERS
                        </h2>

                        <Link
                            onClick={closeMenu}
                            to='/loginseekers'
                            className='flex items-center gap-3 py-2.5 font-semibold text-gray-600 hover:text-violet-700'
                        >
                            <LuLogIn className='text-violet-600 text-lg' />
                            Login
                        </Link>

                        <Link
                            onClick={closeMenu}
                            to='/signupseekers'
                            className='flex items-center gap-3 py-2.5 font-semibold text-violet-600'
                        >
                            <IoMdPersonAdd className='text-lg' />
                            Sign Up
                        </Link>

                    </div>

                    {/* Employers */}
                    <div className='pt-5'>

                        <h2 className='text-xs font-bold tracking-widest text-gray-400 mb-3'>
                            FOR EMPLOYERS
                        </h2>

                        <Link
                            onClick={closeMenu}
                            to='/login'
                            className='flex items-center gap-3 py-2.5 font-semibold text-gray-600 hover:text-violet-700'
                        >
                            <LuLogIn className='text-violet-600 text-lg' />
                            Login
                        </Link>

                        <Link
                            onClick={closeMenu}
                            to='/signup'
                            className='flex items-center gap-3 py-2.5 font-semibold text-violet-600'
                        >
                            <IoMdPersonAdd className='text-lg' />
                            Sign Up
                        </Link>

                    </div>

                </div>
            )}
        </>
    )
}

export default Navbar
