"use client"

import Image from "next/image";
import { useState } from "react";
import { ProductType } from "../types"
import Link from "next/link"
import { ShoppingCart } from "lucide-react";
import useCartStore from "@/stores/cartStore";
import { toast } from "react-toastify";

const ProductCards = ({ product }: { product: ProductType }) => {
  
const [details,setDetails] = useState({
  size:product.sizes[0],
  color:product.colors[0]
})
  const handleChange = ({type,value}:{type:'size'| 'color', value:string})=>{
    setDetails((prev)=>({
      ...prev,
      [type]:value
    }))
  }
const {addToCart} = useCartStore();
const handleAddtoCart = ()=>{
  addToCart({
    ...product,
    quintity:1,
    selectedSize:details.size,
    selectedColor:details.color
  })
  toast.success('Product added to cart')
}

  return (
    <div className="shadow-lg rounded-lg overflow-hidden ">
      <Link href={`/products/${product.id}`}>
        <div className="relative aspect-[2/3]">
          <Image src={product.images[details.color]} alt={product.name} fill
            className="w-full h-64 object-cover hover:scale-105 transition-all  duration-300" />
        </div>
      </Link>

      <div className="flex flex-col gap-4 p-4">
        <h3 className="font-medium">{product.name}</h3>
        <p className="text-sm text-gray-500">{product.shortdescription}</p>
        <div className="flex items-center gap-4 text-xs">
          <div className="flex flex-col gap-1">
            <span className="text-gray-500"> Size  </span>
            <select className="ring ring-gray-300 rounded-md px-2 py-1" 
              onChange={(e) => handleChange({ type: 'size', value: e.target.value }) }  
            >
              {product.sizes.map((size) => (
                <option key={size} value={size}>{size}</option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-gray-500"> Color  </span>
            <div className="flex items-center gap-2">
              {product.colors.map((color) => (
                <div className="" key={color} onClick={()=>handleChange({type:'color',value:color})} >
                  <div className="w-[14px] h-[14px] cursor-pointer rounded-full" style={{backgroundColor:color}}/>
                </div >
              ))}
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between ">
              <p className="font-medium">${product.price.toFixed(2)}</p>
              <button onClick={handleAddtoCart} className="ring-1 ring-gray-200 rounded-md shadow-lg text-sm cursor-pointer px-2 py-1 text small cursor-pointer hover:text-white hover:bg-black transition-all duration-300 flex items-center gap-1">
                <ShoppingCart className="w-4 h-4"/>Add To Cart
                </button>
        </div>
      </div>
    </div>
  )
}

export default ProductCards 