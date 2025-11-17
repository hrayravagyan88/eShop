import { SubmitHandler, useForm } from "react-hook-form"
import { ShipingFormInputs, ShipingFormSchema } from "../types"
import { zodResolver } from "@hookform/resolvers/zod"
import { useRouter } from "next/navigation";
import { ArrowRight} from "lucide-react";

const ShipingForm = ({setShipingForm}:{setShipingForm:(data:ShipingFormInputs) => void}) => {
    const { register, handleSubmit, formState: { errors } } = useForm<ShipingFormInputs>({
        resolver: zodResolver(ShipingFormSchema)
    })
    const router = useRouter();

   const handleshipingForm:SubmitHandler<ShipingFormInputs> = (data) => {
        setShipingForm(data);
        router.push('/cart?step=3',{scroll:false});
    }
    return (
        <form className="flex flex-col " onSubmit={handleSubmit(handleshipingForm)}>
            <div className="flex flex-col gap-1 mb-4">
                <label htmlFor="name" className="text-sm">Name</label>
                <input type="text"
                    id="name"
                    {...register('name')}
                    className="border border-gray-200 rounded-lg py-2 focus:outline-none focus:ring-2 focus:ring-gray-800" />
                {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}
            </div>
            <div className="flex flex-col gap-1 mb-4">
                <label htmlFor="name" className="text-sm">Email</label>
                <input type="text"
                    id="email"
                    {...register('email')}
                    className="border border-gray-200 rounded-lg py-2 focus:outline-none focus:ring-2 focus:ring-gray-800" />
                {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
            </div>
            <div className="flex flex-col gap-1 mb-4">
                <label htmlFor="name" className="text-sm">Phone Number</label>
                <input type="text"
                    id="phone"
                    {...register('phone')}
                    className="border border-gray-200 rounded-lg py-2 focus:outline-none focus:ring-2 focus:ring-gray-800" />
                {errors.phone && <p className="text-red-500 text-sm">{errors.phone.message}</p>}
            </div>
            <div className="flex flex-col gap-1 mb-4">
                <label htmlFor="name" className="text-sm">Address</label>
                <input type="text"
                    id="address"
                    {...register('address')}
                    className="border border-gray-200 rounded-lg py-2 focus:outline-none focus:ring-2 focus:ring-gray-800" />
                {errors.address && <p className="text-red-500 text-sm">{errors.address.message}</p>}
            </div>
            <div className="flex flex-col gap-1 mb-4">
                <label htmlFor="name" className="text-sm">City</label>
                <input type="text"
                    id="city"
                    {...register('city')}
                    className="border border-gray-200 rounded-lg py-2 focus:outline-none focus:ring-2 focus:ring-gray-800" />
                {errors.city && <p className="text-red-500 text-sm">{errors.city.message}</p>}
            </div>
            <button type='submit' 
                    className="w-full flex items-center justify-center  bg-gray-800  text-white rounded-full p-2 hover:bg-gray-800 transition-all duration-300 cursor-pointer">
                     Continue
                <ArrowRight className="w-3 h-3" />
            </button>
        </form>
    )
}

export default ShipingForm