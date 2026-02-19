import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import TraceOpsLogo from './TraceOpsLogo';

const Sidebar = ({ isCollapsed, setIsCollapsed }) => {
  const { t } = useTranslation();
  const location = useLocation();

  const menuItems = [
    { path: '/', icon: '🏠', key: 'home' },
    { path: '/dashboard', icon: '🔍', key: 'newAnalysis' },
    { path: '/dashboard/reports', icon: '📁', key: 'myReports' },
    { path: '/dashboard/settings', icon: '⚙️', key: 'settings' },
  ];

  return (
    <motion.aside
      initial={false}
      animate={{ width: isCollapsed ? '80px' : '280px' }}
      className="fixed left-0 top-0 bottom-0 glass-panel border-r border-primary/20 z-40 bg-white"
    >
      <div className="h-full flex flex-col p-4">
        <div className="flex items-center justify-between mb-8">
          {!isCollapsed && (
            <div className="flex items-center space-x-2">
              <TraceOpsLogo size={32} />
              <span className="font-heading text-xl text-primary">TRACEOPS</span>
            </div>
          )}
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="text-gray-600 hover:text-primary transition-colors"
          >
            {isCollapsed ? '→' : '←'}
          </button>
        </div>

        <nav className="flex-1 space-y-2">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
                  isActive
                    ? 'bg-primary/20 text-primary border border-primary/30'
                    : 'text-gray-700 hover:text-primary hover:bg-gray-100'
                }`}
              >
                <span className="text-xl">{item.icon}</span>
                {!isCollapsed && (
                  <span className="font-medium">{t(`dashboard.sidebar.${item.key}`)}</span>
                )}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto pt-4 border-t border-primary/20">
          <div className="flex items-center space-x-3 px-4 py-3 text-gray-700">
            <span className="text-xl">🌐</span>
            {!isCollapsed && <span className="font-medium">{t('dashboard.sidebar.language')}</span>}
          </div>
        </div>
      </div>
    </motion.aside>
  );
};

export default Sidebar;
