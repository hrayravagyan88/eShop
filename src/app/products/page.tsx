import React from 'react'
import ProductList from '../components/ProductList'


const Productspage = async ({searchParams}:{searchParams:Promise<{category:string}>}) => {
  const category= (await searchParams).category;
  
  return (
    <ProductList category= {category} params= 'products'/>
  )
}

export default Productspage