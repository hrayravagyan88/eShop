"use client"

import { Minus, Plus, ShoppingCart } from "lucide-react"
import { ProductType } from "../types"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { useState } from "react"
import useCartStore from "@/stores/cartStore"
import { toast } from "react-toastify"

const ProductInteraction = ({ product, selectedColor, selectedSize }: {
    product: ProductType,
    selectedColor?: string,
    selectedSize?: string
}) => {
    const router = useRouter()
    const pathName = usePathname()
    const searchParams = useSearchParams()
    const [quantity, setQuantity] = useState(1);
    const {addToCart} = useCartStore();

    const handleTypeChange = (value: string, type: 'size' | 'color') => {
        const params = new URLSearchParams(searchParams.toString());
        params.set(type, value);
        router.replace(`${pathName}?${params.toString()}`, { scroll: false });
    };

    const handleChangeQuantity = (action: 'plus' | 'minus') => {
        if (action === 'plus') {
            setQuantity((prev) => prev + 1);
            console.log(quantity);
        } else {
            setQuantity((prev) => (prev > 1 ? prev - 1 : 1));
        }
    };
    const handleAddToCart= ()=>{
        console.log(quantity,selectedColor,selectedSize);
        addToCart({
            ...product,
            selectedColor,
            selectedSize,
            quantity
        }); 
        toast.success("Product added to cart!");
    }


    return (
        <div className="flex flex-col gap-4 mt-4">
            <div className="flex flex-col gap-2 text-sm">
                <span className="font-medium">Sizessssss</span>
                <div className="flex item-center">
                    {product.sizes.map((size) => (
                        <div
                            key={size}
                            onClick={() => handleTypeChange(size, 'size')}
                            className={`cursor-pointer border-2 rounded-md w-8 h-8 flex items-center justify-center
                            ${size === selectedSize ? 'border-black font-semibold' : 'border-gray-300'}`}
                        >
                            <div
                                className={`w-6 h-6 text-center 
                                ${size === selectedSize ? "bg-black text-white" : "bg-white text-black"}`}
                            >
                                {size}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="flex flex-col gap-2 text-sm">
                <span className="font-medium">Colors</span>
                <div className="flex item-center">
                    {product.colors.map((color) => (
                        <div
                            key={color}
                            onClick={() => handleTypeChange(color, 'color')}
                            className={`cursor-pointer border-2 rounded-md w-8 h-8 flex items-center justify-center
                            ${color === selectedColor ? 'border-gray-300' : 'border-white'}`}
                        >
                            <div
                                className="w-6 h-6"
                                style={{ backgroundColor: color }}
                            />
                        </div>
                    ))}
                </div>
            </div>

            <div className="flex flex-col gap-2 text-sm">
                <span className="font-medium">Quantity</span>
                <div className="flex items-center gap-4">
                    <button
                        className="cursor pointer border-1 p-1 border-gray-300"
                        onClick={() => handleChangeQuantity('minus')}
                    >
                        <Minus className="w-4 h-4" />
                    </button>

                    <span>{quantity}</span>

                    <button
                        className="cursor pointer border-1 p-1 border-gray-300"
                        onClick={() => handleChangeQuantity('plus')}
                    >
                        <Plus className="w-4 h-4" />
                    </button>
                </div>
            </div>
            <button onClick={()=>handleAddToCart()} className="bg-gray-800 text-white px-4 py-2 rounded-md shadow-mg flex item-center justify-center gap-2 cursor-pointer text-sm font-medium">
                <Plus className="w-4 h-4"/>
                Add to cart
            </button>
             <button className="ring-1 ring-gray-400 shadow-lg text-gray-800 rounded-md flex justify-center items-center cursor-pointer px-4 py-2 gap-2 text-sm font-medium">
                <ShoppingCart className="w-4 h-4 "/>
                Buy it now
             </button>
        </div>
    );
};

export default ProductInteraction;
