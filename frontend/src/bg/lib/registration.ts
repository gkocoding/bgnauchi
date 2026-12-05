import { z } from "zod";

export const registrationSchema = z.object({
  username: z
    .string()
    .trim()
    .min(3, "Потребителското име трябва да е поне 3 знака.")
    .max(150, "Потребителското име е твърде дълго."),
  email: z.string().trim().email("Въведи валиден имейл.").max(254, "Имейлът е твърде дълъг."),
  password: z
    .string()
    .min(8, "Паролата трябва да е поне 8 знака.")
    .max(128, "Паролата е твърде дълга."),
  termsAccepted: z.literal(true, { error: "Приеми условията и поверителността, за да продължиш." }),
  ageConfirmed: z.literal(true, { error: "Потвърди възрастта или родителското съгласие." }),
});
