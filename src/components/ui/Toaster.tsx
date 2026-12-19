import { Toaster as SonnerToaster } from "sonner"

export function Toaster() {
  return (
    <SonnerToaster
      position="top-right"
      gap={12}
      visibleToasts={4}
      toastOptions={{ unstyled: true }}
    />
  )
}
