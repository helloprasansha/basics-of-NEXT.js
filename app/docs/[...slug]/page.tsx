import React from 'react'

export default function Docs({ 
    params,
 }: {
    params: Promise<{ slug: string[] }>;
} ) {
    const { slug } = await params;
    if (slug?. length ===2){
        return <h1> viewing docs </h1>
    }
  return (
    <h1> Docs Home Page </h1>;
  )
}
