"use client";

import { useRef } from "react";

interface Props {
  imagenes: string[];
  onAdd: (imagenes: string[]) => void;
  onRemove: (index: number) => void;
}

export default function PasoImagen({ imagenes, onAdd, onRemove }: Props) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    const newImages: string[] = [];
    Array.from(files).forEach((file) => {
      const reader = new FileReader();
      reader.onload = (ev) => {
        if (ev.target?.result) {
          newImages.push(ev.target.result as string);
          if (newImages.length === files.length) {
            onAdd(newImages);
          }
        }
      };
      reader.readAsDataURL(file);
    });

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">
          Sube tu imagen o diseño
        </h2>
        <p className="text-gray-500 mt-1">
          Puedes subir múltiples imágenes o letras que quieres plasmar en el termo
        </p>
      </div>

      <div
        onClick={() => fileInputRef.current?.click()}
        className="border-2 border-dashed border-purple-300 rounded-xl p-12 text-center cursor-pointer hover:border-purple-500 hover:bg-purple-50 transition-all"
      >
        <div className="text-4xl mb-3">+</div>
        <p className="text-lg font-medium text-gray-700">
          Haz clic para subir imágenes
        </p>
        <p className="text-sm text-gray-400 mt-1">
          PNG, JPG, SVG - Puedes subir varias archivos
        </p>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />

      {imagenes.length > 0 && (
        <div>
          <p className="text-sm font-medium text-gray-700 mb-3">
            Imágenes subidas ({imagenes.length})
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {imagenes.map((img, index) => (
              <div key={index} className="relative group">
                <img
                  src={img}
                  alt={`Diseño ${index + 1}`}
                  className="w-full h-32 object-contain bg-gray-50 rounded-lg border border-gray-200"
                />
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onRemove(index);
                  }}
                  className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
                >
                  X
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {imagenes.length === 0 && (
        <p className="text-center text-sm text-gray-400">
          No has subido ninguna imagen todavia
        </p>
      )}
    </div>
  );
}
