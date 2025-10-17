
import React, { useState, useEffect, useCallback } from 'react';
import { GradeRecord } from './types';
import { getRecords, saveRecords } from './services/storageService';
import { RecordList } from './components/RecordList';
import { GradeForm } from './components/GradeForm';
import { PdfPreview } from './components/PdfPreview';

type View = 'list' | 'form' | 'pdf';

const App: React.FC = () => {
  const [view, setView] = useState<View>('list');
  const [records, setRecords] = useState<GradeRecord[]>([]);
  const [selectedRecord, setSelectedRecord] = useState<GradeRecord | null>(null);

  useEffect(() => {
    setRecords(getRecords());
  }, []);

  useEffect(() => {
    saveRecords(records);
  }, [records]);

  const handleSaveRecord = useCallback((record: GradeRecord) => {
    setRecords(prevRecords => {
      const existingIndex = prevRecords.findIndex(r => r.id === record.id);
      if (existingIndex > -1) {
        const updatedRecords = [...prevRecords];
        updatedRecords[existingIndex] = record;
        return updatedRecords;
      }
      return [...prevRecords, record];
    });
    setView('list');
    setSelectedRecord(null);
  }, []);

  const handleDeleteRecord = useCallback((recordId: string) => {
    setRecords(prevRecords => prevRecords.filter(r => r.id !== recordId));
  }, []);
  
  const handleCreate = () => {
    setSelectedRecord(null);
    setView('form');
  };

  const handleSelectRecord = (record: GradeRecord) => {
    setSelectedRecord(record);
    setView('pdf');
  };
  
  const handleCancelForm = () => {
    setSelectedRecord(null);
    setView('list');
  }

  const renderContent = () => {
    switch (view) {
      case 'form':
        return <GradeForm onSave={handleSaveRecord} onCancel={handleCancelForm} recordToEdit={selectedRecord} />;
      case 'pdf':
        if (selectedRecord) {
          return <PdfPreview record={selectedRecord} onBack={() => setView('list')} />;
        }
        // Fallback if no record is selected
        setView('list'); 
        return null;
      case 'list':
      default:
        return <RecordList records={records} onSelect={handleSelectRecord} onDelete={handleDeleteRecord} onCreate={handleCreate} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 md:px-8 py-4 flex flex-col items-center space-y-2">
            <img src="https://appdesignmex.com/tecintercontinental/wp-content/uploads/2025/10/Tecnologico-Universitaerio-Intercontinental-logo.png" alt="Logo" className="h-14" />
            <h1 className="text-xl font-bold text-gray-700 text-center">Sistema de Actas de Calificaciones</h1>
        </div>
      </header>
      <main>
        {renderContent()}
      </main>
    </div>
  );
};

export default App;
