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
          "En JavaScript se declara con let (puede cambiar) o const (no puede reasignarse).",
        ],
        code: "let edad = 15\nedad = edad + 1 // ahora edad vale 16",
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
          "if evalúa una expresión booleana (true o false); else cubre el resto de los casos.",
          "Puedes encadenar más condiciones con else if.",
        ],
        code: 'if (edad >= 18) {\n  console.log("Puede votar")\n} else {\n  console.log("Aún no")\n}',
      },
      {
        type: "quiz",
        question: "Con `edad = 16`, ¿qué imprime el código del ejemplo?",
        options: ['"Puede votar"', '"Aún no"', "Nada", "Da error"],
        correctIndex: 1,
        explanation: "16 >= 18 es falso, así que entra en el else.",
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
          "for es ideal cuando sabes cuántas vueltas darás; while, cuando repites hasta que algo cambie.",
          "Cuidado con la condición de salida: si nunca se cumple, el bucle no termina (bucle infinito).",
        ],
        code: "for (let i = 1; i <= 3; i++) {\n  console.log(i)\n}\n// imprime 1, 2, 3",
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
