'use client';

import { useState } from 'react';
import { Book, api, ApiError } from '@/lib/api';
import { EditIcon } from './icons';

interface BookModalProps {
  book: Book | null;
  isOpen: boolean;
  onClose: () => void;
  onEdit?: (book: Book) => void;
  mode: 'view' | 'edit';
  onUpdate?: () => void;
}

export function BookModal({
  book,
  isOpen,
  onClose,
  onEdit,
  mode,
  onUpdate,
}: BookModalProps) {
  if (!isOpen || !book) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
        <div
          className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity"
          onClick={onClose}
        ></div>

        <div className="relative transform overflow-hidden rounded-lg bg-white text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-lg">
          <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg leading-6 font-medium text-gray-900">
                {mode === 'view' ? 'Detalles del Libro' : 'Editar Libro'}
              </h3>
              {mode === 'view' && onEdit && (
                <button
                  onClick={() => {
                    onEdit(book);
                    onClose();
                  }}
                  className="text-indigo-600 hover:text-indigo-900"
                  title="Editar"
                >
                  <EditIcon />
                </button>
              )}
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-500"
              >
                <span className="sr-only">Cerrar</span>
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            {mode === 'view' ? (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Título
                  </label>
                  <p className="mt-1 text-sm text-gray-900">{book.title}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Autor
                  </label>
                  <p className="mt-1 text-sm text-gray-900">{book.author}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Año de publicación
                  </label>
                  <p className="mt-1 text-sm text-gray-900">
                    {book.publicationYear}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Estado
                  </label>
                  <span
                    className={`mt-1 inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      book.status === 'available'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}
                  >
                    {book.status === 'available' ? 'Disponible' : 'Reservado'}
                  </span>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Fecha de creación
                  </label>
                  <p className="mt-1 text-sm text-gray-900">
                    {new Date(book.createdAt).toLocaleDateString('es-ES', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Última actualización
                  </label>
                  <p className="mt-1 text-sm text-gray-900">
                    {new Date(book.updatedAt).toLocaleDateString('es-ES', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </p>
                </div>
              </div>
            ) : (
              <EditBookForm book={book} onClose={onClose} onUpdate={onUpdate} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function EditBookForm({
  book,
  onClose,
  onUpdate,
}: {
  book: Book;
  onClose: () => void;
  onUpdate?: () => void;
}) {
  const [formData, setFormData] = useState({
    title: book.title,
    author: book.author,
    publicationYear: book.publicationYear,
    status: book.status,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      await api.updateBook(book.id, formData);
      onUpdate?.();
      onClose();
    } catch (err) {
      const apiError = err as ApiError;
      setError(apiError.message || 'Error al actualizar el libro');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="rounded-md bg-red-50 p-3">
          <div className="text-sm text-red-800">{error}</div>
        </div>
      )}
      <div>
        <label className="block text-sm font-medium text-gray-700">
          Título *
        </label>
        <input
          type="text"
          required
          value={formData.title}
          onChange={(e) =>
            setFormData({ ...formData, title: e.target.value })
          }
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500 sm:text-sm"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">
          Autor *
        </label>
        <input
          type="text"
          required
          value={formData.author}
          onChange={(e) =>
            setFormData({ ...formData, author: e.target.value })
          }
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500 sm:text-sm"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">
          Año de publicación *
        </label>
        <input
          type="number"
          required
          min="1000"
          max={new Date().getFullYear() + 1}
          value={formData.publicationYear}
          onChange={(e) =>
            setFormData({
              ...formData,
              publicationYear: parseInt(e.target.value),
            })
          }
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500 sm:text-sm"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">
          Estado *
        </label>
        <select
          required
          value={formData.status}
          onChange={(e) =>
            setFormData({
              ...formData,
              status: e.target.value as 'available' | 'reserved',
            })
          }
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500 sm:text-sm"
        >
          <option value="available">Disponible</option>
          <option value="reserved">Reservado</option>
        </select>
      </div>
      <div className="flex justify-end gap-2 pt-4">
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
        >
          Cancelar
        </button>
        <button
          type="submit"
          disabled={loading}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'Guardando...' : 'Guardar'}
        </button>
      </div>
    </form>
  );
}

