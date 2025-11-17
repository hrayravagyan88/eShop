import { SubmitHandler, useForm } from "react-hook-form"
import { PaymentFormInputs,PaymentFormSchema } from "../types"
import { zodResolver } from "@hookform/resolvers/zod"
import { useRouter } from "next/navigation";
import { ShoppingCart} from "lucide-react";
import Image from 'next/image'


const PaymentForm = () => {
        const { register, handleSubmit, formState: { errors } } = useForm<PaymentFormInputs>({
        resolver: zodResolver(PaymentFormSchema)
    })
    const router = useRouter();

      const handlePaymentForm:SubmitHandler<PaymentFormInputs> = (data) => {
        console.log(data)
    }
  return (
     <form className="flex flex-col " onSubmit={handleSubmit(handlePaymentForm)}>
            <div className="flex flex-col gap-1 mb-4">
                <label htmlFor="name" className="text-sm">Cart Holder</label>
                <input type="text"
                    id="cartHolder"
                    {...register('cartHolder')}
                    className="border border-gray-200 rounded-lg py-2 focus:outline-none focus:ring-2 focus:ring-gray-800" />
                {errors.cartHolder && <p className="text-red-500 text-sm">{errors.cartHolder.message}</p>}
            </div>
            <div className="flex flex-col gap-1 mb-4">
                <label htmlFor="name" className="text-sm">Cart Number</label>
                <input type="text"
                    id="cartHolder"
                    {...register('cartNumber')}
                    className="border border-gray-200 rounded-lg py-2 focus:outline-none focus:ring-2 focus:ring-gray-800" />
                {errors.cartNumber && <p className="text-red-500 text-sm">{errors.cartNumber.message}</p>}
            </div>
            <div className="flex flex-col gap-1 mb-4">
                <label htmlFor="name" className="text-sm">Expiration Date</label>
                <input type="text"
                    id="expirationDate"
                    {...register('expirationDate')}
                    className="border border-gray-200 rounded-lg py-2 focus:outline-none focus:ring-2 focus:ring-gray-800" />
                {errors.expirationDate && <p className="text-red-500 text-sm">{errors.expirationDate.message}</p>}
            </div>
            <div className="flex flex-col gap-1 mb-4">
                <label htmlFor="name" className="text-sm">Cvv</label>
                <input type="text"
                    id="cvv"
                    {...register('cvv')}
                    className="border border-gray-200 rounded-lg py-2 focus:outline-none focus:ring-2 focus:ring-gray-800" />
                {errors.cvv && <p className="text-red-500 text-sm">{errors.cvv.message}</p>}
            </div>
            <div className="flex  items-center gap-2">
                <Image src="/klarna.png" alt="cards" width={40} height={20} />
                <Image src="/cards.png" alt="cards" width={40} height={20} />
                <Image src="/stripe.png" alt="cards" width={40} height={20} />
            </div>
            <button type='submit' 
                    className="w-full flex items-center justify-center  bg-gray-800  text-white rounded-full p-2 hover:bg-gray-800 transition-all duration-300 cursor-pointer">
                     Checkout
                <ShoppingCart className="ml-2 w-3 h-3" />
            </button>
        </form>
    
  )
}

export default PaymentForm