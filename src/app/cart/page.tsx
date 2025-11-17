'use client'
import { useRouter, useSearchParams } from "next/navigation";
import { CartItemsType, ShipingFormInputs } from "../types";
import { ArrowRight, Trash, Trash2 } from "lucide-react";
import ShipingForm from "../components/ShipingForm";
import PaymentForm from "../components/PaymentForm";
import { useState } from "react";
import useCartStore from "@/stores/cartStore";

const steps = [
    {
        id: 1,
        title: 'Shopping Cart'
    },
    {
        id: 2,
        title: 'Shipping Address'

    },
    {
        id: 3,
        title: 'Payment Dettails'

    }];

const page = () => {
    const searchParams = useSearchParams();
    const router = useRouter();
    const [shipingForm, setShipingForm] = useState <ShipingFormInputs> ();
    const activeStep = parseInt(searchParams.get('step') || '1');
    const {cart,removeFromCart,clearCart} = useCartStore();
        console.log(cart)
    return (
        <div className="flex flex-col gap-8 items-center justify-center mt-12">
            <h1 className="text-2xl font-medium">Your shopping cart</h1>
            <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">

                {steps.map((step, index) => (

                    <div className={`flex items-center gap-2 border-b-2 pb-4 
                                    ${activeStep == step.id ? "border-gray-800" : 'border-gray:400'}`} key={index}>
                        <div className=
                            {`w-6 h-6 rounded-full text-white p4 flex  items-center justify-center 
                            ${activeStep == step.id ? "bg-gray-800" : 'bg-gray-400'}
                            "`}>{step.id}</div>
                        <p className={`text-sm font-medium
                           ${activeStep == step.id ? "text-gray-800" : 'text-gray-400'}         
                            `}>{step.title}</p>
                    </div>
                ))}
            </div>
            <div className="w-full flex flex-col lg:flex-row gap-16">
                <div className="w-full lg:w-7/12 shadow-lg border-1 border-gray-100 p-8 rounded-lg flex flex-col gap-8">
                    {activeStep === 1 ? 
                    (<div>
                        {cart.map((item) => (
                            <div key={item.id +item.selectedSize + item.quantity} className="flex flex-col md:flex-row gap-4 md:gap-8 border-b-2 pb-4 justify-between items-center">
                                <img src={item.images[item.selectedColor]} alt={item.name} className="w-32 h-32 object-contain" />
                                <div className="flex flex-col ">
                                    <div className="flex flex-col gap-2">
                                        <h2 className="font-semibold">{item.name}</h2>
                                        <p className="text-sm text-gray-500">{item.shortDescription}</p>
                                        <p className="text-sm">Size: <span className="font-medium">{item.selectedSize?.toUpperCase()}</span></p>
                                        <p className="text-sm">Color: <span className="font-medium">{item.selectedColor?.charAt(0).toUpperCase() + item.selectedColor?.slice(1)}</span></p>
                                        <p className="text-sm">Quantity: <span className="font-medium">{item.quantity}</span></p>
                                        <p className="text-sm font-semibold">${item.price}</p>
                                    </div>
                                
                                </div>
                    
                                    <button onClick={()=>{removeFromCart(item)}} className="w-8 h-8 rounded-full text-red-400 bg-red-100  flex items-center justify-center cursor-pointer"><Trash2 className="w-3 h-3"/></button>

                            </div>
                        ))}
                    </div>) :
                        activeStep === 2 ? <ShipingForm setShipingForm= {setShipingForm}/> :
                            activeStep === 3 && shipingForm ? <PaymentForm /> : <p className="text-sm text-gray-500">Please Fill the Form</p>

                    }

                </div>

                <div className="w-full lg:w-5/12 shadow-lg border-1 border-gray-100 p-8 rounded-lg flex flex-col gap-8">
                    <h2 className="font-semibold"> Cart Details</h2>
                    <div className="flex flex-col gap-4 ">
                        <div className="flex justify-between text-sm">
                            <p className=" text-gray-500">Subtotal</p>
                            <p className="font-medium">{cart.reduce(
                                (acc, item) => acc + item.price + item.quantity,
                                0)}</p>

                        </div>

                        <div className="flex justify-between text-sm">
                            <p className=" text-gray-500">Discount(10$)</p>
                            <p className="font-medium">-$10</p>

                        </div>

                        <div className="flex justify-between text-sm">
                            <p className=" text-gray-500">Sheeping fee</p>
                            <p className="font-medium">$10</p>

                        </div>
                        <hr className="border-gray" />
                        <div className="flex justify-between">
                            <p className=" text-gray-800 font-semibold">Sheeping fee</p>
                            <p className="font-medium">$10</p>

                        </div>
                    </div>
                    {
                        activeStep === 1 && <button onClick={() => router.push("/cart?step=2", { scroll: false })} className="w-full flex items-center justify-center  bg-gray-800  text-white rounded-full p-2 hover:bg-gray-800 transition-all duration-300 cursor-pointer">
                            Continue
                            <ArrowRight className="w-3 h-3" />
                        </button>
                    }

                </div>
            </div>
        </div>
    )
}

export default page