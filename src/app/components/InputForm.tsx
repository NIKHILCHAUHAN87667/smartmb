import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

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

interface InputFormProps {
  onSubmit: (data: FormData) => void;
}

export function InputForm({ onSubmit }: InputFormProps) {
  const [formData, setFormData] = useState<FormData>({
    initialApi: '100',
    stressedApi: '85',
    totalDegradants: '12',
    stressCondition: 'Acid',
    analyticalMethod: 'HPLC-UV',
    lod: '0.05',
    loq: '0.15',
    timeUnderStress: '24',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <h2 className="text-emerald-900 mb-1">Analysis Parameters</h2>
        <p className="text-sm text-gray-600">Enter forced degradation study data</p>
      </div>

      <div className="space-y-4">
        {/* Initial API */}
        <div>
          <label htmlFor="initialApi" className="block text-sm text-gray-700 mb-1.5">
            Initial API (%)
          </label>
          <input
            type="number"
            id="initialApi"
            name="initialApi"
            value={formData.initialApi}
            onChange={handleChange}
            step="0.01"
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
          />
        </div>

        {/* Stressed API */}
        <div>
          <label htmlFor="stressedApi" className="block text-sm text-gray-700 mb-1.5">
            Stressed API (%)
          </label>
          <input
            type="number"
            id="stressedApi"
            name="stressedApi"
            value={formData.stressedApi}
            onChange={handleChange}
            step="0.01"
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
          />
        </div>

        {/* Total Degradants */}
        <div>
          <label htmlFor="totalDegradants" className="block text-sm text-gray-700 mb-1.5">
            Total Detected Degradants (%)
          </label>
          <input
            type="number"
            id="totalDegradants"
            name="totalDegradants"
            value={formData.totalDegradants}
            onChange={handleChange}
            step="0.01"
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
          />
        </div>

        {/* Stress Condition */}
        <div>
          <label htmlFor="stressCondition" className="block text-sm text-gray-700 mb-1.5">
            Stress Condition
          </label>
          <div className="relative">
            <select
              id="stressCondition"
              name="stressCondition"
              value={formData.stressCondition}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg appearance-none focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            >
              <option value="Acid">Acid</option>
              <option value="Base">Base</option>
              <option value="Oxidative">Oxidative</option>
              <option value="Thermal">Thermal</option>
              <option value="Photolytic">Photolytic</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
          </div>
        </div>

        {/* Analytical Method */}
        <div>
          <label htmlFor="analyticalMethod" className="block text-sm text-gray-700 mb-1.5">
            Analytical Method
          </label>
          <div className="relative">
            <select
              id="analyticalMethod"
              name="analyticalMethod"
              value={formData.analyticalMethod}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg appearance-none focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            >
              <option value="HPLC-UV">HPLC-UV</option>
              <option value="UPLC-UV">UPLC-UV</option>
              <option value="LC-MS">LC-MS</option>
              <option value="LC-MS/MS">LC-MS/MS</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
          </div>
        </div>

        {/* LOD and LOQ */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="lod" className="block text-sm text-gray-700 mb-1.5">
              LOD (%)
            </label>
            <input
              type="number"
              id="lod"
              name="lod"
              value={formData.lod}
              onChange={handleChange}
              step="0.01"
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            />
          </div>
          <div>
            <label htmlFor="loq" className="block text-sm text-gray-700 mb-1.5">
              LOQ (%)
            </label>
            <input
              type="number"
              id="loq"
              name="loq"
              value={formData.loq}
              onChange={handleChange}
              step="0.01"
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Time Under Stress */}
        <div>
          <label htmlFor="timeUnderStress" className="block text-sm text-gray-700 mb-1.5">
            Time Under Stress (hours) <span className="text-gray-400 font-normal">(Optional)</span>
          </label>
          <input
            type="number"
            id="timeUnderStress"
            name="timeUnderStress"
            value={formData.timeUnderStress}
            onChange={handleChange}
            step="1"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
          />
        </div>
      </div>

      <button
        type="submit"
        className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-lg transition-colors"
      >
        Run SmartMB Analysis
      </button>
    </form>
  );
}
