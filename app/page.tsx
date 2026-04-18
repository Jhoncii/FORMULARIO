/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { User, Car, CheckCircle, Printer, MapPin, Search, ClipboardCheck } from "lucide-react";
import Image from "next/image";

// Esquema de validación
const formSchema = z.object({
  nombreAsegurado: z.string().min(3, "Requerido"),
  ci: z.string().min(10, "Requerido"),
  telefono: z.string().min(7, "Requerido"),
  tipoLicencia: z.string().min(1, "Requerido"),
  puntosLicencia: z.string().min(1, "Requerido"),
  uso: z.enum(["particular", "comercial"]),
  ciudad: z.string().min(2, "Requerido"),
  provincia: z.string().min(2, "Requerido"),
  marca: z.string().min(2, "Requerido"),
  modelo: z.string().min(2, "Requerido"),
  año: z.string().min(4, "Requerido"),
  placa: z.string().min(6, "Requerido"),
  color: z.string().min(2, "Requerido"),
  kilometraje: z.string().min(1, "Requerido"),
  motor: z.string().min(5, "Requerido"),
  chasis: z.string().min(5, "Requerido"),
  combustible: z.string().min(3, "Requerido"),
  valorAsegurado: z.string().min(1, "Requerido"),
  valoresExtras: z.string().optional(),
// Reemplaza la sección de accesoriosDetalle por esto:
  accesoriosDetalle: z.record(
    z.string(), // <--- ESTA ES LA LÍNEA QUE FALTABA
    z.object({
      n: z.string().optional(),
      extras: z.string().optional(),
      original: z.boolean().optional(),
      marca: z.string().optional(),
      modelo: z.string().optional(),
      valor: z.string().optional(),
      estado: z.string().optional(),
    })
  ).optional(),
  estadoPintura: z.enum(["bueno", "regular", "malo"]),
  estadoTapiceria: z.enum(["bueno", "regular", "malo"]),
  resultado: z.enum(["aprobado", "aprobado_condiciones", "rechazado"]),
  observaciones: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

export default function FormularioInspeccionProfesional() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  // Se eliminó la variable "errors" que no se estaba usando en la UI y se agregó el resolver de Zod
  const { register, handleSubmit } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      uso: "particular",
      estadoPintura: "bueno",
      estadoTapiceria: "bueno",
      resultado: "aprobado"
    }
  });

  const handlePrint = () => window.print();

  const onSubmit = (data: FormData) => {
    console.log("Reporte Generado:", data);
    alert("Guardado correctamente. Revisa la consola.");
  };

  const listaAccesoriosYPiezas = [
    "Radio / Pantalla", "Parlantes", "Antena", "Espejos", "Encendedor", "Cenicero", 
    "Moquetas", "Herramientas", "Gata / Llave", "Llanta Repuesto", "Extintor", 
    "Triángulos", "Botiquín", "Plumas / Limpiavidrios", "Tapacubos", "Neblineros / Halógenos", 
    "Airbags", "Alarma", "Vidrios Eléctricos", "Carrocería", "Guarda Choque Delantero", 
    "Guarda Choque Posterior", "Capot", "Mascarilla", "Parabrisas Delantero", 
    "Parabrisas Posterior", "Puertas Delanteras", "Puertas Posteriores", "Guardafangos Delantero", 
    "Guardafangos Posterior", "Techo", "Faros Delanteros", "Faros Posteriores", "Guías", 
    "Llantas", "Aros de Magnesio", "Emblemas", "Tablero de Instrumentos", 
    "Aire Acondicionado", "Tapicería Cueros", "Volante"
  ];

  return (
    <div className="min-h-screen bg-slate-100 p-2 md:p-6 font-sans text-slate-900">
      <div className="max-w-[1000px] mx-auto bg-white shadow-xl rounded-sm overflow-hidden print:shadow-none print:max-w-full">
        
        {/* ENCABEZADO */}
        <div className="p-6 border-b-4 border-slate-800 flex flex-col md:flex-row items-center gap-6 bg-white">
          <div className="flex-shrink-0">
            <Image src="/logo.png" alt="Logo" width={110} height={110} className="object-contain" priority />
          </div>
          <div className="text-center md:text-left flex-grow">
            <h1 className="text-2xl font-black text-slate-800 tracking-tighter">SW ACADEMY FORMULARIO DE INSPECCIÓN</h1>
            <h2 className="text-lg font-bold text-slate-600 uppercase">Vehículos Livianos</h2>
            <p className="text-xs font-bold text-indigo-600 mt-1">INSPECTORA: MICAELA FIALLOS</p>
          </div>
          <div className="text-right border-l pl-6 hidden md:block print:block">
            <p className="text-[10px] text-slate-400 font-bold uppercase">Fecha de Emisión</p>
            <p suppressHydrationWarning className="text-sm font-black">
              {isClient ? new Date().toLocaleDateString() : ""}
            </p>
            <p className="text-[10px] text-slate-400 font-bold uppercase mt-2">Validez</p>
            <p className="text-xs font-bold text-red-600">72 HORAS</p>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-6">
          
          {/* SECCIÓN 1: DATOS GENERALES */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <section className="space-y-4">
              <h3 className="text-xs font-black bg-slate-800 text-white px-3 py-1.5 flex items-center gap-2 uppercase">
                <User size={14} /> Datos del Asegurado
              </h3>
              <div className="grid grid-cols-2 gap-3">
                <div className="col-span-2 border-b border-slate-200">
                  <label className="text-[9px] font-bold text-slate-400 uppercase">Nombres y Apellidos</label>
                  <input {...register("nombreAsegurado")} className="w-full outline-none py-1 text-xs font-bold" />
                </div>
                <div className="border-b border-slate-200">
                  <label className="text-[9px] font-bold text-slate-400 uppercase">C.I. / RUC</label>
                  <input {...register("ci")} className="w-full outline-none py-1 text-xs font-bold" />
                </div>
                <div className="border-b border-slate-200">
                  <label className="text-[9px] font-bold text-slate-400 uppercase">Teléfono</label>
                  <input {...register("telefono")} className="w-full outline-none py-1 text-xs font-bold" />
                </div>
                <div className="border-b border-slate-200">
                  <label className="text-[9px] font-bold text-slate-400 uppercase">Tipo Licencia</label>
                  <input {...register("tipoLicencia")} className="w-full outline-none py-1 text-xs font-bold" />
                </div>
                <div className="border-b border-slate-200">
                  <label className="text-[9px] font-bold text-slate-400 uppercase">Puntos Licencia</label>
                  <input {...register("puntosLicencia")} className="w-full outline-none py-1 text-xs font-bold" />
                </div>
              </div>
            </section>

            <section className="space-y-4">
              <h3 className="text-xs font-black bg-slate-800 text-white px-3 py-1.5 flex items-center gap-2 uppercase">
                <MapPin size={14} /> Zona de Circulación
              </h3>
              <div className="grid grid-cols-2 gap-3">
                <div className="border-b border-slate-200">
                  <label className="text-[9px] font-bold text-slate-400 uppercase">Ciudad</label>
                  <input {...register("ciudad")} className="w-full outline-none py-1 text-xs font-bold" />
                </div>
                <div className="border-b border-slate-200">
                  <label className="text-[9px] font-bold text-slate-400 uppercase">Provincia</label>
                  <input {...register("provincia")} className="w-full outline-none py-1 text-xs font-bold" />
                </div>
                <div className="col-span-2 pt-2">
                  <label className="text-[9px] font-bold text-slate-400 uppercase block mb-1">Uso (Marcar con X)</label>
                  <div className="flex gap-6">
                    <label className="flex items-center gap-2 text-xs font-black cursor-pointer">
                      <input type="radio" value="particular" {...register("uso")} className="w-4 h-4 accent-slate-800" /> PARTICULAR
                    </label>
                    <label className="flex items-center gap-2 text-xs font-black cursor-pointer">
                      <input type="radio" value="comercial" {...register("uso")} className="w-4 h-4 accent-slate-800" /> COMERCIAL
                    </label>
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* SECCIÓN 2: DATOS DEL VEHÍCULO */}
          <section className="space-y-4">
            <h3 className="text-xs font-black bg-slate-800 text-white px-3 py-1.5 flex items-center gap-2 uppercase">
              <Car size={14} /> Identificación Técnica del Vehículo
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {["marca", "modelo", "año", "color", "placa", "kilometraje", "motor", "chasis", "combustible"].map((field) => (
                <div key={field} className="border-b border-slate-200">
                  <label className="text-[9px] font-bold text-slate-400 uppercase">{field}</label>
                  <input {...register(field as any)} className="w-full outline-none py-1 text-xs font-bold uppercase" />
                </div>
              ))}
              <div className="border-b border-indigo-200 bg-indigo-50/50 px-2 rounded-sm">
                <label className="text-[9px] font-bold text-indigo-600 uppercase">Valor Asegurado ($)</label>
                <input {...register("valorAsegurado")} placeholder="Ej. 15000" className="w-full outline-none py-1 text-xs font-bold uppercase bg-transparent" />
              </div>
              <div className="border-b border-indigo-200 bg-indigo-50/50 px-2 rounded-sm">
                <label className="text-[9px] font-bold text-indigo-600 uppercase">Valores Extras ($)</label>
                <input {...register("valoresExtras")} placeholder="Ej. 1200" className="w-full outline-none py-1 text-xs font-bold uppercase bg-transparent" />
              </div>
            </div>
          </section>

          {/* SECCIÓN 3: TABLA DE ACCESORIOS Y PIEZAS */}
          <section className="space-y-4">
            <h3 className="text-xs font-black bg-slate-800 text-white px-3 py-1.5 flex items-center gap-2 uppercase">
              <ClipboardCheck size={14} /> Inspección Detallada de Accesorios, Partes y Piezas
            </h3>
            
            <div className="overflow-x-auto border border-slate-300 rounded-sm">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-800 text-white text-[9px] uppercase tracking-wider">
                    <th className="p-1.5 border border-slate-600">Accesorios / Partes</th>
                    <th className="p-1.5 border border-slate-600 text-center w-10">N°</th>
                    <th className="p-1.5 border border-slate-600 w-16">Extras</th>
                    <th className="p-1.5 border border-slate-600 text-center w-14">Original</th>
                    <th className="p-1.5 border border-slate-600 w-24">Marca</th>
                    <th className="p-1.5 border border-slate-600 w-24">Modelo</th>
                    <th className="p-1.5 border border-slate-600 w-16 text-center">Valor</th>
                    <th className="p-1.5 border border-slate-600 text-center w-8 bg-green-700/80">B</th>
                    <th className="p-1.5 border border-slate-600 text-center w-8 bg-red-700/80">M</th>
                    <th className="p-1.5 border border-slate-600 text-center w-8 bg-yellow-600/80">R</th>
                  </tr>
                </thead>
                <tbody className="bg-white">
                  {listaAccesoriosYPiezas.map((item, index) => (
                    <tr key={index} className="border-b border-slate-200 hover:bg-slate-50 transition-colors">
                      <td className="p-1 px-2 text-[9px] font-bold text-slate-700 uppercase border-r border-slate-200">
                        {item}
                      </td>
                      <td className="p-0 border-r border-slate-200">
                        <input {...register(`accesoriosDetalle.${item}.n` as any)} className="w-full py-1 text-center text-[9px] font-bold outline-none bg-transparent" />
                      </td>
                      <td className="p-0 border-r border-slate-200">
                        <input {...register(`accesoriosDetalle.${item}.extras` as any)} className="w-full py-1 px-1 text-[9px] font-bold outline-none bg-transparent" />
                      </td>
                      <td className="p-1 border-r border-slate-200 text-center align-middle">
                        <input type="checkbox" {...register(`accesoriosDetalle.${item}.original` as any)} className="w-3 h-3 accent-slate-800 cursor-pointer" />
                      </td>
                      <td className="p-0 border-r border-slate-200">
                        <input {...register(`accesoriosDetalle.${item}.marca` as any)} className="w-full py-1 px-1 text-[9px] font-bold outline-none bg-transparent uppercase" />
                      </td>
                      <td className="p-0 border-r border-slate-200">
                        <input {...register(`accesoriosDetalle.${item}.modelo` as any)} className="w-full py-1 px-1 text-[9px] font-bold outline-none bg-transparent uppercase" />
                      </td>
                      <td className="p-0 border-r border-slate-200">
                        <input {...register(`accesoriosDetalle.${item}.valor` as any)} className="w-full py-1 text-center text-[9px] font-bold outline-none bg-transparent" />
                      </td>
                      <td className="p-1 border-r border-slate-200 text-center bg-green-50/50 align-middle">
                        <input type="radio" value="B" {...register(`accesoriosDetalle.${item}.estado` as any)} className="w-3 h-3 accent-green-600 cursor-pointer" />
                      </td>
                      <td className="p-1 border-r border-slate-200 text-center bg-red-50/50 align-middle">
                        <input type="radio" value="M" {...register(`accesoriosDetalle.${item}.estado` as any)} className="w-3 h-3 accent-red-600 cursor-pointer" />
                      </td>
                      <td className="p-1 text-center bg-yellow-50/50 align-middle">
                        <input type="radio" value="R" {...register(`accesoriosDetalle.${item}.estado` as any)} className="w-3 h-3 accent-yellow-500 cursor-pointer" />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* SECCIÓN 4: ESTADO ESTÉTICO Y RESULTADO */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
            <section className="p-4 bg-slate-50 border border-slate-200">
              <h4 className="text-[10px] font-black text-slate-500 uppercase mb-3">Estado de Conservación General</h4>
              <div className="space-y-4">
                <div className="flex justify-between items-center border-b border-slate-200 pb-2">
                  <span className="text-xs font-bold uppercase">Pintura Exterior</span>
                  <div className="flex gap-3">
                    {["bueno", "regular", "malo"].map(v => (
                      <label key={v} className="text-[9px] font-bold flex items-center gap-1 uppercase cursor-pointer">
                        <input type="radio" value={v} {...register("estadoPintura")} className="accent-slate-800" /> {v}
                      </label>
                    ))}
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold uppercase">Tapicería Interior</span>
                  <div className="flex gap-3">
                    {["bueno", "regular", "malo"].map(v => (
                      <label key={v} className="text-[9px] font-bold flex items-center gap-1 uppercase cursor-pointer">
                        <input type="radio" value={v} {...register("estadoTapiceria")} className="accent-slate-800" /> {v}
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            <section className="p-4 bg-slate-900 text-white rounded-sm">
              <h4 className="text-[10px] font-black text-slate-400 uppercase mb-3 flex items-center gap-2">
                <Search size={14} /> Dictamen Final
              </h4>
              <div className="space-y-3">
                <label className="flex items-center gap-3 text-xs font-black cursor-pointer hover:text-green-400 transition-colors">
                  <input type="radio" value="aprobado" {...register("resultado")} className="w-4 h-4" /> APROBADO (SIN NOVEDAD)
                </label>
                <label className="flex items-center gap-3 text-xs font-black cursor-pointer hover:text-yellow-400 transition-colors">
                  <input type="radio" value="aprobado_condiciones" {...register("resultado")} className="w-4 h-4" /> APROBADO CON CONDICIONES
                </label>
                <label className="flex items-center gap-3 text-xs font-black cursor-pointer hover:text-red-400 transition-colors">
                  <input type="radio" value="rechazado" {...register("resultado")} className="w-4 h-4" /> RECHAZADO / RIESGO NO SUJETO
                </label>
              </div>
            </section>
          </div>

          {/* OBSERVACIONES */}
          <section>
            <label className="text-[10px] font-black text-slate-500 uppercase">Observaciones Técnicas del Inspector</label>
            <textarea {...register("observaciones")} rows={2} className="w-full border border-slate-200 mt-1 p-2 text-xs font-medium outline-none focus:border-slate-800" placeholder="Detallar condiciones encontradas..." />
          </section>

          {/* CERTIFICACIÓN LEGAL */}
          <section className="bg-slate-50 p-4 border-l-4 border-slate-800">
            <p className="text-[10px] leading-relaxed text-slate-600 text-justify uppercase font-bold italic">
              Certificamos que la información consignada en este formulario es veraz y corresponde fielmente al estado físico y mecánico del vehículo al momento de la inspección. 
              El asegurado declara conocer que cualquier omisión o falsa declaración invalidará la cobertura de la póliza. 
              Esta inspección tiene una validez técnica de 72 horas calendario.
            </p>
          </section>

          {/* FIRMAS */}
          <div className="hidden print:grid grid-cols-2 gap-24 mt-24 text-center">
            <div className="border-t-2 border-slate-800 pt-3">
              <p className="font-black text-[11px] uppercase">Firma de Aceptación del Cliente</p>
              <p className="text-[10px] text-slate-500 mt-1">C.C. / RUC:</p>
            </div>
            <div className="border-t-2 border-slate-800 pt-3">
              <p className="font-black text-[11px] uppercase underline decoration-indigo-500 decoration-2">Micaela Fiallos</p>
              <p className="text-[10px] text-slate-500 mt-1 uppercase font-bold tracking-widest text-indigo-600">Firma del Inspector - SW ACADEMY</p>
            </div>
          </div>

          {/* BOTONES DE ACCIÓN */}
          <div className="flex justify-end items-center gap-4 pt-6 border-t border-slate-100 print:hidden">
            <button 
              type="button" 
              onClick={handlePrint}
              className="flex items-center gap-2 bg-slate-800 text-white px-8 py-3 rounded-sm text-xs font-black hover:bg-slate-900 transition-all shadow-lg active:scale-95"
            >
              <Printer size={16} /> GENERAR PDF OFICIAL
            </button>
            <button 
              type="submit" 
              className="flex items-center gap-2 bg-indigo-600 text-white px-8 py-3 rounded-sm text-xs font-black hover:bg-indigo-700 transition-all shadow-lg active:scale-95"
            >
              <CheckCircle size={16} /> REGISTRAR INSPECCIÓN
            </button>
          </div>

        </form>
      </div>

      <style jsx global>{`
        @media print {
          body { background: white !important; padding: 0 !important; }
          .print\:hidden { display: none !important; }
          .print\:block { display: block !important; }
          * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
          input[type="checkbox"], input[type="radio"] { accent-color: black !important; border: 1px solid black !important; }
          input { border: none !important; background: transparent !important; }
          @page { size: A4; margin: 0.8cm; }
        }
      `}</style>
    </div>
  );
}