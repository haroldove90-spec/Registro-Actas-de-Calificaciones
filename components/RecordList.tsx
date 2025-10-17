import React from 'react';
import { GradeRecord } from '../types';
import { EyeIcon, TrashIcon, PlusIcon } from './icons';

interface RecordListProps {
  records: GradeRecord[];
  onSelect: (record: GradeRecord) => void;
  onDelete: (recordId: string) => void;
  onCreate: () => void;
}

export const RecordList: React.FC<RecordListProps> = ({ records, onSelect, onDelete, onCreate }) => {
  return (
    <div className="container mx-auto p-4 md:p-8">
      <div className="flex justify-between items-center mb-6 pb-4 border-b border-gray-300">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Actas de Calificaciones</h1>
        <button
          onClick={onCreate}
          className="flex items-center space-x-2 px-4 py-2 bg-[#022D64] text-white font-semibold rounded-lg shadow-md hover:bg-[#012453] transition"
        >
          <PlusIcon />
          <span className="hidden sm:inline">Crear Nueva Acta</span>
          <span className="sm:hidden">Nueva</span>
        </button>
      </div>

      {records.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-lg shadow-md">
          <h2 className="text-2xl font-semibold text-gray-700">No hay actas guardadas</h2>
          <p className="text-gray-500 mt-2">Haz clic en "Crear Nueva Acta" para empezar.</p>
        </div>
      ) : (
        <div>
          {/* Mobile Card View */}
          <div className="md:hidden space-y-4">
            {records.map(record => (
              <div key={record.id} className="border rounded-lg p-4 shadow-sm bg-white">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-bold text-lg text-gray-800 break-words">{record.subject}</p>
                    <p className="text-sm text-gray-500">{record.groupKey}</p>
                  </div>
                  <div className="flex items-center space-x-1 flex-shrink-0 ml-2">
                    <button
                      onClick={() => onSelect(record)}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-full transition"
                      title="Ver y Firmar"
                    >
                      <EyeIcon />
                    </button>
                    <button
                      onClick={() => {
                        if (window.confirm('¿Estás seguro de que quieres eliminar esta acta?')) {
                            onDelete(record.id)
                        }
                      }}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-full transition"
                      title="Eliminar"
                    >
                      <TrashIcon />
                    </button>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-200 text-sm space-y-2">
                   <div className="flex justify-between"><span className="font-semibold text-gray-600">Docente:</span><span className="text-right truncate">{record.teacherName}</span></div>
                   <div className="flex justify-between"><span className="font-semibold text-gray-600">Alumnos:</span><span>{record.students.length}</span></div>
                   <div className="flex justify-between"><span className="font-semibold text-gray-600">Creación:</span><span>{new Date(record.creationDate).toLocaleDateString('es-MX')}</span></div>
                </div>
              </div>
            ))}
          </div>
          {/* Desktop Table View */}
          <div className="hidden md:block bg-white rounded-lg shadow-md overflow-x-auto">
            <table className="w-full text-sm text-left text-gray-600">
              <thead className="text-xs text-gray-700 uppercase bg-gray-100">
                <tr>
                  <th scope="col" className="px-6 py-3">Materia</th>
                  <th scope="col" className="px-6 py-3">Grupo</th>
                  <th scope="col" className="px-6 py-3">Docente</th>
                  <th scope="col" className="px-6 py-3">Fecha Creación</th>
                  <th scope="col" className="px-6 py-3 text-center">Alumnos</th>
                  <th scope="col" className="px-6 py-3 text-center">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {records.map(record => (
                  <tr key={record.id} className="bg-white border-b hover:bg-gray-50">
                    <td className="px-6 py-4 font-medium text-gray-900">{record.subject}</td>
                    <td className="px-6 py-4">{record.groupKey}</td>
                    <td className="px-6 py-4">{record.teacherName}</td>
                    <td className="px-6 py-4">{new Date(record.creationDate).toLocaleDateString('es-MX')}</td>
                    <td className="px-6 py-4 text-center">{record.students.length}</td>
                    <td className="px-6 py-4">
                      <div className="flex justify-center items-center space-x-2">
                        <button
                          onClick={() => onSelect(record)}
                          className="p-2 text-blue-600 hover:text-blue-800 transition"
                          title="Ver y Firmar"
                        >
                          <EyeIcon />
                        </button>
                        <button
                          onClick={() => {
                            if (window.confirm('¿Estás seguro de que quieres eliminar esta acta?')) {
                                onDelete(record.id)
                            }
                          }}
                          className="p-2 text-red-600 hover:text-red-800 transition"
                          title="Eliminar"
                        >
                          <TrashIcon />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};