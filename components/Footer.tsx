'use client';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className='site-footer'>
      <div className='container flex flex-col md:flex-row justify-between items-center gap-4'>
        <p className='text-sm'>&copy; 2025 ScaffoldGen. All rights reserved.</p>

        <nav className='flex items-center gap-6 text-sm'>
          <Link href='/about' className='hover:text-primary'>About</Link>
          <Link href='/docs' className='hover:text-primary'>Docs</Link>
          <Link href='/features' className='hover:text-primary'>Features</Link>
        </nav>
      </div>
    </footer>
  );
}
