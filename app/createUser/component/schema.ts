import {z} from "zod";
 export const formSchema = z.object({
    name: z.string()
      .min(1, "minimum 1 character").max(30, "maximum 30 characters")
      .regex(
        /^[A-Z][a-z]*(\s[A-Z][a-z]*)*$/,
        "First letter of each word must be uppercase, rest lowercase, no special characters"
      ),
      gender: z.enum(["male", "female", "other"]).default("male"),
      age: z.coerce.number().min(1, "minimum 1 year old"),
  })

  export type formSchemaInputType = z.input<typeof formSchema>
  export type formSchemaOutputType = z.output<typeof formSchema>