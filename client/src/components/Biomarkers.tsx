import React from 'react';
import { BiomarkerChart } from './BiomarkerChart';

interface Props {
  data: Record<string, string>;
}

export function Biomarkers({ data }: Props) {
  return (
    <div className="mt-6">
      <h2 className="text-xl font-semibold mb-4">📊 Biomarkers Extracted</h2>

      {Object.entries(data).map(([key, value]) => (
        <BiomarkerChart key={key} name={key} value={value} />
      ))}
    </div>
  );
}
