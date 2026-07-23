import React from 'react'

export default async function ProductDetails({ 
    params,
    searchParams,
 }: {
    params: Promise<{ productId: string }>;
    searchParams: Promise<{ color?: string }>;
    
}) {
    // const productId= (await params).productId;
    // const color = (await searchParams).color;
    const {productId} = await params;
    const {color} = await searchParams;

  return (
<h1> Details about product {productId} {color} </h1>  )
}
