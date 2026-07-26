'use server';
import React from 'react'
import { formSchemaOutputType } from '../component/schema';
import { usersTable } from '@/db/schema';
import { db } from '@/db';

export default async function createUseraction( data : formSchemaOutputType ) {
 try {
    const result = await db.insert(usersTable).values({  
    name: data.name,
    age: data.age,
    gender: data.gender, 
 })
 return {
    message: "user created successfully"
 }
 } catch (error) {
    console.log(error)
    
 return{
    message: "error occured"
 }
}
}
