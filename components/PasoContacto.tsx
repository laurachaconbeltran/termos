"use client";

import { useState } from "react";
import { DatosCliente } from "@/types";

interface Props {
  onGuardar: (datos: DatosCliente) => void;
}

export default function PasoContacto({ onGuardar }: Props) {
  const [form, setForm] = useState<DatosCliente>({
    nombre: "",
    telefono: "",
    email: "",
    fechaEntrega: "",
    notas: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!form.nombre.trim()) newErrors.nombre = "El nombre es obligatorio";
    if (!form.telefono.trim()) newErrors.telefono = "El telefono es obligatorio";
    if (!form.email.trim()) newErrors.email = "El email es obligatorio";
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Email no valido";
    }
    if (!form.fechaEntrega) newErrors.fechaEntrega = "La fecha de entrega es obligatoria";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onGuardar(form);
    }
  };

  const inputClass = (field: string) =>
    `w-full px-4 py-3 rounded-xl border-2 bg-white text-gray-900 transition-all outline-none ${
      errors[field]
        ? "border-red-400 focus:border-red-500"
        : "border-gray-200 focus:border-purple-500"
    }`;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">
          Datos de contacto
        </h2>
        <p className="text-gray-500 mt-1">
          Para poder contactarte y dar seguimiento a tu pedido
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Nombre completo *
          </label>
          <input
            type="text"
            value={form.nombre}
            onChange={(e) => setForm({ ...form, nombre: e.target.value })}
            className={inputClass("nombre")}
            placeholder="Tu nombre"
          />
          {errors.nombre && (
            <p className="text-red-500 text-xs mt-1">{errors.nombre}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Telefono *
          </label>
          <input
            type="tel"
            value={form.telefono}
            onChange={(e) => setForm({ ...form, telefono: e.target.value })}
            className={inputClass("telefono")}
            placeholder="Tu numero de telefono"
          />
          {errors.telefono && (
            <p className="text-red-500 text-xs mt-1">{errors.telefono}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Email *
          </label>
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className={inputClass("email")}
            placeholder="tu@email.com"
          />
          {errors.email && (
            <p className="text-red-500 text-xs mt-1">{errors.email}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Fecha de entrega deseada *
          </label>
          <input
            type="date"
            value={form.fechaEntrega}
            onChange={(e) => setForm({ ...form, fechaEntrega: e.target.value })}
            className={inputClass("fechaEntrega")}
          />
          {errors.fechaEntrega && (
            <p className="text-red-500 text-xs mt-1">{errors.fechaEntrega}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Notas adicionales
          </label>
          <textarea
            value={form.notas}
            onChange={(e) => setForm({ ...form, notas: e.target.value })}
            className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 bg-white text-gray-900 focus:border-purple-500 outline-none transition-all resize-none"
            rows={3}
            placeholder="Algún detalle adicional..."
          />
        </div>

        <button
          type="submit"
          className="w-full px-6 py-3 rounded-xl bg-purple-700 text-white font-semibold hover:bg-purple-800 transition-all"
        >
          Enviar Pedido
        </button>
      </form>
    </div>
  );
}
