import type { Lesson } from "../types"

export const LESSONS: Lesson[] = [
  {
    id: "variables",
    title: "Variables: cajas con nombre",
    description: "Guarda datos en cajas etiquetadas y cámbialos cuando quieras",
    duration: "10 min",
    steps: [
      {
        type: "explanation",
        title: "¿Qué es una variable?",
        body: [
          "Una variable es una caja con nombre donde guardas un valor: un número, un texto, una lista…",
          "Al darle un nombre, puedes leer lo que hay dentro cuando lo necesites y reemplazar el valor más tarde.",
          "Declaras una variable una vez y luego puedes cambiar lo que guarda sin cambiar su nombre.",
        ],
        animation: "variable-box",
      },
      {
        type: "quiz",
        question: "¿Qué valor tiene `edad` después de `let edad = 15; edad = edad + 1`?",
        options: ["14", "15", "16", "Da error"],
        correctIndex: 2,
        explanation: "Primero vale 15 y luego se le suma 1: queda en 16.",
      },
      {
        type: "explain",
        title: "Explícalo con tus palabras",
        prompt: "Imagina que le enseñas a un compañero qué es una variable. Escríbelo como si él no supiera programar.",
        concept: "variable",
        keyConcepts: ["caja", "nombre", "valor", "cambiar", "guardar"],
      },
    ],
  },
  {
    id: "condicionales",
    title: "Condicionales: decide el camino",
    description: "Haz que tu programa tome decisiones con if / else",
    duration: "8 min",
    steps: [
      {
        type: "explanation",
        title: "Si pasa esto, haz aquello",
        body: [
          "Un condicional ejecuta un bloque de código solo si una condición es verdadera.",
          "Piensa en una pregunta con dos caminos: si la respuesta es sí, tomas uno; si es no, tomas el otro.",
          "El camino que no se elige simplemente no se ejecuta. Eso es todo lo que hace un if / else.",
        ],
      },
      {
        type: "decision",
        title: "Tú decides: ¿llevas paraguas?",
        scenario:
          "Sales de casa y el cielo está gris: la condición «va a llover» puede ser verdadera o falsa. Elige qué hace tu programa.",
        question: "Si está lloviendo, ¿qué camino tomas?",
        options: [
          {
            label: "Llevar paraguas",
            outcome: "Sales seco",
            success: true,
          },
          {
            label: "Salir sin nada",
            outcome: "Te empapas",
            success: false,
          },
        ],
        reflection:
          "La condición (¿llueve?) decidió qué camino se ejecutó: if cuando es verdadera, else cuando no lo es.",
      },
      {
        type: "quiz",
        question: "Si tienes 16 años, la condición «edad mayor o igual a 18» es falsa. ¿Qué camino se ejecuta?",
        options: ["El camino del if", "El camino del else", "Ninguno", "Da error"],
        correctIndex: 1,
        explanation: "Como la condición es falsa, el programa entra al else.",
      },
      {
        type: "explain",
        title: "Explícalo con tus palabras",
        prompt: "Describe con un ejemplo de la vida diaria cuándo usarías un if y cuándo un else.",
        concept: "condicional",
        keyConcepts: ["si", "condición", "verdadero", "falso", "else"],
      },
    ],
  },
  {
    id: "bucles",
    title: "Bucles: repite sin copiar",
    description: "Repite instrucciones con for y while",
    duration: "9 min",
    steps: [
      {
        type: "explanation",
        title: "Una y otra vez",
        body: [
          "Un bucle repite un bloque de código varias veces.",
          "Usas un bucle cuando sabes cuántas vueltas dar (for) o cuando repites hasta que algo cambie (while).",
          "Cuidado con la condición de salida: si nunca se cumple, el bucle no termina (bucle infinito).",
        ],
        animation: "loop-ribbon",
      },
      {
        type: "quiz",
        question: "¿Cuántas veces se ejecuta el cuerpo del bucle `for (let i = 1; i <= 3; i++)`?",
        options: ["2 veces", "3 veces", "4 veces", "Infinitas"],
        correctIndex: 1,
        explanation: "i toma los valores 1, 2 y 3: tres vueltas.",
      },
      {
        type: "explain",
        title: "Explícalo con tus palabras",
        prompt: "Explica qué hace un bucle y qué pasaría si olvidas actualizar la variable que controla su fin.",
        concept: "bucle",
        keyConcepts: ["repetir", "condición", "vueltas", "infinito", "salida"],
      },
    ],
  },
]

export function getLesson(lessonId: string | undefined): Lesson | undefined {
  return LESSONS.find((lesson) => lesson.id === lessonId)
}
