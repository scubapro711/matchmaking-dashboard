import React, { useState } from 'react';
import './App.css';
import { 
  Users, 
  Search, 
  BarChart3, 
  Upload, 
  Settings, 
  Heart,
  UserPlus,
  Database,
  TrendingUp,
  Filter
} from 'lucide-react';

// Import components
import Dashboard from './components/Dashboard';
import CandidatesManager from './components/CandidatesManager';
import MatchFinder from './components/MatchFinder';
import Analytics from './components/Analytics';
import DataUpload from './components/DataUpload';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const menuItems = [
    { id: 'dashboard', label: 'דשבורד', icon: BarChart3 },
    { id: 'candidates', label: 'ניהול מועמדים', icon: Users },
    { id: 'matches', label: 'חיפוש התאמות', icon: Heart },
    { id: 'analytics', label: 'אנליטיקה', icon: TrendingUp },
    { id: 'upload', label: 'העלאת נתונים', icon: Upload },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'candidates':
        return <CandidatesManager />;
      case 'matches':
        return <MatchFinder />;
      case 'analytics':
        return <Analytics />;
      case 'upload':
        return <DataUpload />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 rtl" dir="rtl">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4 space-x-reverse">
              <div className="flex items-center space-x-2 space-x-reverse">
                <Heart className="h-8 w-8 text-purple-600" />
                <h1 className="text-xl font-bold text-gray-900">
                  מערכת השידוכים החכמה
                </h1>
              </div>
            </div>
            
            <div className="flex items-center space-x-4 space-x-reverse">
              <div className="flex items-center space-x-2 space-x-reverse text-sm text-gray-600">
                <Database className="h-4 w-4" />
                <span>1,125 מועמדים</span>
              </div>
              <div className="flex items-center space-x-2 space-x-reverse text-sm text-green-600">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>מערכת פעילה</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          {/* Sidebar Navigation */}
          <div className="w-64 flex-shrink-0">
            <nav className="bg-white rounded-lg shadow-sm p-4">
              <div className="space-y-2">
                {menuItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setActiveTab(item.id)}
                      className={`w-full flex items-center space-x-3 space-x-reverse px-4 py-3 rounded-lg text-right transition-colors ${
                        activeTab === item.id
                          ? 'bg-purple-100 text-purple-700 border border-purple-200'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                      <span className="font-medium">{item.label}</span>
                    </button>
                  );
                })}
              </div>
              
              {/* Quick Stats */}
              <div className="mt-8 p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg">
                <h3 className="text-sm font-semibold text-gray-700 mb-3">
                  סטטיסטיקות מהירות
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">גברים:</span>
                    <span className="font-medium">624</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">נשים:</span>
                    <span className="font-medium">500</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">התאמות השבוע:</span>
                    <span className="font-medium text-green-600">23</span>
                  </div>
                </div>
              </div>
            </nav>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            <div className="bg-white rounded-lg shadow-sm min-h-[600px]">
              {renderContent()}
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center text-sm text-gray-600">
            <div>
              © 2024 מערכת השידוכים החכמה - פותח עם ❤️ למגזר הדתי
            </div>
            <div className="flex items-center space-x-4 space-x-reverse">
              <span>גרסה 2.0</span>
              <span>•</span>
              <span>מופעל על ידי AI</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
