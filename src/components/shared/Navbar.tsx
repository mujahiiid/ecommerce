"use client";

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import MenuIcon from './MenuIcon';
import UserMenu from './UserMenu';
import MobileMenu from './MobileMenu';
import { useAuth } from '../../contexts/AuthContext';
import { useCart } from '../../features/cart/hooks/useCart';

export default function Navbar() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
    const [showUserMenu, setShowUserMenu] = useState(false);
    const mobileToggle = useRef<HTMLButtonElement>(null);
    const userToggle = useRef<HTMLButtonElement>(null);
    const { isAuthenticated, logout, user } = useAuth();

    function handleLogout() {
        logout();
        setShowUserMenu(false);
        setIsMobileMenuOpen(false);
    }
    const { cartItems } = useCart();

    useEffect(() => {
      const close = (event: KeyboardEvent) => {
        if (event.key !== 'Escape') return;
        if (isMobileMenuOpen) mobileToggle.current?.focus();
        else if (showUserMenu) userToggle.current?.focus();
        setIsMobileMenuOpen(false);
        setShowUserMenu(false);
      };
      window.addEventListener('keydown', close);
      return () => window.removeEventListener('keydown', close);
    }, [isMobileMenuOpen, showUserMenu]);
    const navLinkClass = "text-neutral-700 hover:text-black text-sm font-medium hover:underline underline-offset-8";

    return (
        <header className='site-header sticky top-0 z-50'>
            <section className='max-w-7xl mx-auto px-4 sm:px-6 py-5'>
                <nav className='flex items-center justify-between' aria-label='Primary navigation'>
                    {/* Logo */}
                    <Link href='/' prefetch
                        className='flex items-center gap-3 text-2xl font-medium tracking-[0.2em]'>
                        FORME
                    </Link>

                    {/* Mobile Menu Icon (Hamburger) */}
                    <button
                        ref={mobileToggle}
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        aria-label='Toggle navigation' aria-expanded={isMobileMenuOpen} className='md:hidden text-neutral-900 p-1 focus-visible:ring-2'
                    >
                        <MenuIcon isOpen={isMobileMenuOpen} />
                    </button>

                    {/* Desktop Menu */}
                    <ul className='hidden md:flex items-center space-x-8'>
                        <li>
                            <Link href='/' prefetch className={navLinkClass}>
                                Home
                            </Link>
                        </li>
                        <li>
                            <Link href='/products' prefetch className={navLinkClass}>
                                Products
                            </Link>
                        </li>

                        <li>
                            <Link href='/cart' prefetch className={`${navLinkClass} flex items-center gap-2`} >
                                Cart
                               <span className='bg-neutral-900 text-white text-[10px] rounded-full h-5 min-w-5 px-1 flex items-center justify-center'>
                                   {cartItems.reduce((sum, item) => sum + item.quantity, 0)}
                               </span>
                            </Link>
                        </li>

                        {/* User Actions: Login or Profile Menu */}
                        <li>
                            {isAuthenticated ? (
                                <UserMenu 
                                    toggleRef={userToggle}
                                    showUserMenu={showUserMenu} 
                                    setShowUserMenu={setShowUserMenu} 
                                    handleLogout={handleLogout} 
                                    user={user} 
                                />
                            ) : (
                                <Link
                                    href="/login"
                                    prefetch
                                    className="border border-neutral-900 hover:bg-neutral-900 hover:text-white px-5 py-2.5 rounded-sm transition-colors text-sm font-medium"
                                >
                                    Login
                                </Link>
                            )}
                        </li>
                    </ul>
                </nav>

                {/* Mobile Menu Overlay */}
                <MobileMenu
                    isMobileMenuOpen={isMobileMenuOpen}
                    setIsMobileMenuOpen={setIsMobileMenuOpen}
                    isAuthenticated={isAuthenticated}
                    handleLogout={handleLogout}
                    user={user}
                />
            </section>
        </header>
    )
}
