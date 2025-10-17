import React, { useState, useEffect } from 'react';
import { GradeRecord, Student } from '../types';
import { PlusIcon, TrashIcon } from './icons';

interface GradeFormProps {
  onSave: (record: GradeRecord) => void;
  onCancel: () => void;
  recordToEdit?: GradeRecord | null;
}

type FormData = Omit<GradeRecord, 'id' | 'creationDate'>;

const initialStudent: Omit<Student, 'id'> = {
  lastName: '',
  firstName: '',
  username: '',
  campus: '',
  grade: 10
};

const getInitialFormData = (record?: GradeRecord | null): FormData => ({
  subject: record?.subject || '',
  startDate: record?.startDate || new Date().toISOString().split('T')[0],
  endDate: record?.endDate || '',
  groupKey: record?.groupKey || '',
  teacherName: record?.teacherName || '',
  students: record?.students?.length ? record.students : Array.from({ length: 10 }, () => ({ ...initialStudent, id: crypto.randomUUID() }))
});

export const GradeForm: React.FC<GradeFormProps> = ({ onSave, onCancel, recordToEdit }) => {
  const [formData, setFormData] = useState<FormData>(() => getInitialFormData(recordToEdit));

  useEffect(() => {
    setFormData(getInitialFormData(recordToEdit));
  }, [recordToEdit]);
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleStudentChange = (index: number, field: keyof Omit<Student, 'id'>, value: string | number) => {
    const newStudents = [...formData.students];
    const studentToUpdate = { ...newStudents[index] };
    if (field === 'grade') {
        studentToUpdate[field] = Number(value);
    } else {
        studentToUpdate[field] = value as string;
    }
    newStudents[index] = studentToUpdate;
    setFormData(prev => ({ ...prev, students: newStudents }));
  };

  const addStudent = () => {
     setFormData(prev => ({
        ...prev,
        students: [...prev.students, { ...initialStudent, id: crypto.randomUUID() }]
    }));
  };

  const removeStudent = (id: string) => {
    setFormData(prev => ({
        ...prev,
        students: prev.students.filter(s => s.id !== id)
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newRecord: GradeRecord = {
      id: recordToEdit?.id || crypto.randomUUID(),
      ...formData,
      creationDate: recordToEdit?.creationDate || new Date().toISOString(),
    };
    onSave(newRecord);
  };
  
  return (
    <div className="container mx-auto p-4 md:p-8">
      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-center">
                <h2 className="text-2xl font-bold text-gray-800 whitespace-nowrap">{recordToEdit ? 'Editar Acta' : 'Crear Nueva Acta'}</h2>
                <p className="text-sm text-gray-500 mt-1">
                    {recordToEdit 
                      ? `Creado: ${new Date(recordToEdit.creationDate).toLocaleDateString('es-MX')}`
                      : 'La fecha se asignará al guardar.'
                    }
                </p>
                <p className="text-gray-500 mt-2">Complete la información del curso.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Materia</label>
                    <input type="text" name="subject" value={formData.subject} onChange={handleInputChange} required className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-[#022D64] focus:border-[#022D64] sm:text-sm text-black" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Clave del grupo</label>
                    <input type="text" name="groupKey" value={formData.groupKey} onChange={handleInputChange} required className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-[#022D64] focus:border-[#022D64] sm:text-sm text-black" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Nombre del docente</label>
                    <input type="text" name="teacherName" value={formData.teacherName} onChange={handleInputChange} required className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-[#022D64] focus:border-[#022D64] sm:text-sm text-black" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Fecha de inicio</label>
                    <input type="date" name="startDate" value={formData.startDate} onChange={handleInputChange} required className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-[#022D64] focus:border-[#022D64] sm:text-sm text-black" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Fecha de término</label>
                    <input type="date" name="endDate" value={formData.endDate} onChange={handleInputChange} required className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-[#022D64] focus:border-[#022D64] sm:text-sm text-black" />
                </div>
            </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-bold text-gray-800">Registros de Alumnos</h3>
          <div className="mt-4 space-y-4">
            {formData.students.map((student, index) => (
              <div key={student.id} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                <div className="flex justify-between items-start mb-3">
                  <span className="font-bold text-gray-600 text-lg">
                    Alumno {String(index + 1).padStart(2, '0')}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeStudent(student.id)}
                    className="text-red-500 hover:text-red-700 p-1 rounded-full hover:bg-red-100 transition-colors"
                    aria-label={`Eliminar alumno ${index + 1}`}
                  >
                    <TrashIcon />
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1">Apellidos</label>
                      <input value={student.lastName} onChange={(e) => handleStudentChange(index, 'lastName', e.target.value)} placeholder="Apellidos del alumno" className="w-full text-sm p-2 border border-gray-300 rounded-md bg-white text-black focus:ring-1 focus:ring-[#022D64] focus:border-[#022D64]"/>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1">Nombre</label>
                      <input value={student.firstName} onChange={(e) => handleStudentChange(index, 'firstName', e.target.value)} placeholder="Nombre(s)" className="w-full text-sm p-2 border border-gray-300 rounded-md bg-white text-black focus:ring-1 focus:ring-[#022D64] focus:border-[#022D64]"/>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">Nombre de usuario</label>
                    <input value={student.username} onChange={(e) => handleStudentChange(index, 'username', e.target.value)} placeholder="ID de usuario" className="w-full text-sm p-2 border border-gray-300 rounded-md bg-white text-black focus:ring-1 focus:ring-[#022D64] focus:border-[#022D64]"/>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">Campus</label>
                    <input value={student.campus} onChange={(e) => handleStudentChange(index, 'campus', e.target.value)} placeholder="Campus" className="w-full text-sm p-2 border border-gray-300 rounded-md bg-white text-black focus:ring-1 focus:ring-[#022D64] focus:border-[#022D64]"/>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-medium text-gray-600 mb-1">Calificación</label>
                    <select value={student.grade} onChange={(e) => handleStudentChange(index, 'grade', e.target.value)} className="w-full max-w-xs text-sm p-2 border border-gray-300 rounded-md bg-white text-black focus:ring-1 focus:ring-[#022D64] focus:border-[#022D64]">
                        {Array.from({ length: 11 }, (_, i) => 10 - i).map(g => (
                            <option key={g} value={g}>{g}</option>
                        ))}
                    </select>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={addStudent}
            className="mt-6 flex items-center space-x-2 px-4 py-2 text-sm font-medium text-white bg-[#022D64] rounded-lg hover:bg-[#012453]"
          >
            <PlusIcon />
            <span>Agregar Alumno</span>
          </button>
        </div>
        
        <div className="flex justify-end space-x-4">
            <button type="button" onClick={onCancel} className="px-6 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300">Cancelar</button>
            <button type="submit" className="px-6 py-2 bg-[#022D64] text-white font-semibold rounded-lg shadow-md hover:bg-[#012453]">Guardar Acta</button>
        </div>
      </form>
    </div>
  );
};