import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
const footer = () => {
  return (
    <div className='mt-16  flex  flex-col items-center md:flex-row md:justify-between bg-gray-800 p-8  '>
      <div className='flex flex-col items-center md:items-start gap-4 '>
        <Link className='flex items-center' href='/'>
          <Image className='w-6 h-6 ' src="/logo.png" alt="logo" width={38} height={38} />
          <p className='text-md font-medium tracking-wider text-white'>Shop</p>
        </Link>
        <p className='text-sm text-gray-400'>2025 Erevan</p>
        <p className='text-sm text-gray-400'>All rights Reserved</p>
      </div>
      <div className='flex flex-col items-center gap-4 text-sm text-gray-400 md:items-start'>
        <p className='text-sm text-amber-50'>Links</p>
        <Link href='/' className='hover:text-white'>Home</Link>
        <Link href='/Products' className='hover:text-white'>Contact</Link>
        <Link href='/About' className='hover:text-white'>Privacy</Link>
        <Link href='/Contact' className='hover:text-white'>Terms of privacy</Link>
      </div>
      <div className='flex flex-col items-center gap-4 text-sm text-gray-400 md:items-start'>
        <p className='text-sm text-amber-50'>Links</p>
        <Link href='/' className='hover:text-white'>Home</Link>
        <Link href='/Products' className='hover:text-white'>Contact</Link>
        <Link href='/About' className='hover:text-white'>Privacy</Link>
        <Link href='/Contact' className='hover:text-white'>Terms of privacy</Link>
      </div>
      <div className='flex flex-col items-center gap-4 text-sm text-gray-400 md:items-start'>
        <p className='text-sm text-amber-50'>Links</p>
        <Link href='/' className='hover:text-white'>Home</Link>
        <Link href='/Products' className='hover:text-white'>Contact</Link>
        <Link href='/About' className='hover:text-white'>Privacy</Link>
        <Link href='/Contact' className='hover:text-white'>Terms of privacy</Link>
      </div>
    </div>
  )
}

export default footer