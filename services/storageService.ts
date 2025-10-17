
import { GradeRecord } from '../types';

const STORAGE_KEY = 'gradeRecords';
const FOLIO_KEY = 'folioCounter';

export const getRecords = (): GradeRecord[] => {
  try {
    const recordsJson = localStorage.getItem(STORAGE_KEY);
    return recordsJson ? JSON.parse(recordsJson) : [];
  } catch (error) {
    console.error("Failed to retrieve records from localStorage", error);
    return [];
  }
};

export const saveRecords = (records: GradeRecord[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  } catch (error) {
    console.error("Failed to save records to localStorage", error);
  }
};

export const getFolio = (): number => {
  try {
    const folio = localStorage.getItem(FOLIO_KEY);
    return folio ? parseInt(folio, 10) : 1;
  } catch (error) {
    console.error("Failed to retrieve folio from localStorage", error);
    return 1;
  }
};

export const incrementFolio = (): void => {
  try {
    const currentFolio = getFolio();
    localStorage.setItem(FOLIO_KEY, String(currentFolio + 1));
  } catch (error) {
    console.error("Failed to save folio to localStorage", error);
  }
};
