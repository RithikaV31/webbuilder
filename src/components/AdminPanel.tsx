import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useBuilder } from '../contexts/BuilderContext';
import AdminBuilder from './builder/AdminBuilder';
import PageManager from './builder/PageManager';
import StyleManager from './builder/StyleManager';
import AnalyticsPage from './Analytics';
import { 
  LogOut, 
  FileText, 
  User, 
  Monitor,
  Menu,
  X,
  Palette,
  BarChart3
} from 'lucide-react';

const AdminPanel: React.FC = () => {
  const { user, logout } = useAuth();
  const { saveToStorage } = useBuilder();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState<'pages' | 'builder' | 'styles' | 'analytics'>('pages');

  return (
    <div className="h-screen bg-gray-100 flex">
      <div className={`bg-gray-900 text-white transition-all duration-300 ${
        sidebarOpen ? 'w-80' : 'w-16'
      } flex flex-col`}>
        <div className="p-4 border-b border-gray-700">
          <div className="flex items-center justify-between">
            {sidebarOpen && (
              <div>
                <h1 className="text-xl font-bold">Website Builder</h1>
                <p className="text-sm text-gray-400">Admin Panel</p>
              </div>
            )}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 rounded-lg hover:bg-gray-700 transition-colors"
            >
              {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-hidden">
          {sidebarOpen ? (
            <div className="h-full flex flex-col">
              <div className="p-4 border-b border-gray-700">
                <div className="grid grid-cols-4 gap-1 bg-gray-800 rounded-lg p-1">
                  <button
                    onClick={() => setActiveTab('pages')}
                    className={`flex-1 flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      activeTab === 'pages'
                        ? 'bg-blue-600 text-white'
                        : 'text-gray-300 hover:text-white hover:bg-gray-700'
                    }`}
                  >
                    <FileText className="w-4 h-4" />
                    <span>Pages</span>
                  </button>
                  <button
                    onClick={() => setActiveTab('builder')}
                    className={`flex-1 flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      activeTab === 'builder'
                        ? 'bg-blue-600 text-white'
                        : 'text-gray-300 hover:text-white hover:bg-gray-700'
                    }`}
                  >
                    <Monitor className="w-4 h-4" />
                    <span>Builder</span>
                  </button>
                  <button
                    onClick={() => setActiveTab('styles')}
                    className={`flex-1 flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      activeTab === 'styles'
                        ? 'bg-blue-600 text-white'
                        : 'text-gray-300 hover:text-white hover:bg-gray-700'
                    }`}
                  >
                    <Palette className="w-4 h-4" />
                    <span>Styles</span>
                  </button>
                  <button
                    onClick={() => setActiveTab('analytics')}
                    className={`flex-1 flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      activeTab === 'analytics'
                        ? 'bg-blue-600 text-white'
                        : 'text-gray-300 hover:text-white hover:bg-gray-700'
                    }`}
                  >
                    <BarChart3 className="w-4 h-4" />
                    <span>Analytics</span>
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-hidden">
                {activeTab === 'pages' && <PageManager />}
                {activeTab === 'builder' && (
                  <div className="p-4 text-center text-gray-400">
                    <Monitor className="w-12 h-12 mx-auto mb-3 opacity-50" />
                    <p>Builder tools will appear here when editing a page</p>
                  </div>
                )}
                {activeTab === 'styles' && <StyleManager />}
                {activeTab === 'analytics' && <AnalyticsPage />}
              </div>
            </div>
          ) : (
            <div className="p-4 space-y-4">
              <button
                onClick={() => {
                  setActiveTab('pages');
                  setSidebarOpen(true);
                }}
                className={`w-full p-2 rounded-lg transition-colors ${
                  activeTab === 'pages' ? 'bg-blue-600' : 'hover:bg-gray-700'
                }`}
                title="Pages"
              >
                <FileText className="w-5 h-5 mx-auto" />
              </button>
              <button
                onClick={() => {
                  setActiveTab('builder');
                  setSidebarOpen(true);
                }}
                className={`w-full p-2 rounded-lg transition-colors ${
                  activeTab === 'builder' ? 'bg-blue-600' : 'hover:bg-gray-700'
                }`}
                title="Builder"
              >
                <Monitor className="w-5 h-5 mx-auto" />
              </button>
              <button
                onClick={() => {
                  setActiveTab('styles');
                  setSidebarOpen(true);
                }}
                className={`w-full p-2 rounded-lg transition-colors ${
                  activeTab === 'styles' ? 'bg-blue-600' : 'hover:bg-gray-700'
                }`}
                title="Styles"
              >
                <Palette className="w-5 h-5 mx-auto" />
              </button>
              <button
                onClick={() => {
                  setActiveTab('analytics');
                  setSidebarOpen(true);
                }}
                className={`w-full p-2 rounded-lg transition-colors ${
                  activeTab === 'analytics' ? 'bg-blue-600' : 'hover:bg-gray-700'
                }`}
                title="Analytics"
              >
                <BarChart3 className="w-5 h-5 mx-auto" />
              </button>
            </div>
          )}
        </div>

        <div className="p-4 border-t border-gray-700">
          {sidebarOpen ? (
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="bg-blue-600 w-8 h-8 rounded-full flex items-center justify-center">
                  <User className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{user?.name}</p>
                  <p className="text-xs text-gray-400 truncate">{user?.email}</p>
                </div>
              </div>
              <button
                onClick={logout}
                className="w-full flex items-center space-x-2 px-3 py-2 text-sm bg-red-600 hover:bg-red-700 rounded-lg transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span>Logout</span>
              </button>
            </div>
          ) : (
            <div className="space-y-2">
              <div className="bg-blue-600 w-8 h-8 rounded-full flex items-center justify-center mx-auto" title={user?.name}>
                <User className="w-4 h-4" />
              </div>
              <button
                onClick={logout}
                className="w-full p-2 bg-red-600 hover:bg-red-700 rounded-lg transition-colors"
                title="Logout"
              >
                <LogOut className="w-4 h-4 mx-auto" />
              </button>
            </div>
          )}
        </div>
      </div>

      <AdminBuilder />
    </div>
  );
};

export default AdminPanel;