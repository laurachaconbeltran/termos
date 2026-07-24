"use client";

import { useState, useEffect } from "react";
import { Pedido } from "@/types";
import TablaPedidos from "@/components/TablaPedidos";

export default function AdminPage() {
  const [pedidos, setPedidos] = useState<Pedido[]>([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("pedidos") || "[]");
    setPedidos(data);
  }, []);

  const handleEliminar = (id: string) => {
    if (!confirm("Eliminar este pedido?")) return;
    const actualizados = pedidos.filter((p) => p.id !== id);
    localStorage.setItem("pedidos", JSON.stringify(actualizados));
    setPedidos(actualizados);
  };

  const totalIngresos = pedidos.reduce((acc, p) => acc + p.precioTotal, 0);

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Panel de Pedidos</h1>
        <p className="text-gray-500 mt-1">
          Administra los pedidos de tus clientes
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <p className="text-sm text-gray-500">Total Pedidos</p>
          <p className="text-3xl font-bold text-gray-900">{pedidos.length}</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <p className="text-sm text-gray-500">Ingresos Totales</p>
          <p className="text-3xl font-bold text-purple-700">${totalIngresos}</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <p className="text-sm text-gray-500">Pedidos Pendientes</p>
          <p className="text-3xl font-bold text-amber-600">{pedidos.length}</p>
        </div>
      </div>

      <TablaPedidos pedidos={pedidos} onEliminar={handleEliminar} />
    </div>
  );
}
