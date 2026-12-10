import { eventBus } from "../lib/eventBus";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
export default function BookCard({
  book,
  onBorrow,
  isBorrowed,
}) {
  const {
    title,
    author,
    genre,
    pages,
    available,
  } = book;
  const [isChecking, setIsChecking] = useState(false);
  const [availabilityResult, setAvailabilityResult] =
    useState("");
  const isAvailableNow =
    available && !isBorrowed;
  function handleCheckAvailability() {
    setIsChecking(true);
    setAvailabilityResult("");
    const availabilityPromise = new Promise(
      (resolve) => {
        setTimeout(() => {
          resolve(isAvailableNow);
        }, 1500);
      }
    );
    availabilityPromise.then((result) => {
      const message = result
        ? "Disponível para empréstimo"
        : "Indisponível no momento";
      setAvailabilityResult(message);
      eventBus.emit(
        "activity",
        `Consulta de ${title}: ${message}`
      );
      setIsChecking(false);
    });
  }
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{author}</CardDescription>
      </CardHeader>
      <CardContent>
        <p>Gênero: {genre}</p>
        <p>Páginas: {pages}</p>

        <p className="mt-2 font-medium">
          {isAvailableNow
            ? "Disponível"
            : "Emprestado"}
        </p>
        {isChecking && (
          <p
            className="mt-3 text-blue-600"
            aria-live="polite"
          >
            Consultando...
          </p>
        )}
        {!isChecking && availabilityResult && (
          <p
            className="mt-3 font-medium"
            aria-live="polite"
          >
            {availabilityResult}
          </p>
        )}
      </CardContent>
      <CardFooter className="flex flex-wrap gap-2">
        <Button
          type="button"
          onClick={() => onBorrow(book)}
          disabled={!isAvailableNow}
        >
          {isBorrowed
            ? "Emprestado"
            : isAvailableNow
            ? "Emprestar"
            : "Indisponível"}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={handleCheckAvailability}
          disabled={isChecking}
        >
          {isChecking
            ? "Consultando..."
            : "Consultar disponibilidade"}
        </Button>
      </CardFooter>
    </Card>
  );
}