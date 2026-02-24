import React from 'react';
import Link from 'next/link';

type User = {
  firstName?: string;
  email?: string;
};

interface UserMenuProps {
  toggleRef: React.Ref<HTMLButtonElement>;
  showUserMenu: boolean;
  setShowUserMenu: React.Dispatch<React.SetStateAction<boolean>>;
  handleLogout: () => void;
  user?: User | null;
}

export default function UserMenu({
  toggleRef,
  showUserMenu,
  setShowUserMenu,
  handleLogout,
  user,
}: UserMenuProps) {
  const displayName =
    user?.firstName || user?.email || 'Account';

  return (
    <section className="relative z-50">
      <button
        ref={toggleRef}
        aria-expanded={showUserMenu} onClick={() => setShowUserMenu(!showUserMenu)}
        className="flex items-center gap-2 border border-neutral-300 hover:border-neutral-900 px-4 py-2.5 rounded-sm transition-colors text-sm font-medium"
      >
        
        <span>{displayName}</span>
        <span
          className={`transition-transform duration-300 ${
            showUserMenu ? 'rotate-180' : ''
          }`}
        >
          ⌄
        </span>
      </button>

      {showUserMenu && (
        <nav className="absolute right-0 mt-2 w-52 bg-[var(--app-surface)] rounded-sm shadow-lg border border-[var(--app-border)] py-2 text-[var(--app-text)]" aria-label="User menu">
          <ul>
            <li>
              <Link
                href="/orders"
                prefetch
                className="block px-4 py-2 hover:bg-[var(--app-surface-2)] transition"
                onClick={() => setShowUserMenu(false)}
              >
                My Orders
              </Link>
            </li>
            <li>
              <button
                onClick={handleLogout}
                className="w-full text-left px-4 py-2 hover:bg-neutral-100 text-neutral-800 transition font-medium"
              >
                Logout
              </button>
            </li>
          </ul>
        </nav>
      )}
    </section>
  );
}
