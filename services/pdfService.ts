
// @ts-nocheck
// This file uses global variables from CDN scripts (jspdf, html2canvas)

export const generatePdf = async (elementId: string, fileName: string): Promise<void> => {
  const input = document.getElementById(elementId);
  if (!input) {
    console.error(`Element with id ${elementId} not found.`);
    return;
  }

  try {
    const canvas = await html2canvas(input, {
      scale: 2, // Higher scale for better quality
      useCORS: true, 
    });

    const imgData = canvas.toDataURL('image/png');
    
    // US Letter size in points (8.5 x 11 inches)
    const pdfWidth = 595.28; // pt
    const pdfHeight = 841.89; // pt

    const imgProps = {
        width: canvas.width,
        height: canvas.height
    }
    const ratio = imgProps.width / imgProps.height;
    
    let imgHeight = pdfWidth / ratio;
    let imgWidth = pdfWidth;

    if (imgHeight > pdfHeight) {
        imgHeight = pdfHeight;
        imgWidth = imgHeight * ratio;
    }

    const pdf = new jspdf.jsPDF({
      orientation: 'portrait',
      unit: 'pt',
      format: 'letter'
    });

    const xOffset = (pdf.internal.pageSize.getWidth() - imgWidth) / 2;
    const yOffset = (pdf.internal.pageSize.getHeight() - imgHeight) / 2;

    pdf.addImage(imgData, 'PNG', xOffset, yOffset, imgWidth, imgHeight);
    pdf.save(`${fileName}.pdf`);

  } catch (error) {
    console.error("Error generating PDF:", error);
  }
};
