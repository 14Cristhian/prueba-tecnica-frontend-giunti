"use client";

import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, Send } from "lucide-react";

import { Button, FormField, Input, Textarea } from "@/components/ui";
import { contactSchema, type ContactFormValues } from "../lib/schema";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    mode: "onBlur",
    defaultValues: { name: "", email: "", message: "" },
  });

  const onSubmit = handleSubmit(async () => {
    // No backend is required — simulate a short network round-trip so the
    // loading and success states behave like the real thing.
    await new Promise((resolve) => setTimeout(resolve, 900));
    setSubmitted(true);
    reset();
  });

  if (submitted) {
    return <SuccessPanel onReset={() => setSubmitted(false)} />;
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      aria-label="Modulo di contatto"
      className="flex flex-col gap-5 rounded-2xl border border-line bg-surface p-6 shadow-sm sm:p-8"
    >
      <FormField id="name" label="Nome" required error={errors.name?.message}>
        {({ id, describedBy, invalid }) => (
          <Input
            id={id}
            type="text"
            autoComplete="name"
            placeholder="Il tuo nome"
            aria-invalid={invalid}
            aria-describedby={describedBy}
            {...register("name")}
          />
        )}
      </FormField>

      <FormField id="email" label="Email" required error={errors.email?.message}>
        {({ id, describedBy, invalid }) => (
          <Input
            id={id}
            type="email"
            autoComplete="email"
            placeholder="nome@esempio.it"
            aria-invalid={invalid}
            aria-describedby={describedBy}
            {...register("email")}
          />
        )}
      </FormField>

      <FormField
        id="message"
        label="Messaggio"
        required
        error={errors.message?.message}
        hint="Raccontaci come possiamo aiutarti (minimo 10 caratteri)."
      >
        {({ id, describedBy, invalid }) => (
          <Textarea
            id={id}
            rows={5}
            placeholder="Scrivi il tuo messaggio…"
            aria-invalid={invalid}
            aria-describedby={describedBy}
            {...register("message")}
          />
        )}
      </FormField>

      <Button
        type="submit"
        variant="accent"
        size="lg"
        disabled={isSubmitting}
        className="mt-1 w-full sm:w-auto sm:self-start"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="size-4.5 animate-spin" aria-hidden />
            Invio in corso…
          </>
        ) : (
          <>
            <Send className="size-4.5" aria-hidden />
            Invia messaggio
          </>
        )}
      </Button>
    </form>
  );
}

function SuccessPanel({ onReset }: { onReset: () => void }) {
  const panelRef = useRef<HTMLDivElement>(null);

  // Move focus to the confirmation so keyboard and screen-reader users are not
  // stranded on the now-unmounted submit button.
  useEffect(() => {
    panelRef.current?.focus();
  }, []);

  return (
    <div
      ref={panelRef}
      role="status"
      tabIndex={-1}
      className="flex flex-col items-center gap-4 rounded-2xl border border-success-500/30 bg-success-50 p-8 text-center shadow-sm focus:outline-none"
    >
      <span className="grid size-14 place-items-center rounded-full bg-success-500/15 text-success-600">
        <CheckCircle2 className="size-8" aria-hidden />
      </span>
      <div className="flex flex-col gap-1">
        <h3 className="font-display text-xl font-semibold text-ink">
          Messaggio inviato!
        </h3>
        <p className="max-w-sm text-ink-soft">
          Grazie per averci contattato. Il nostro team ti risponderà al più
          presto.
        </p>
      </div>
      <Button variant="outline" onClick={onReset}>
        Invia un altro messaggio
      </Button>
    </div>
  );
}
