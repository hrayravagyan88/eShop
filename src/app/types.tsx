import {email, z} from 'zod';
export type ProductType = {
    id:string | number;
    name:string;
    price:number;
    shortDescription:string;
    description:string;
    sizes:string[];
    colors:string[];
    images:Record<string, string>;
}
export type ProductsType = ProductType[];
export type CartItemType = ProductType & {
    quantity:number;
    selectedSize:string;
    selectedColor:string;
};
export type CartItemsType = CartItemType[];

export const ShipingFormSchema = z.object ({
    name: z.string().min(1, 'First name is required'),
    email: z.email().min(1,'Invalid email address'),
    phone: z.string().min(1, 'Phone number is required').max(15,'Invalid phone number'),
    address: z.string().min(1, 'Address is required'),
    city: z.string().min(1, 'City is required'),
});
export type ShipingFormInputs = z.infer<typeof ShipingFormSchema>;


export const PaymentFormSchema = z.object ({
    cartHolder: z.string().min(1, 'Cart Holder is required'),
    cartNumber: z.string().min(16,'Cart Number is required').max(16,'Invalid Cart Number'),
    expirationDate: z.string().min(5, 'Expiration Date is required').max(5,'Invalid Expiration Date'),
    cvv: z.string().min(3, 'CVV is required').max(4,'Invalid CVV'),
});
export type PaymentFormInputs = z.infer<typeof PaymentFormSchema>;

export type CartStoreStateType = {
    cart:CartItemType[];
    hasHydrated:boolean;
}
export type CartStoreActionsType = {
    addToCart: (product:CartItemType) => void;
    removeFromCart: (product:CartItemType) => void;
    clearCart: () => void;
}

export type CartStoreType = CartStoreStateType & CartStoreActionsType; 