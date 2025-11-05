import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

/** Schéma de validation */
const schema = z.object({
  email: z.string().email("Adresse email invalide"),
  password: z.string().min(8, "Au moins 8 caractères"),
  remember: z.boolean().default(false),
});

/** Hook réutilisable pour la connexion */
export function useLoginForm(onSubmit) {
  const form = useForm({
    resolver: zodResolver(schema),
    mode: "onChange",
    defaultValues: { email: "", password: "", remember: false },
  });

  const submit = form.handleSubmit(async (data) => {
    // Ici, branche ton appel API (ex: POST /auth/login)
    // await api.login(data)
    await Promise.resolve(onSubmit?.(data));
  });

  return { ...form, submit };
}
