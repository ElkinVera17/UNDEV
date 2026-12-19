export type Challenge = {
  id: string
  concept: string
  prompt: string
  hint: string
}

export const CHALLENGES: Challenge[] = [
  {
    id: "variable",
    concept: "Variable",
    prompt: "Explica con tus propias palabras qué es una variable.",
    hint: "Piensa en una caja con etiqueta: guardas un valor y puedes cambiarlo cuando quieras.",
  },
  {
    id: "conditional",
    concept: "Condicional if",
    prompt: "Explica con tus propias palabras qué hace un condicional if.",
    hint: "Como decidir llevar paraguas solo si está lloviendo.",
  },
  {
    id: "loop",
    concept: "Bucle",
    prompt: "Explica con tus propias palabras qué es un bucle.",
    hint: "Como repetir una canción hasta que se acabe la lista.",
  },
  {
    id: "function",
    concept: "Función",
    prompt: "Explica con tus propias palabras qué es una función.",
    hint: "Una receta: recibe ingredientes, hace un proceso y devuelve un plato.",
  },
]
