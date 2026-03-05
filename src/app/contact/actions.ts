"use server"

import { Resend } from "resend"
import { z } from "zod"
import ContactEmail from "@/emails/ContactEmail"
import { CONTACT_EMAIL } from "@/lib/constants"

const schema = z
  .object({
    nombre: z.string().min(2, "Ingrese su nombre"),
    apellido: z.string().min(2, "Ingrese su apellido"),
    email: z.string().email("Correo inválido"),
    disponibilidad: z.string().min(2, "Ingrese disponibilidad"),
    zona: z.enum(["caba", "gba-norte", "gba-sur", "gba-oeste"], {
      message: "Seleccione una zona",
    }),
    ocupacion: z.enum(["estudiante", "recibido"], {
      message: "Seleccione su ocupación actual",
    }),
    progresoCarrera: z.string().optional(),
    tituloRecibido: z.string().optional(),
    cursoADT: z.enum(["si", "no"], {
      message: "Seleccione si tiene curso AT",
    }),
    cv: z
      .any()
      .refine((f) => f instanceof File, "Adjunte un archivo")
      .optional(),
  })
  .refine(
    (data) => {
      if (data.ocupacion === "estudiante") {
        return data.progresoCarrera && data.progresoCarrera.length > 0
      }
      return true
    },
    {
      message: "Seleccione el progreso de su carrera",
      path: ["progresoCarrera"],
    }
  )
  .refine(
    (data) => {
      if (data.ocupacion === "recibido") {
        return data.tituloRecibido && data.tituloRecibido.length > 0
      }
      return true
    },
    {
      message: "Ingrese el título recibido",
      path: ["tituloRecibido"],
    }
  )

type ActionState = {
  status: "idle" | "success" | "error"
  message?: string
  errors?: Record<string, string>
}

export async function submitContact(
  _: ActionState,
  formData: FormData
): Promise<ActionState> {
  try {
    const data = {
      nombre: String(formData.get("nombre") ?? ""),
      apellido: String(formData.get("apellido") ?? ""),
      email: String(formData.get("email") ?? ""),
      disponibilidad: String(formData.get("disponibilidad") ?? ""),
      zona: String(formData.get("zona") ?? ""),
      ocupacion: String(formData.get("ocupacion") ?? "") as
        | "estudiante"
        | "recibido",
      progresoCarrera: String(formData.get("progresoCarrera") ?? ""),
      tituloRecibido: String(formData.get("tituloRecibido") ?? ""),
      cursoADT: String(formData.get("cursoADT") ?? "") as "si" | "no",
      cv: formData.get("cv") as File | null,
    }

    const parsed = schema.safeParse(data)
    if (!parsed.success) {
      const errors: Record<string, string> = {}
      for (const issue of parsed.error.issues) {
        const k = issue.path[0] as string
        if (!errors[k]) errors[k] = issue.message
      }
      return { status: "error", message: "Revisá los campos marcados.", errors }
    }

    const resend = new Resend(process.env.RESEND_API_KEY)

    let attachments: { filename: string; content: string }[] | undefined
    if (data.cv instanceof File && data.cv.size > 0) {
      const arrayBuffer = await data.cv.arrayBuffer()
      const base64 = Buffer.from(arrayBuffer).toString("base64")
      attachments = [
        {
          filename: data.cv.name,
          content: base64,
        },
      ]
    }

    const subject = `Nuevo contacto - ${data.nombre} ${data.apellido}`
    const text = `Nombre: ${data.nombre} ${data.apellido}\nEmail: ${
      data.email
    }\nOcupación: ${
      data.ocupacion === "estudiante" ? "Estudiante" : "Recibido"
    }\n${
      data.ocupacion === "estudiante"
        ? `Progreso carrera: ${data.progresoCarrera}`
        : `Título recibido: ${data.tituloRecibido}`
    }\nCurso ADT: ${data.cursoADT === "si" ? "Sí" : "No"}\nDisponibilidad: ${
      data.disponibilidad
    }\nZona: ${data.zona}`
    const reactEmail = ContactEmail({
      nombre: data.nombre,
      apellido: data.apellido,
      email: data.email,
      ocupacion: data.ocupacion,
      progresoCarrera: data.progresoCarrera || undefined,
      tituloRecibido: data.tituloRecibido || undefined,
      cursoADT: data.cursoADT,
      disponibilidad: data.disponibilidad,
      zona: data.zona,
    })

    const { error } = await resend.emails.send({
      from: "Equipo GADI <hi@equipogadi.com.ar>",
      to: [CONTACT_EMAIL],
      subject,
      react: reactEmail,
      text,
      replyTo: data.email,
      attachments,
    })

    console.log(error)

    return {
      status: "success",
      message: "¡Gracias! Te contactaremos a la brevedad.",
    }
  } catch (err) {
    console.error("contact action error", err)
    return {
      status: "error",
      message: "Ocurrió un error al enviar. Intentá nuevamente más tarde.",
    }
  }
}
