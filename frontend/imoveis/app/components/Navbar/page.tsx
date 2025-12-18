"use client"

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false)

    return (
        <nav className="bg-gradient-to-r from-[#C0C4CD] via-slate-450 to-slate-500 shadow-lg sticky top-0 z-50 backdrop-blur-sm bg-opacity-95">
            <div className="">
                <div className="flex items-center justify-between h-38  ">
                    {/* Logo */}
                    <div className="flex-shrink-0 transform hover:scale-105 transition-transform duration-300 mt-4 mb-4  ">
                        <Link href="/">
                            <Image 
                                src="/202510301844176020-removebg-preview.png" 
                                alt="Wilson Daros - Corretor de Imóveis" 
                                width={200} 
                                height={200}
                                className="drop-shadow-xl"
                            />
                        </Link>
                    </div>

                    {/* Desktop Navigation - Centered */}
                    <div className="hidden md:flex items-center justify-center flex-1">
                        <div className="flex items-center space-x-1 bg-slate-500/30 rounded-full px-2 py-2 backdrop-blur-md border-2 border-[#EDC753]">
                            <Link 
                                href="/Sobre" 
                                className="px-6 py-2 text-[#042336] hover:text-white hover:bg-slate-400/50 rounded-full transition-all duration-300 font-bold text-base tracking-wide"
                            >
                                 Inicial
                            </Link>
                            <Link 
                                href="/" 
                                className="px-6 py-2 text-[#042336] hover:text-white hover:bg-slate-400/50 rounded-full transition-all duration-300 font-bold text-base tracking-wide"
                            >
                               Sobre
                            </Link>
                            <Link 
                                href="/Vendas" 
                                className="px-6 py-2 text-[#042336] hover:text-white hover:bg-slate-400/50 rounded-full transition-all duration-300 font-bold text-base tracking-wide"
                            >
                                Vendas
                            </Link>
                            <Link 
                                href="/Contato" 
                                className="px-6 py-2 text-[#042336] hover:text-white hover:bg-slate-400/50 rounded-full transition-all duration-300 font-bold text-base tracking-wide"
                            >
                                Contato
                            </Link>
                        </div>
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="inline-flex items-center justify-center p-2 rounded-lg text-gray-200 hover:text-white hover:bg-slate-700 transition-colors duration-300 px-5"
                        >
                            {isOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>

                    {/* Flags - Desktop */}
                    <div className="hidden md:flex items-center gap-4 mr-8">
                        <Image 
                            src="/brasil.png" 
                            alt="Brasil" 
                            width={40} 
                            height={40}
                            className="hover:scale-110 transition-transform duration-300"
                        />
                        <Image 
                            src="/cerquilho.png" 
                            alt="Cerquilho" 
                            width={40} 
                            height={40}
                            className="hover:scale-110 transition-transform duration-300"
                        />
                    </div>
                </div>
            </div>

            {/* Mobile menu */}
            <div 
                className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
                    isOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'
                }`}
            >
                <div className="px-4 pt-2 pb-6 space-y-2 from-[#C0C4CD] via-slate-450 to-slate-500">
                    <Link
                        href="/Sobre"
                        className="block px-4 py-3 rounded-lg text-[#042336] hover:bg-slate-700 hover:text-white transition-all duration-300 font-bold text-base"
                        onClick={() => setIsOpen(false)}
                    >
                        Sobre
                    </Link>
                    <Link
                        href="/"
                        className="block px-4 py-3 rounded-lg text-[#042336] hover:bg-slate-700 hover:text-white transition-all duration-300 font-bold text-base"
                        onClick={() => setIsOpen(false)}
                    >
                        Inicial
                    </Link>
                    <Link
                        href="/Vendas"
                        className="block px-4 py-3 rounded-lg text-[#042336] hover:bg-slate-700 hover:text-white transition-all duration-300 font-bold text-base"
                        onClick={() => setIsOpen(false)}
                    >
                        Vendas
                    </Link>
                    <Link
                        href="/Contato"
                        className="block px-4 py-3 rounded-lg text-[#C0C4CD] bg-gradient-to-r from-[#042336] to-[#042336] hover:from-blue-700 hover:to-blue-800 transition-all duration-300 font-bold text-base text-center shadow-lg shadow-blue-500/30"
                        onClick={() => setIsOpen(false)}
                    >
                        Fale Conosco
                    </Link>
                </div>
            </div>
        </nav>
    )
}