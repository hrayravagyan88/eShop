import React from 'react'
import { Search } from 'lucide-react'
const SearchBar = () => {
    return (
        <div className='hidden sm:flex items-center gap-2 rounded-md ring-1 ring-gray-200 shadow-md px-2 py-1'>
            <Search  className='w-4 h-4 text-gray-500'/>
            <input type="text" placeholder='Search...' className='px-2 py-1 outline-0 text-sm'/>
            </div>
    )
}

export default SearchBar