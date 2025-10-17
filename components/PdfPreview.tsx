import React, { useState } from 'react';
import { GradeRecord } from '../types';
import { PdfDocument } from './PdfDocument';
import { SignaturePad } from './SignaturePad';
import { generatePdf } from '../services/pdfService';
import { getFolio, incrementFolio } from '../services/storageService';
import { BackIcon, DownloadIcon } from './icons';

interface PdfPreviewProps {
  record: GradeRecord;
  onBack: () => void;
}

export const PdfPreview: React.FC<PdfPreviewProps> = ({ record, onBack }) => {
  const [signatureDataUrl, setSignatureDataUrl] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleDownload = async () => {
    setIsGenerating(true);
    const folio = getFolio();
    const folioString = String(folio).padStart(5, '0');
    const fileName = `Acta de calificaciones ${folioString}`;
    await generatePdf('pdf-content', fileName);
    incrementFolio();
    setIsGenerating(false);
  };

  return (
    <div className="container mx-auto p-4 md:p-8">
      <div className="flex justify-between items-center mb-6">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition"
        >
          <BackIcon />
          <span>Volver</span>
        </button>
        <h2 className="text-xl md:text-2xl font-bold text-gray-800 text-center">Vista Previa y Firma</h2>
        <button
          onClick={handleDownload}
          disabled={!signatureDataUrl || isGenerating}
          className="flex items-center space-x-2 px-4 py-2 bg-[#022D64] text-white rounded-lg hover:bg-[#012453] transition disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          <DownloadIcon />
          <span className="hidden sm:inline">{isGenerating ? 'Generando...' : 'Descargar PDF'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 bg-white p-6 rounded-lg shadow-lg">
          <h3 className="text-xl font-bold mb-4 text-gray-700">Paso 1: Firmar</h3>
          <p className="text-gray-600 mb-4 text-sm">
            Dibuje su firma o suba una imagen PNG. La firma es necesaria para descargar el documento.
          </p>
          <SignaturePad onSignatureChange={setSignatureDataUrl} />
          {!signatureDataUrl && (
             <p className="text-red-500 mt-4 text-sm font-semibold">Se requiere una firma para poder descargar el PDF.</p>
          )}
        </div>

        <div className="lg:col-span-2">
            <h3 className="text-xl font-bold mb-4 text-gray-700">Paso 2: Previsualizar</h3>
            <div className="shadow-2xl rounded-lg bg-white overflow-x-auto">
                <div className="w-full" style={{minWidth: '8.5in'}}>
                    <PdfDocument record={record} signatureDataUrl={signatureDataUrl} />
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};