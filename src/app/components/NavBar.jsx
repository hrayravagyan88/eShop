import Link from 'next/link'
import Image from 'next/image'
import SearchBar from './SearchBar'
import React from 'react'
import { Home, ShoppingCart,Bell } from 'lucide-react'
import ShopingCartIcon from './ShopingCartIcon'

const NavBar = () => {
  return (
    <nav className='w-full h-16 flex items-center justify-between border-b border-gray-200 pb-4'>
        <Link className='flex items-center' href='/'>
            <Image  className='w-6 h-6 ' src="/logo.png" alt="logo" width={38} height={38}/>
            <p className='text-md font-medium tracking-wider'>Shop</p>
        </Link> 
        <div className='flex items-center gap-2'>
            <SearchBar/>
            <Link href = '/'>
            <Home className='w-4 h-4 text-gray-600'/>
            </Link>
            <Bell className='w-4 h-4 text-gray-600'/>
            <ShopingCartIcon />
            <Link href = '/SignIn' className='px-3 py-1'>Sign In</Link>
        </div>
    </nav>
  )
}

export default NavBar