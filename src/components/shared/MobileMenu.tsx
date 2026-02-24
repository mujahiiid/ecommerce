import Link from 'next/link'

interface MobileMenuProps {
    isMobileMenuOpen: boolean;
    setIsMobileMenuOpen: (open: boolean) => void;
    handleLogout: () => void;
    isAuthenticated: boolean;
    user?: {
        firstName?: string;
        email?: string;
    } | null;
}
export default function MobileMenu({
    isMobileMenuOpen,
    setIsMobileMenuOpen,
    handleLogout,
    isAuthenticated,
}: MobileMenuProps) {
    return (
        isMobileMenuOpen && (
            <nav className="md:hidden mt-5 pt-5 border-t border-[var(--app-border)] pb-3" aria-label="Mobile navigation">
                <ul className="flex flex-col space-y-4">
                    <li>
                        <Link
                            href="/"
                            prefetch
                            className="text-neutral-800 hover:text-black font-medium text-base"
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            Home
                        </Link>
                    </li>
                    <li>
                        <Link
                            href="/products"
                            prefetch
                            className="text-neutral-800 hover:text-black font-medium text-base"
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            Products
                        </Link>
                    </li>
                    <li>
                        <Link
                            href="/cart"
                            prefetch
                            className="text-neutral-800 hover:text-black font-medium text-base flex items-center gap-2"
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            Cart
                        </Link>
                    </li>

                    {isAuthenticated ? (
                        <>
                            <li>
                                <Link
                                    href="/orders"
                                    prefetch
                                    className="text-neutral-800 hover:text-black font-medium text-base"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    My Orders
                                </Link>
                            </li>
                            <li>
                                <button
                                    onClick={handleLogout}
                                    className="text-left text-neutral-800 hover:text-black font-medium text-base"
                                >
                                    Logout
                                </button>
                            </li>
                        </>
                    ) : (
                        <li>
                            <Link
                                href="/login"
                                prefetch
                                className="bg-[var(--app-primary)] hover:bg-[var(--app-primary-700)] text-white px-4 py-2 rounded-sm text-center font-semibold"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                Login
                            </Link>
                        </li>
                    )}
                </ul>
            </nav>
        )
    )
}
