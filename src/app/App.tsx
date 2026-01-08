import { useState } from 'react';
import { Beaker } from 'lucide-react';
import { InputForm } from './components/InputForm';
import { ResultsPanel, type AnalysisResult } from './components/ResultsPanel';

interface FormData {
  initialApi: string;
  stressedApi: string;
  totalDegradants: string;
  stressCondition: string;
  analyticalMethod: string;
  lod: string;
  loq: string;
  timeUnderStress: string;
}

export default function App() {
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const calculateAnalysis = (data: FormData): AnalysisResult => {
    // Parse inputs
    const initialApi = parseFloat(data.initialApi);
    const stressedApi = parseFloat(data.stressedApi);
    const totalDegradants = parseFloat(data.totalDegradants);
    const lod = parseFloat(data.lod);
    const loq = parseFloat(data.loq);

    // Calculate API Loss
    const apiLoss = initialApi - stressedApi;

    // Calculate Absolute Mass Balance (AMB)
    // AMB = (Stressed API + Total Degradants) / Initial API × 100
    const amb = ((stressedApi + totalDegradants) / initialApi) * 100;

    // Calculate Severity Adjustment Factor (SAF)
    // Higher API loss = higher severity
    const saf = (apiLoss / initialApi) * 100;

    // Calculate Detection Score (DS)
    // DS considers: method sensitivity, mass balance closure, LOQ
    let methodSensitivity = 0.7; // Base for HPLC-UV
    switch (data.analyticalMethod) {
      case 'UPLC-UV':
        methodSensitivity = 0.8;
        break;
      case 'LC-MS':
        methodSensitivity = 0.9;
        break;
      case 'LC-MS/MS':
        methodSensitivity = 0.95;
        break;
    }

    // Mass balance closure factor (how well degradants account for API loss)
    const massBalanceClosure = Math.max(0, 1 - Math.abs(apiLoss - totalDegradants) / apiLoss);

    // LOQ factor (lower LOQ = better detection)
    const loqFactor = Math.max(0, 1 - (loq / 0.5)); // Normalize assuming 0.5% as reference

    // Combined Detection Score
    const detectionScore = (methodSensitivity * 0.4 + massBalanceClosure * 0.4 + loqFactor * 0.2);

    // Calculate SmartMB Score
    // SmartMB = AMB × DS (bounded 0-100)
    const smartMbScore = Math.min(100, Math.max(0, amb * detectionScore));

    // Determine decision
    let decision: 'reliable' | 'borderline' | 'poor';
    if (smartMbScore >= 90 && detectionScore >= 0.75) {
      decision = 'reliable';
    } else if (smartMbScore >= 80 && detectionScore >= 0.6) {
      decision = 'borderline';
    } else {
      decision = 'poor';
    }

    return {
      amb,
      detectionScore,
      saf,
      smartMbScore,
      apiLoss,
      degradantGain: totalDegradants,
      decision,
      analyticalMethod: data.analyticalMethod,
      stressCondition: data.stressCondition,
      loq,
    };
  };

  const handleSubmit = (formData: FormData) => {
    const analysisResult = calculateAnalysis(formData);
    setResult(analysisResult);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-white">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-8 py-4 flex items-center gap-3">
          <div className="bg-emerald-100 p-2 rounded-lg">
            <Beaker className="w-6 h-6 text-emerald-700" />
          </div>
          <div>
            <h1 className="text-emerald-900">SmartMB</h1>
            <p className="text-sm text-gray-600">Detection-Aware Mass Balance Analyzer</p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Panel - Inputs */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
            <InputForm onSubmit={handleSubmit} />
          </div>

          {/* Right Panel - Results */}
          <div className="bg-gray-50 rounded-xl shadow-sm border border-gray-200 p-8">
            <ResultsPanel result={result} />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto px-8 py-6">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-sm text-blue-800">
            <strong>Disclaimer:</strong> SmartMB is a decision-support tool and does not replace experimental validation. 
            This prototype is for demonstration purposes and should not be used for regulatory submissions without proper validation.
          </p>
        </div>
      </footer>
    </div>
  );
}
