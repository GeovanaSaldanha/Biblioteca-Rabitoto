import { eventBus } from "../lib/eventBus"
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
export default function ReservationForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  function handleSubmit(event) {
    event.preventDefault();
    const trimmedEmail = email.trim();
    const atPosition = trimmedEmail.indexOf("@");
    const dotPosition = trimmedEmail.indexOf(".", atPosition);
    if (
      !trimmedEmail ||
      /\s/.test(trimmedEmail) ||
      atPosition <= 0 ||
      trimmedEmail[atPosition - 1] === "-" ||
      dotPosition <= atPosition + 1 ||
      dotPosition === trimmedEmail.length - 1
    ) {
      setError("Digite seu e-mail para continuar.");
      setSuccess("");
      return;
    }
   setError("");
   setSuccess(`Reserva solicitada com sucesso para ${trimmedEmail}`);
   eventBus.emit (
    "activity"
    `Reserva solicitada por: ${trimmedEmail}`
   )
   setEmail("")
  }
  function handleEmailChange(event) {
    setEmail(event.target.value);
    setError("");
    setSuccess("");
  }
  return (
    <section className="mt-8 space-y-4">
      <h2 className="text-2xl font-bold">Reservar um livro</h2>
      <form onSubmit={handleSubmit} noValidate className="space-y-3">
        <label htmlFor="reservation-email" className="font-medium">
          Seu e-mail:
        </label>
        <Input
          id="reservation-email"
          type="email"
          value={email}
          onChange={handleEmailChange}
          placeholder="exemplo@email.com"
          aria-invalid={Boolean(error)}
        />
        <Button type="submit">
          Solicitar reserva
        </Button>
      </form>
      {error && <p role="alert">{error}</p>}
      {success && <p role="status">{success}</p>}
    </section>
  );
}