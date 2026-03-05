"use client"

import type React from "react"
import { useActionState, useEffect, useMemo, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { submitContact } from "@/app/contact/actions"
import { useFormStatus } from "react-dom"

type ActionState = {
  status: "idle" | "success" | "error"
  message?: string
  errors?: Record<string, string>
}

function SubmitButton() {
  const { pending } = useFormStatus()
  return (
    <Button
      type="submit"
      disabled={pending}
      className="w-full bg-[#4e3155] hover:bg-[#4e3155]/80 text-white rounded-lg py-6 text-base font-medium disabled:opacity-70"
    >
      {pending ? "Enviando…" : "Enviar"}
    </Button>
  )
}

function Dropzone({ name, error }: { name: string; error?: string }) {
  const inputRef = useRef<HTMLInputElement | null>(null)
  const [file, setFile] = useState<File | null>(null)
  const onFiles = (files: FileList | null) => {
    if (!files || files.length === 0) return
    setFile(files[0])
  }

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    onFiles(e.dataTransfer.files)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onFiles(e.target.files)
  }

  const label = useMemo(() => (file ? file.name : "Adjuntar cv"), [file])

  return (
    <div className="space-y-2">
      <Label htmlFor={name} className="text-gray-700 text-sm">
        Formación Profesional
      </Label>
      <input
        ref={inputRef}
        id={name}
        name={name}
        type="file"
        accept=".pdf,.doc,.docx,.png,.jpg,.jpeg"
        className="hidden"
        onChange={handleChange}
      />
      <div
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleDrop}
        className="rounded-lg border border-dashed border-gray-300 h-28 flex items-center justify-center text-gray-500 cursor-pointer bg-white/40"
        aria-label="Zona para soltar archivos"
      >
        <span className="text-sm select-none">{label}</span>
      </div>
      {error ? <p className="text-sm text-red-600">{error}</p> : null}
    </div>
  )
}

