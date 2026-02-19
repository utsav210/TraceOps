import { useTranslation } from 'react-i18next';
import { useState } from 'react';

const AnalysisOptions = ({ onOptionsChange }) => {
  const { t, i18n } = useTranslation();
  const [options, setOptions] = useState({
    detectImpersonation: true,
    extractEntities: true,
    identifyCoercion: true,
    checkDeepfake: false,
    crossReference: false,
    reportLanguage: i18n.language,
  });

  const handleToggle = (key) => {
    const newOptions = { ...options, [key]: !options[key] };
    setOptions(newOptions);
    if (onOptionsChange) {
      onOptionsChange(newOptions);
    }
  };

  const handleLanguageChange = (lang) => {
    const newOptions = { ...options, reportLanguage: lang };
    setOptions(newOptions);
    if (onOptionsChange) {
      onOptionsChange(newOptions);
    }
  };

  return (
    <div className="glass-panel p-6 space-y-4">
      <h3 className="font-heading text-xl mb-4 text-primary">Analysis Options</h3>
      
      <div className="space-y-3">
        {[
          { key: 'detectImpersonation', label: t('dashboard.analysis.options.detectImpersonation') },
          { key: 'extractEntities', label: t('dashboard.analysis.options.extractEntities') },
          { key: 'identifyCoercion', label: t('dashboard.analysis.options.identifyCoercion') },
          { key: 'checkDeepfake', label: t('dashboard.analysis.options.checkDeepfake') },
          { key: 'crossReference', label: t('dashboard.analysis.options.crossReference') },
        ].map((option) => (
          <label key={option.key} className="flex items-center space-x-3 cursor-pointer">
            <input
              type="checkbox"
              checked={options[option.key]}
              onChange={() => handleToggle(option.key)}
              className="w-5 h-5 text-primary bg-transparent border-primary rounded focus:ring-primary"
            />
            <span className="text-gray-700">{option.label}</span>
          </label>
        ))}
      </div>

      <div className="pt-4 border-t border-primary/20">
        <label className="block mb-2 text-gray-700">
          {t('dashboard.analysis.language')}
        </label>
        <select
          value={options.reportLanguage}
          onChange={(e) => handleLanguageChange(e.target.value)}
          className="w-full bg-white border border-primary/30 rounded-lg px-4 py-2 text-gray-800 focus:outline-none focus:border-primary"
        >
          <option value="en">English</option>
          <option value="hi">हिंदी (Hindi)</option>
          <option value="gu">ગુજરાતી (Gujarati)</option>
        </select>
      </div>
    </div>
  );
};

export default AnalysisOptions;
