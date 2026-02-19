import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import TraceOpsLogo from './TraceOpsLogo';

const Navbar = () => {
  const { t, i18n } = useTranslation();

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-panel border-b border-primary/30">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <TraceOpsLogo size={40} />
              <div>
                <h1 className="font-heading text-2xl text-primary">TRACEOPS</h1>
                <p className="text-xs text-gray-600 font-mono">{t('landing.tagline')}</p>
              </div>
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-6">
            <Link to="/" className="text-gray-700 hover:text-primary transition-colors">
              {t('nav.home')}
            </Link>
            <Link to="/dashboard" className="text-gray-700 hover:text-primary transition-colors">
              {t('nav.dashboard')}
            </Link>
            <Link to="/#how-it-works" className="text-gray-700 hover:text-primary transition-colors">
              {t('nav.howItWorks')}
            </Link>
            <Link to="/contact" className="text-gray-700 hover:text-primary transition-colors">
              {t('nav.contact')}
            </Link>
          </div>

          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 bg-green-100 px-3 py-1 rounded-lg">
              <span className="text-xs text-green-700">{t('common.systemOnline')}</span>
            </div>
            <div className="flex items-center space-x-1">
              <button
                onClick={() => changeLanguage('en')}
                className={`px-2 py-1 text-sm rounded ${
                  i18n.language === 'en' ? 'bg-primary text-white' : 'text-gray-600 hover:text-primary'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => changeLanguage('hi')}
                className={`px-2 py-1 text-sm rounded ${
                  i18n.language === 'hi' ? 'bg-primary text-white' : 'text-gray-600 hover:text-primary'
                }`}
              >
                हिं
              </button>
              <button
                onClick={() => changeLanguage('gu')}
                className={`px-2 py-1 text-sm rounded ${
                  i18n.language === 'gu' ? 'bg-primary text-white' : 'text-gray-600 hover:text-primary'
                }`}
              >
                ગુ
              </button>
            </div>
            <Link to="/dashboard">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary text-sm"
              >
                {t('nav.launchDashboard')}
              </motion.button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
