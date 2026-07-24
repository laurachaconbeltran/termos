import Link from "next/link";

export default function Home() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16 text-center">
      <div className="mb-8">
        <h1 className="text-5xl font-bold text-purple-800 mb-4">
          Perro Morado
        </h1>
        <p className="text-xl text-gray-600">
          Termos personalizados con estilo
        </p>
      </div>

      <div className="bg-purple-50 rounded-2xl p-10 mb-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Cotiza tu termo personalizado
        </h2>
        <p className="text-gray-600 mb-8 max-w-lg mx-auto">
          Selecciona tu termo favorito, sube tu diseno y elige entre sticker o grabado laser.
          Recibe tu cotizacion al instante.
        </p>
        <Link
          href="/cotizar"
          className="inline-block px-10 py-4 bg-purple-700 text-white font-semibold rounded-xl hover:bg-purple-800 transition-all text-lg"
        >
          Cotizar Ahora
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
        <div className="p-6 border border-gray-200 rounded-xl">
          <div className="text-3xl mb-3">1</div>
          <h3 className="font-semibold text-gray-900 mb-1">Elige tu termo</h3>
          <p className="text-sm text-gray-500">
            Yeti 20oz o 30oz en diferentes colores
          </p>
        </div>
        <div className="p-6 border border-gray-200 rounded-xl">
          <div className="text-3xl mb-3">2</div>
          <h3 className="font-semibold text-gray-900 mb-1">Sube tu diseno</h3>
          <p className="text-sm text-gray-500">
            Imagenes, logos o letras que quieras plasmar
          </p>
        </div>
        <div className="p-6 border border-gray-200 rounded-xl">
          <div className="text-3xl mb-3">3</div>
          <h3 className="font-semibold text-gray-900 mb-1">Recibe tu cotizacion</h3>
          <p className="text-sm text-gray-500">
            Precio final con sticker o grabado laser
          </p>
        </div>
      </div>

      <div className="mt-12 pt-8 border-t border-gray-200">
        <Link
          href="/admin"
          className="text-sm text-purple-600 hover:text-purple-800 font-medium"
        >
          Ver pedidos (Admin)
        </Link>
      </div>
    </div>
  );
}
