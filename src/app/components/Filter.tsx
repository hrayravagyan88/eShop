"use client"

import { useSearchParams ,useRouter,usePathname } from "next/navigation";

const Filter = () => {
        const searchParams = useSearchParams();
        const router= useRouter();
        const selectedCategory = searchParams.get("category");
        const pathName= usePathname();

        const handleFilter = (value:string) => {
        const params = new URLSearchParams(searchParams);
        params.set("sort", value);
        router.push(`${pathName}?${params.toString()}`,{scroll:false});
    }

  return (
    <div className = "flex justify-end items-center gap-2  text-sm text-gray-500 my-6">
        <span>Sort By:</span>
        <select className="ring-1 ring-gray-200 shadow-md p-1 rounded-sm" 
                onChange={(e)=>handleFilter(e.target.value)}
                name='sort' id="sort">
            <option value="newest">Newest</option>
            <option value="oldest">Oldest</option>
            <option value="asc">Price:Low to High</option>
            <option value="desc">Price High to Low</option>
        </select> 
    </div>
  )
}

export default Filter