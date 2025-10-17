import React from 'react';
import { GradeRecord } from '../types';

interface PdfDocumentProps {
  record: GradeRecord;
  signatureDataUrl: string | null;
}

export const PdfDocument: React.FC<PdfDocumentProps> = ({ record, signatureDataUrl }) => {
  return (
    <div id="pdf-content" className="p-8 bg-white font-sans text-xs text-gray-800" style={{ width: '8.5in', minHeight: '11in' }}>
        <div className="flex justify-between items-start border-b-2 border-gray-300 pb-4">
            <div className="w-1/3 flex items-center space-x-4">
                <img src="https://appdesignmex.com/tecintercontinental/wp-content/uploads/2025/10/Tecnologico-Universitaerio-Intercontinental-logo.png" alt="Logo" className="h-16" />
                <img src="https://appdesignmex.com/tecintercontinental/wp-content/uploads/2025/10/cropped-Tecnologico-Universitaerio-Intercontinental-logo.png" alt="Logo Cropped" className="h-16" />
            </div>
            <div className="w-2/3 text-right">
                <h1 className="text-2xl font-bold text-gray-700">Acta de Calificaciones</h1>
                <p className="mt-2">Fecha de elaboración: {new Date(record.creationDate).toLocaleString('es-MX')}</p>
            </div>
        </div>

        <div className="grid grid-cols-2 gap-x-8 gap-y-2 mt-6 text-sm">
            <div className="flex"><strong className="w-32">Materia:</strong><span>{record.subject}</span></div>
            <div className="flex"><strong className="w-32">Fecha de inicio:</strong><span>{record.startDate}</span></div>
            <div className="flex"><strong className="w-32">Clave del grupo:</strong><span>{record.groupKey}</span></div>
            <div className="flex"><strong className="w-32">Fecha de término:</strong><span>{record.endDate}</span></div>
            <div className="flex col-span-2"><strong className="w-32">Nombre del docente:</strong><span>{record.teacherName}</span></div>
        </div>

        <div className="mt-8">
            <table className="w-full border-collapse">
                <thead>
                    <tr className="bg-[#022D64] text-white text-left">
                        <th className="px-2 py-1 border border-gray-300 w-12">No.</th>
                        <th className="px-2 py-1 border border-gray-300">Apellidos</th>
                        <th className="px-2 py-1 border border-gray-300">Nombre</th>
                        <th className="px-2 py-1 border border-gray-300">Nombre de usuario</th>
                        <th className="px-2 py-1 border border-gray-300">Campus</th>
                        <th className="px-2 py-1 border border-gray-300 w-32 text-right">Calificación Final</th>
                    </tr>
                </thead>
                <tbody>
                    {record.students.map((student, index) => (
                        <tr key={student.id} className="hover:bg-gray-50">
                            <td className="px-2 py-1 border border-gray-300 text-center text-gray-800">{String(index + 1).padStart(2, '0')}</td>
                            <td className="px-2 py-1 border border-gray-300 text-gray-800">{student.lastName}</td>
                            <td className="px-2 py-1 border border-gray-300 text-gray-800">{student.firstName}</td>
                            <td className="px-2 py-1 border border-gray-300 text-gray-800">{student.username}</td>
                            <td className="px-2 py-1 border border-gray-300 text-gray-800">{student.campus}</td>
                            <td className="px-2 py-1 border border-gray-300 text-right font-semibold text-gray-800">{Number(student.grade).toFixed(2)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>

        <div className="mt-12 flex justify-end">
             <div className="w-1/3 text-center">
                {signatureDataUrl ? (
                    <img src={signatureDataUrl} alt="Firma" className="h-20 mx-auto" />
                ) : (
                    <div className="h-20 w-full border-b border-gray-400"></div>
                )}
                <p className="border-t border-gray-500 pt-2 mt-2">Firma del docente</p>
            </div>
        </div>
        
        <div className="absolute bottom-8 right-8 text-sm text-gray-500">
           Página 1 de 1
        </div>
    </div>
  );
};