import { useState } from 'react';
import { ChevronDown, ChevronUp, Info } from 'lucide-react';
import { DetectionGauge } from './DetectionGauge';
import { BalanceChart } from './BalanceChart';

export interface AnalysisResult {
  amb: number;
  detectionScore: number;
  saf: number;
  smartMbScore: number;
  apiLoss: number;
  degradantGain: number;
  decision: 'reliable' | 'borderline' | 'poor';
  analyticalMethod: string;
  stressCondition: string;
  loq: number;
}

interface ResultsPanelProps {
  result: AnalysisResult | null;
}

export function ResultsPanel({ result }: ResultsPanelProps) {
  const [isExplainabilityOpen, setIsExplainabilityOpen] = useState(false);

  if (!result) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center text-gray-400">
          <Info className="w-16 h-16 mx-auto mb-4" />
          <p>Run analysis to view results</p>
        </div>
      </div>
    );
  }

  const getDecisionConfig = () => {
    switch (result.decision) {
      case 'reliable':
        return {
          color: 'bg-emerald-50 border-emerald-200',
          textColor: 'text-emerald-800',
          title: 'Reliable Mass Balance',
          message: 'Acceptable for regulatory submission. API loss is well-accounted for by detected degradants.',
          recommendation: 'ACCEPT',
        };
      case 'borderline':
        return {
          color: 'bg-yellow-50 border-yellow-200',
          textColor: 'text-yellow-800',
          title: 'Borderline Mass Balance',
          message: 'Consider optimizing analytical method sensitivity or exploring additional degradation pathways.',
          recommendation: 'OPTIMIZE METHOD',
        };
      default:
        return {
          color: 'bg-red-50 border-red-200',
          textColor: 'text-red-800',
          title: 'Poor Confidence',
          message: 'Investigate undetected degradation pathways. Method sensitivity may be insufficient.',
          recommendation: 'INVESTIGATE',
        };
    }
  };

  const decisionConfig = getDecisionConfig();

  return (
    <div className="space-y-6">
      {/* Decision Banner */}
      <div className={`${decisionConfig.color} border-2 rounded-lg p-4`}>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h3 className={`${decisionConfig.textColor} mb-1`}>
              {decisionConfig.title}
            </h3>
            <p className={`text-sm ${decisionConfig.textColor} opacity-90`}>
              {decisionConfig.message}
            </p>
          </div>
          <div className={`${decisionConfig.textColor} px-3 py-1 rounded-md bg-white/50 text-xs`}>
            {decisionConfig.recommendation}
          </div>
        </div>
      </div>

      {/* SmartMB Score - Highlighted */}
      <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-lg p-6 text-white">
        <p className="text-sm opacity-90 mb-1">SmartMB Final Score</p>
        <div className="text-5xl mb-2">{result.smartMbScore.toFixed(1)}</div>
        <p className="text-sm opacity-90">Detection-Aware Mass Balance</p>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <p className="text-xs text-gray-600 mb-1">AMB (%)</p>
          <div className="text-2xl text-gray-900">{result.amb.toFixed(1)}</div>
          <p className="text-xs text-gray-500 mt-1">Analytical Recovery</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <p className="text-xs text-gray-600 mb-1">Detection Score</p>
          <div className="text-2xl text-gray-900">{result.detectionScore.toFixed(2)}</div>
          <p className="text-xs text-gray-500 mt-1">Confidence Index</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <p className="text-xs text-gray-600 mb-1">SAF (%)</p>
          <div className="text-2xl text-gray-900">{result.saf.toFixed(1)}</div>
          <p className="text-xs text-gray-500 mt-1">Severity Factor</p>
        </div>
      </div>

      {/* Detection Gauge */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h3 className="text-gray-900 mb-4">Detection Confidence Meter</h3>
        <DetectionGauge score={result.detectionScore} />
        <p className="text-xs text-gray-500 mt-4 text-center">
          Based on method sensitivity, LOQ, and mass balance closure
        </p>
      </div>

      {/* Balance Chart */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h3 className="text-gray-900 mb-4">API Loss vs Degradant Gain</h3>
        <BalanceChart apiLoss={result.apiLoss} degradantGain={result.degradantGain} />
        <p className="text-xs text-gray-500 mt-4">
          Ideal mass balance: API loss ≈ Degradant gain
        </p>
      </div>

      {/* Explainability Panel */}
      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        <button
          onClick={() => setIsExplainabilityOpen(!isExplainabilityOpen)}
          className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
        >
          <h3 className="text-gray-900">Why this score?</h3>
          {isExplainabilityOpen ? (
            <ChevronUp className="w-5 h-5 text-gray-500" />
          ) : (
            <ChevronDown className="w-5 h-5 text-gray-500" />
          )}
        </button>
        {isExplainabilityOpen && (
          <div className="px-6 pb-6 pt-2 space-y-3 border-t border-gray-100">
            <div>
              <h4 className="text-sm text-gray-700 mb-1">Key Factors:</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 mr-2 flex-shrink-0"></span>
                  <span>
                    <strong>API Loss vs Degradant Mismatch:</strong> {Math.abs(result.apiLoss - result.degradantGain).toFixed(2)}% gap detected. 
                    {Math.abs(result.apiLoss - result.degradantGain) < 3 ? ' Excellent closure.' : Math.abs(result.apiLoss - result.degradantGain) < 8 ? ' Acceptable closure.' : ' Poor closure - investigate missing pathways.'}
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 mr-2 flex-shrink-0"></span>
                  <span>
                    <strong>Analytical Method Sensitivity:</strong> {result.analyticalMethod} provides 
                    {result.analyticalMethod.includes('MS/MS') ? ' excellent' : result.analyticalMethod.includes('MS') ? ' good' : ' standard'} detection capability.
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 mr-2 flex-shrink-0"></span>
                  <span>
                    <strong>LOQ Impact:</strong> LOQ at {result.loq}% 
                    {result.loq < 0.1 ? ' (very low - optimal for trace detection)' : result.loq < 0.2 ? ' (low - good sensitivity)' : ' (moderate - may miss minor degradants)'}.
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 mr-2 flex-shrink-0"></span>
                  <span>
                    <strong>Stress Condition:</strong> {result.stressCondition} degradation 
                    {['Oxidative', 'Photolytic'].includes(result.stressCondition) ? ' often produces complex pathways' : ' typically well-characterized'}.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