export default function ContactPage() {
  const initialState: ActionState = { status: "idle" }
  const [state, formAction] = useActionState(submitContact, initialState)
  const [showBanner, setShowBanner] = useState(false)
  const [ocupacion, setOcupacion] = useState<"estudiante" | "recibido" | "">("")
  const [progresoCarrera, setProgresoCarrera] = useState("")
  const [cursoADT, setCursoADT] = useState("")

  useEffect(() => {
    if (state.status !== "idle") {
      const run = () => setShowBanner(true)
      // View Transition where supported
      const anyDoc = document as unknown as {
        startViewTransition?: (cb: () => void) => void
      }
      if (anyDoc.startViewTransition) {
        anyDoc.startViewTransition(run)
      } else {
        run()
      }
    }
  }, [state.status])

  return (
    <div className="min-h-screen flex flex-col max-md:py-24">
      <main className="flex-1 bg-white py-16 px-4 md:px-6 flex items-center justify-center">
        <div className="container mx-auto max-w-3xl w-full">
          <form
            action={formAction}
            className="space-y-6"
            encType="multipart/form-data"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="nombre" className="text-gray-700 text-sm">
                  Nombre
                </Label>
                <Input
                  id="nombre"
                  name="nombre"
                  type="text"
                  required
                  placeholder="Nombre..."
                  aria-invalid={Boolean(state.errors?.nombre)}
                  className="rounded-lg border-gray-300 focus:border-[#b695c0] focus:ring-[#b695c0]"
                />
                {state.errors?.nombre ? (
                  <p className="text-sm text-red-600">{state.errors.nombre}</p>
                ) : null}
              </div>

              <div className="space-y-2">
                <Label htmlFor="apellido" className="text-gray-700 text-sm">
                  Apellido
                </Label>
                <Input
                  id="apellido"
                  name="apellido"
                  type="text"
                  required
                  placeholder="Apellido..."
                  aria-invalid={Boolean(state.errors?.apellido)}
                  className="rounded-lg border-gray-300 focus:border-[#b695c0] focus:ring-[#b695c0]"
                />
                {state.errors?.apellido ? (
                  <p className="text-sm text-red-600">
                    {state.errors.apellido}
                  </p>
                ) : null}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-gray-700 text-sm">
                Correo electrónico
              </Label>
              <Input
                id="email"
                name="email"
                type="email"
                required
                placeholder="Correo electrónico..."
                aria-invalid={Boolean(state.errors?.email)}
                className="rounded-lg border-gray-300 focus:border-[#b695c0] focus:ring-[#b695c0]"
              />
              {state.errors?.email ? (
                <p className="text-sm text-red-600">{state.errors.email}</p>
              ) : null}
            </div>

            <div className="space-y-2">
              <Label htmlFor="ocupacion" className="text-gray-700 text-sm">
                Formación actual
              </Label>
              <input type="hidden" name="ocupacion" value={ocupacion} />
              <Select
                value={ocupacion}
                onValueChange={(value) => {
                  setOcupacion(value as "estudiante" | "recibido")
                  setProgresoCarrera("")
                }}
                required
              >
                <SelectTrigger
                  id="ocupacion"
                  className="w-full rounded-lg border-gray-300 focus:border-[#b695c0] focus:ring-[#b695c0]"
                  aria-invalid={Boolean(state.errors?.ocupacion)}
                >
                  <SelectValue placeholder="Seleccione su formación..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="estudiante">Estudiante</SelectItem>
                  <SelectItem value="recibido">Recibido</SelectItem>
                </SelectContent>
              </Select>
              {state.errors?.ocupacion ? (
                <p className="text-sm text-red-600">{state.errors.ocupacion}</p>
              ) : null}
            </div>

            {ocupacion === "estudiante" && (
              <div className="space-y-2">
                <Label
                  htmlFor="progresoCarrera"
                  className="text-gray-700 text-sm"
                >
                  Progreso de la carrera
                </Label>
                <input
                  type="hidden"
                  name="progresoCarrera"
                  value={progresoCarrera}
                />
                <Select
                  value={progresoCarrera}
                  onValueChange={setProgresoCarrera}
                  required
                >
                  <SelectTrigger
                    id="progresoCarrera"
                    className="w-full rounded-lg border-gray-300 focus:border-[#b695c0] focus:ring-[#b695c0]"
                    aria-invalid={Boolean(state.errors?.progresoCarrera)}
                  >
                    <SelectValue placeholder="Seleccione el progreso..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="mas-del-70">
                      Más del 70% de la carrera
                    </SelectItem>
                    <SelectItem value="menos-del-70">
                      Menos del 70% de la carrera
                    </SelectItem>
                  </SelectContent>
                </Select>
                {state.errors?.progresoCarrera ? (
                  <p className="text-sm text-red-600">
                    {state.errors.progresoCarrera}
                  </p>
                ) : null}
              </div>
            )}

            {ocupacion === "recibido" && (
              <div className="space-y-2">
                <Label
                  htmlFor="tituloRecibido"
                  className="text-gray-700 text-sm"
                >
                  Título recibido
                </Label>
                <Input
                  id="tituloRecibido"
                  name="tituloRecibido"
                  type="text"
                  required
                  placeholder="Ej. Licenciado en Psicología..."
                  aria-invalid={Boolean(state.errors?.tituloRecibido)}
                  className="rounded-lg border-gray-300 focus:border-[#b695c0] focus:ring-[#b695c0]"
                />
                {state.errors?.tituloRecibido ? (
                  <p className="text-sm text-red-600">
                    {state.errors.tituloRecibido}
                  </p>
                ) : null}
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="cursoADT" className="text-gray-700 text-sm">
                ¿Tiene curso AT?
              </Label>
              <input type="hidden" name="cursoADT" value={cursoADT} />
              <Select value={cursoADT} onValueChange={setCursoADT} required>
                <SelectTrigger
                  id="cursoADT"
                  className="w-full rounded-lg border-gray-300 focus:border-[#b695c0] focus:ring-[#b695c0]"
                  aria-invalid={Boolean(state.errors?.cursoADT)}
                >
                  <SelectValue placeholder="Seleccione una opción..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="si">Sí</SelectItem>
                  <SelectItem value="no">No</SelectItem>
                </SelectContent>
              </Select>
              {state.errors?.cursoADT ? (
                <p className="text-sm text-red-600">{state.errors.cursoADT}</p>
              ) : null}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label
                  htmlFor="disponibilidad"
                  className="text-gray-700 text-sm"
                >
                  Días y horarios disponibles
                </Label>
                <Input
                  id="disponibilidad"
                  name="disponibilidad"
                  type="text"
                  placeholder="Ej. Lun a Vie 14 a 18 hs"
                  required
                  aria-invalid={Boolean(state.errors?.disponibilidad)}
                  className="rounded-lg border-gray-300 focus:border-[#b695c0] focus:ring-[#b695c0]"
                />
                {state.errors?.disponibilidad ? (
                  <p className="text-sm text-red-600">
                    {state.errors.disponibilidad}
                  </p>
                ) : null}
              </div>

              <div className="space-y-2">
                <Label htmlFor="zona" className="text-gray-700 text-sm">
                  Zona de preferencia
                </Label>
                <Input
                  id="zona"
                  name="zona"
                  type="text"
                  placeholder="Ej. Palermo, CABA"
                  required
                  aria-invalid={Boolean(state.errors?.zona)}
                  className="rounded-lg border-gray-300 focus:border-[#b695c0] focus:ring-[#b695c0]"
                />
                {state.errors?.zona ? (
                  <p className="text-sm text-red-600">{state.errors.zona}</p>
                ) : null}
              </div>
            </div>

            <Dropzone name="cv" error={state.errors?.cv} />

            <SubmitButton />
          </form>

          {showBanner && state.status !== "idle" ? (
            <div
              role="status"
              className={`mb-6 mt-4 rounded-lg p-4 text-sm ${
                state.status === "success"
                  ? "bg-green-50 text-green-800 border border-green-200"
                  : "bg-red-50 text-red-800 border border-red-200"
              }`}
            >
              {state.message}
            </div>
          ) : null}
        </div>
      </main>
    </div>
  )
}
