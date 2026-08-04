import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

export interface Dataset {
  id: number;
  filename: string;
  upload_time: string;
  row_count: number;
  col_count: number;
  quality_score: number;
  profile_data: any;
  cleaning_summary?: any;
  ai_insights?: any;
}

interface DataContextType {
  activeDataset: Dataset | null;
  setActiveDataset: (dataset: Dataset | null) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export function DataProvider({ children }: { children: ReactNode }) {
  const [activeDataset, setActiveDataset] = useState<Dataset | null>(null);

  return (
    <DataContext.Provider value={{ activeDataset, setActiveDataset }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}
