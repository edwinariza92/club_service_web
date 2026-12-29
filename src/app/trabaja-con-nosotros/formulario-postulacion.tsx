"use client";

import { useRef, useState } from "react";
import { CheckCircle2, FileText, Loader2, Send, Upload } from "lucide-react";
import { EMAIL_CONTACTO } from "@/lib/links";

const MAX_ARCHIVO = 5 * 1024 * 1024;
const EXTENSIONES_PERMITIDAS = ["pdf", "doc", "docx"];

const areas = [
  "Recepción y control de acceso",
  "Piscina",
  "Gimnasio",
  "Aseo y zonas comunes",
  "Todería y apoyo operativo",
  "Actividades recreativas",
  "Mantenimiento menor",
  "Soporte administrativo",
  "Otro",
];

export function FormularioPostulacion() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [nombreArchivo, setNombreArchivo] = useState<string | null>(null);
  const [archivoValido, setArchivoValido] = useState(false);
  const [archivoError, setArchivoError] = useState<string | null>(null);
  const [enviando, setEnviando] = useState(false);
  const [enviado, setEnviado] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function validarArchivo(archivo: File | undefined): string | null {
    if (!archivo) return null;
    const extension = archivo.name.split(".").pop()?.toLowerCase() ?? "";
    if (!EXTENSIONES_PERMITIDAS.includes(extension)) {
      return "La hoja de vida debe ser un archivo PDF, DOC o DOCX.";
    }
    if (archivo.size > MAX_ARCHIVO) {
      return "La hoja de vida no puede superar los 5 MB.";
    }
    return null;
  }

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const archivo = event.currentTarget.files?.[0];
    const mensajeError = validarArchivo(archivo);

    if (mensajeError || !archivo) {
      event.currentTarget.value = "";
      setNombreArchivo(null);
      setArchivoValido(false);
      setArchivoError(mensajeError);
      return;
    }

    setNombreArchivo(archivo.name);
    setArchivoValido(true);
    setArchivoError(null);
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!archivoValido) {
      setArchivoError("Selecciona una hoja de vida PDF, DOC o DOCX de máximo 5 MB.");
      return;
    }

    const form = event.currentTarget;
    setEnviando(true);
    setError(null);

    try {
      const response = await fetch("/__forms.html", {
        method: "POST",
        body: new FormData(form),
      });

      if (!response.ok) throw new Error("No se pudo enviar la postulación");
      setEnviado(true);
      form.reset();
      if (fileInputRef.current) fileInputRef.current.value = "";
      setNombreArchivo(null);
      setArchivoValido(false);
      setArchivoError(null);
    } catch {
      setError(
        `No pudimos enviar tu postulación. Escríbenos a ${EMAIL_CONTACTO} y te atendemos de inmediato.`
      );
    } finally {
      setEnviando(false);
    }
  }

  if (enviado) {
    return (
      <div className="flex flex-col items-center rounded-panel border border-esmeralda/40 bg-esmeralda-100 p-8 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white">
          <CheckCircle2 className="h-7 w-7 text-esmeralda-600" />
        </div>
        <h2 className="mt-4 text-2xl font-semibold text-navy">Postulación recibida</h2>
        <p className="mt-2 max-w-md text-sm leading-6 text-gris-600">
          Gracias por tu interés en Club Service. Revisaremos tu hoja de vida y te
          contactaremos cuando haya una oportunidad para ti.
        </p>
        <button
          type="button"
          onClick={() => setEnviado(false)}
          className="mt-6 text-sm font-semibold text-navy underline decoration-esmeralda underline-offset-4"
        >
          Enviar otra postulación
        </button>
      </div>
    );
  }

  return (
    <form
      name="trabaja-con-nosotros"
      method="POST"
      encType="multipart/form-data"
      data-netlify="true"
      netlify-honeypot="bot-field"
      onSubmit={handleSubmit}
      className="rounded-panel border border-gris-300 bg-white p-6 shadow-suave md:p-8"
    >
      <input type="hidden" name="form-name" value="trabaja-con-nosotros" />
      <p className="hidden">
        <label>
          No completar
          <input name="bot-field" />
        </label>
      </p>

      <h2 className="text-2xl font-semibold text-navy">Envíanos tu postulación</h2>
      <p className="mt-2 text-sm text-gris-600">
        Completa tus datos y adjunta tu hoja de vida.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="nombre" className="text-sm font-medium text-gris-900">
            Nombre y apellido
          </label>
          <input
            id="nombre"
            name="nombre"
            type="text"
            autoComplete="name"
            placeholder="Ana Gómez"
            required
            className="mt-1.5 h-11 w-full rounded-card border border-gris-300 bg-white px-3 text-sm text-gris-900 outline-none transition-shadow focus:shadow-foco"
          />
        </div>

        <div>
          <label htmlFor="correo" className="text-sm font-medium text-gris-900">
            Correo electrónico
          </label>
          <input
            id="correo"
            name="correo"
            type="email"
            autoComplete="email"
            placeholder="ana@correo.com"
            required
            className="mt-1.5 h-11 w-full rounded-card border border-gris-300 bg-white px-3 text-sm text-gris-900 outline-none transition-shadow focus:shadow-foco"
          />
        </div>

        <div>
          <label htmlFor="whatsapp" className="text-sm font-medium text-gris-900">
            WhatsApp
          </label>
          <input
            id="whatsapp"
            name="whatsapp"
            type="tel"
            autoComplete="tel"
            placeholder="300 123 4567"
            required
            className="mt-1.5 h-11 w-full rounded-card border border-gris-300 bg-white px-3 text-sm text-gris-900 outline-none transition-shadow focus:shadow-foco"
          />
        </div>

        <div>
          <label htmlFor="ciudad" className="text-sm font-medium text-gris-900">
            Ciudad
          </label>
          <input
            id="ciudad"
            name="ciudad"
            type="text"
            autoComplete="address-level2"
            placeholder="Bogotá"
            required
            className="mt-1.5 h-11 w-full rounded-card border border-gris-300 bg-white px-3 text-sm text-gris-900 outline-none transition-shadow focus:shadow-foco"
          />
        </div>

        <div>
          <label htmlFor="area" className="text-sm font-medium text-gris-900">
            Área o cargo de interés
          </label>
          <select
            id="area"
            name="area"
            defaultValue=""
            required
            className="mt-1.5 h-11 w-full rounded-card border border-gris-300 bg-white px-3 text-sm text-gris-900 outline-none transition-shadow focus:shadow-foco"
          >
            <option value="" disabled>
              Selecciona un área
            </option>
            {areas.map((area) => (
              <option key={area} value={area}>
                {area}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="hoja_de_vida" className="text-sm font-medium text-gris-900">
          Hoja de vida
        </label>
        <label
          htmlFor="hoja_de_vida"
          className="mt-1.5 flex cursor-pointer flex-col items-center justify-center rounded-card border border-dashed border-gris-300 bg-gris-50 px-4 py-6 text-center transition-colors hover:border-esmeralda-600 hover:bg-esmeralda-100/40 focus-within:shadow-foco"
        >
          <input
            ref={fileInputRef}
            id="hoja_de_vida"
            name="hoja_de_vida"
            type="file"
            accept=".pdf,.doc,.docx"
            required
            onChange={handleFileChange}
            aria-describedby={archivoError ? "hoja_de_vida_error" : undefined}
            className="sr-only"
          />
          {nombreArchivo ? (
            <FileText className="h-6 w-6 text-esmeralda-600" />
          ) : (
            <Upload className="h-6 w-6 text-navy" />
          )}
          <span className="mt-2 text-sm font-semibold text-navy">
            {nombreArchivo ?? "Haz clic para cargar tu hoja de vida"}
          </span>
          <span className="mt-1 text-xs text-gris-600">
            PDF, DOC o DOCX · máximo 5 MB
          </span>
        </label>
        {archivoError ? (
          <p
            id="hoja_de_vida_error"
            role="alert"
            className="mt-1.5 text-sm text-error"
          >
            {archivoError}
          </p>
        ) : null}
      </div>

      <div className="mt-4">
        <label htmlFor="mensaje" className="text-sm font-medium text-gris-900">
          Cuéntanos un poco más <span className="font-normal text-gris-600">(opcional)</span>
        </label>
        <textarea
          id="mensaje"
          name="mensaje"
          rows={3}
          placeholder="Experiencia, disponibilidad o cualquier detalle que quieras compartir..."
          className="mt-1.5 w-full rounded-card border border-gris-300 bg-white px-3 py-2.5 text-sm text-gris-900 outline-none transition-shadow focus:shadow-foco"
        />
      </div>

      <div className="mt-4 flex items-start gap-3">
        <input
          id="autorizacion"
          name="autorizacion"
          type="checkbox"
          value="si"
          required
          className="mt-1 h-4 w-4 shrink-0 rounded border-gris-300 accent-esmeralda-600"
        />
        <label htmlFor="autorizacion" className="text-xs leading-5 text-gris-600">
          Autorizo el tratamiento de mis datos personales y los de mi hoja de vida
          para el proceso de selección de Club Service, conforme a la{" "}
          <a
            href="/privacidad"
            className="font-semibold text-navy underline decoration-esmeralda underline-offset-2"
          >
            política de privacidad
          </a>
          .
        </label>
      </div>

      {error ? (
        <p role="alert" className="mt-4 rounded-card bg-red-50 px-4 py-3 text-sm text-error">
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={enviando}
        className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-card bg-navy px-6 text-base font-semibold text-white transition-colors hover:bg-navy-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {enviando ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Enviando...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            Enviar postulación
          </>
        )}
      </button>
      <p className="mt-3 text-center text-xs text-gris-600">
        Tus datos se usan únicamente para gestionar tu postulación.
      </p>
    </form>
  );
}
