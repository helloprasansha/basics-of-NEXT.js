'use client';

import { Controller, useForm } from "react-hook-form"
import { formSchema, formSchemaInputType, formSchemaOutputType } from "./schema"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { zodResolver } from "@hookform/resolvers/zod"
import createUseraction from "../action/createUseraction";

export default function InputForm() {
    const [isLoading, setIsLoading] = useState (false)
    const form= useForm<formSchemaInputType, unknown, formSchemaOutputType>({
        resolver: zodResolver (formSchema),
        defaultValues: {
            name: "",
            gender: "male",
            age: 1,
        },
        mode: "onChange",
        reValidateMode: "onChange"
    })

    async function inputFormSubmit(data: formSchemaOutputType) {
        
       
            const res=await createUseraction(data)
            console.log(res.message)
       
    }

  return (
    <div className=' p-4 border-gray-400 border-2 px-2 m-2 bg-gray-50 text-black grid grid-6 gap-4'> 
    <form onSubmit= {form.handleSubmit(inputFormSubmit)} className= "justify-center overflow-hidden flex flex-col gap-2">
      <FieldGroup className='p-2 w-auto  border-2'>
    <Controller
    name='name'
    control={form.control}
    render={({field, fieldState})=> (
        <Field>
            <FieldLabel> Name </FieldLabel>

            <Input type= "text" {...field} placeholder='Enter your name'/>

            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
        </Field>
    )}
    />
     </FieldGroup>


 <FieldGroup className=' border-2 p-2'>
<Controller
    name='gender'
    control={form.control}
    render={({field, fieldState}) => (
        <Field>
            <FieldLabel>Gender</FieldLabel>
            <RadioGroup
                value={field.value}
                onValueChange={field.onChange}
            >
              <div className="flex items-center gap-5"> 
                <div>
                    <RadioGroupItem className= "border-gray-500" value="male" id="gender-male" />
                    <FieldLabel htmlFor="gender-male">Male</FieldLabel>
                </div>
                <div>
                    <RadioGroupItem  className= "border-gray-500" value="female" id="gender-female" />
                    <FieldLabel htmlFor="gender-female">Female</FieldLabel>
                </div>
                <div>
                    <RadioGroupItem  className= "border-gray-500" value="other" id="gender-other" />
                    <FieldLabel htmlFor="gender-other">Other</FieldLabel>
                </div>
                </div>
            </RadioGroup>
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
        </Field>
    )}
/>
</FieldGroup>

<FieldGroup className='p-2 w-auto  border-2'>
    <Controller
    name='age'
    control={form.control}
    render={({field, fieldState})=> (
        <Field>
            <FieldLabel> Age </FieldLabel>

            <Input type= "number" {...field} placeholder='Enter your age'/>

            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
        </Field>
    )}
    />
     </FieldGroup>


<Button type='submit' className="  border-2 p-2 w-30">
        {
            isLoading ? "submitting..." :"submit"
        }
    </Button>

   </form>
   </div>
   
  )
}