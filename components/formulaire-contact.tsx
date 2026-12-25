"use client"

import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { Button } from "@/components/ui/button"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { useDemande } from "@/components/demande"
import { site, sujets } from "@/lib/site"

type Valeurs = { nom: string; telephone: string; email: string; profil: string; sujet: string; message: string }

const profils = ["Particulier", "Entrepreneur", "Organisation"]
const champ = "h-12 bg-white text-base shadow-none md:text-base"

export default function FormulaireContact() {
  const { sujet } = useDemande()
  const [ouvert, setOuvert] = useState(false)
  const form = useForm<Valeurs>({
    defaultValues: { nom: "", telephone: "", email: "", profil: "Particulier", sujet: "", message: "" },
  })
  const { setValue } = form

  useEffect(() => {
    if (sujet) setValue("sujet", sujet, { shouldValidate: true })
  }, [sujet, setValue])

  // No backend endpoint exists yet: the request is handed to the visitor's mail app
  function envoyer(v: Valeurs) {
    const corps = [
      `Nom : ${v.nom}`,
      `Téléphone : ${v.telephone}`,
      v.email && `E-mail : ${v.email}`,
      `Profil : ${v.profil}`,
      v.message && `\n${v.message}`,
    ].filter(Boolean).join("\n")
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(v.sujet)}&body=${encodeURIComponent(corps)}`
    setOuvert(true)
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(envoyer)} noValidate className="grid gap-6 rounded-3xl bg-white p-6 lg:rounded-[32px] text-nuit sm:grid-cols-2 sm:p-10">
        <FormField
          control={form.control}
          name="nom"
          rules={{ required: "Indiquez votre nom." }}
          render={({ field }) => (
            <FormItem className="content-start">
              <FormLabel className="text-base">Nom et prénom</FormLabel>
              <FormControl><Input autoComplete="name" className={champ} {...field} /></FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="telephone"
          rules={{
            required: "Indiquez un numéro pour vous rappeler.",
            pattern: { value: /^\+?[\d\s.-]{8,20}$/, message: "Ce numéro semble incomplet." },
          }}
          render={({ field }) => (
            <FormItem className="content-start">
              <FormLabel className="text-base">Téléphone</FormLabel>
              <FormControl><Input type="tel" autoComplete="tel" className={champ} {...field} /></FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="profil"
          render={({ field }) => (
            <FormItem className="sm:col-span-2">
              <FormLabel asChild className="text-base"><span id="profil-label">Vous êtes</span></FormLabel>
              <FormControl>
                <RadioGroup aria-labelledby="profil-label" value={field.value} onValueChange={field.onChange} className="grid gap-3 sm:grid-cols-3">
                  {profils.map((profil) => (
                    <Label key={profil} className="h-12 cursor-pointer rounded-md border border-input px-4 text-base font-medium has-[[data-state=checked]]:border-bleu has-[[data-state=checked]]:bg-ciel">
                      <RadioGroupItem value={profil} className="bg-white shadow-none" />
                      {profil}
                    </Label>
                  ))}
                </RadioGroup>
              </FormControl>
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="sujet"
          rules={{ required: "Choisissez un service ou une formation." }}
          render={({ field }) => (
            <FormItem className="min-w-0 content-start">
              <FormLabel className="text-base">Votre demande</FormLabel>
              <Select value={field.value} onValueChange={(v) => v && field.onChange(v)}>
                <FormControl>
                  <SelectTrigger ref={field.ref} className="w-full min-w-0 bg-white text-base shadow-none data-[size=default]:h-12 *:data-[slot=select-value]:block *:data-[slot=select-value]:truncate">
                    <SelectValue placeholder="Choisissez" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent className="max-w-[calc(100vw-2rem)]">
                  {sujets.map((s) => <SelectItem key={s} value={s} className="py-2.5 text-base">{s}</SelectItem>)}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="email"
          rules={{ pattern: { value: /^\S+@\S+\.\S+$/, message: "Cette adresse semble incomplète." } }}
          render={({ field }) => (
            <FormItem className="content-start">
              <FormLabel className="text-base">E-mail (facultatif)</FormLabel>
              <FormControl><Input type="email" autoComplete="email" className={champ} {...field} /></FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem className="sm:col-span-2">
              <FormLabel className="text-base">Message (facultatif)</FormLabel>
              <FormControl><Textarea className="min-h-28 rounded-lg bg-white text-base shadow-none md:text-base" {...field} /></FormControl>
            </FormItem>
          )}
        />
        <div className="sm:col-span-2">
          <Button type="submit" className="h-14 w-full px-8 text-base font-semibold shadow-none hover:bg-nuit sm:w-auto">Envoyer par e-mail</Button>
          <p role="status" className="mt-4 leading-relaxed text-texte">
            {ouvert
              ? `Votre messagerie s’est ouverte : il reste à envoyer le message. Si rien ne s’affiche, écrivez à ${site.email}.`
              : "Votre messagerie s’ouvrira avec la demande déjà rédigée."}
          </p>
        </div>
      </form>
    </Form>
  )
}
