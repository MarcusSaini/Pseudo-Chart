import { useState } from 'react';
import { PdfUpload } from './components/PdfUpload';
import { Biomarkers } from './components/Biomarkers';

function App() {
  const [biomarkerData, setBiomarkerData] = useState<Record<string, string>>({});

  return (
    <div className="max-w-6xl mx-auto py-8">
      <h1 className="text-3xl font-bold mb-6">🧪 Medli Health Dashboard</h1>
      <PdfUpload onData={setBiomarkerData} />
      <Biomarkers data={biomarkerData} />
    </div>
  );
}

export default App;