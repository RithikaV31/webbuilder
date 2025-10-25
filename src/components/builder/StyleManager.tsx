import React, { useState } from 'react';
import { useBuilder } from '../../contexts/BuilderContext';
import { Palette, Monitor, Smartphone, Tablet, Save } from 'lucide-react';

interface StyleSettings {
  menuBackgroundColor: string;
  primaryColor: string;
  secondaryColor: string;
  textColor: string;
  layout: 'modern' | 'minimal' | 'classic';
}

const StyleManager: React.FC = () => {
  const { saveToStorage } = useBuilder();
  const [styleSettings, setStyleSettings] = useState<StyleSettings>({
    menuBackgroundColor: '#ffffff',
    primaryColor: '#3b82f6',
    secondaryColor: '#6b7280',
    textColor: '#1f2937',
    layout: 'modern'
  });

  const [previewMode, setPreviewMode] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');

  const handleStyleChange = (key: keyof StyleSettings, value: string) => {
    setStyleSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const applyStyles = () => {
    const root = document.documentElement;
    root.style.setProperty('--menu-bg-color', styleSettings.menuBackgroundColor);
    root.style.setProperty('--primary-color', styleSettings.primaryColor);
    root.style.setProperty('--secondary-color', styleSettings.secondaryColor);
    root.style.setProperty('--text-color', styleSettings.textColor);
    
    localStorage.setItem('styleSettings', JSON.stringify(styleSettings));
    saveToStorage();
    
    alert('Styles applied successfully!');
  };

  const resetStyles = () => {
    setStyleSettings({
      menuBackgroundColor: '#ffffff',
      primaryColor: '#3b82f6',
      secondaryColor: '#6b7280',
      textColor: '#1f2937',
      layout: 'modern'
    });
  };

  const colorPresets = [
    { name: 'Blue Theme', primary: '#3b82f6', secondary: '#6b7280', menu: '#ffffff' },
    { name: 'Green Theme', primary: '#10b981', secondary: '#6b7280', menu: '#f0fdf4' },
    { name: 'Purple Theme', primary: '#8b5cf6', secondary: '#6b7280', menu: '#faf5ff' },
    { name: 'Red Theme', primary: '#ef4444', secondary: '#6b7280', menu: '#fef2f2' },
    { name: 'Dark Theme', primary: '#3b82f6', secondary: '#9ca3af', menu: '#1f2937' }
  ];

  return (
    <div className="h-full flex flex-col">
      <div className="p-4 border-b bg-gray-50">
        <div className="flex items-center space-x-2">
          <Palette className="w-5 h-5 text-gray-600" />
          <h2 className="font-semibold text-gray-800">Style Manager</h2>
        </div>
        <p className="text-sm text-gray-600 mt-1">Customize your website's appearance</p>
      </div>

      <div className="flex-1 overflow-y-auto p-4 scrollbar-thin">
        <div className="space-y-6">
          <div>
            <h3 className="text-sm font-medium text-gray-700 mb-3">Preview Mode</h3>
            <div className="flex space-x-2">
              <button
                onClick={() => setPreviewMode('desktop')}
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                  previewMode === 'desktop' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <Monitor className="w-4 h-4" />
                <span>Desktop</span>
              </button>
              <button
                onClick={() => setPreviewMode('tablet')}
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                  previewMode === 'tablet' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <Tablet className="w-4 h-4" />
                <span>Tablet</span>
              </button>
              <button
                onClick={() => setPreviewMode('mobile')}
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                  previewMode === 'mobile' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <Smartphone className="w-4 h-4" />
                <span>Mobile</span>
              </button>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-medium text-gray-700 mb-3">Color Presets</h3>
            <div className="grid grid-cols-1 gap-2">
              {colorPresets.map((preset, index) => (
                <button
                  key={index}
                  onClick={() => {
                    handleStyleChange('primaryColor', preset.primary);
                    handleStyleChange('secondaryColor', preset.secondary);
                    handleStyleChange('menuBackgroundColor', preset.menu);
                  }}
                  className="flex items-center space-x-3 p-3 bg-white border rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="flex space-x-1">
                    <div 
                      className="w-4 h-4 rounded-full border"
                      style={{ backgroundColor: preset.primary }}
                    />
                    <div 
                      className="w-4 h-4 rounded-full border"
                      style={{ backgroundColor: preset.secondary }}
                    />
                    <div 
                      className="w-4 h-4 rounded-full border"
                      style={{ backgroundColor: preset.menu }}
                    />
                  </div>
                  <span className="text-sm font-medium">{preset.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-medium text-gray-700 mb-3">Custom Colors</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-600 mb-2">Menu Background Color</label>
                <div className="flex items-center space-x-3">
                  <input
                    type="color"
                    value={styleSettings.menuBackgroundColor}
                    onChange={(e) => handleStyleChange('menuBackgroundColor', e.target.value)}
                    className="w-12 h-8 rounded border"
                  />
                  <input
                    type="text"
                    value={styleSettings.menuBackgroundColor}
                    onChange={(e) => handleStyleChange('menuBackgroundColor', e.target.value)}
                    className="flex-1 px-3 py-2 border rounded-lg text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm text-gray-600 mb-2">Primary Color</label>
                <div className="flex items-center space-x-3">
                  <input
                    type="color"
                    value={styleSettings.primaryColor}
                    onChange={(e) => handleStyleChange('primaryColor', e.target.value)}
                    className="w-12 h-8 rounded border"
                  />
                  <input
                    type="text"
                    value={styleSettings.primaryColor}
                    onChange={(e) => handleStyleChange('primaryColor', e.target.value)}
                    className="flex-1 px-3 py-2 border rounded-lg text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm text-gray-600 mb-2">Secondary Color</label>
                <div className="flex items-center space-x-3">
                  <input
                    type="color"
                    value={styleSettings.secondaryColor}
                    onChange={(e) => handleStyleChange('secondaryColor', e.target.value)}
                    className="w-12 h-8 rounded border"
                  />
                  <input
                    type="text"
                    value={styleSettings.secondaryColor}
                    onChange={(e) => handleStyleChange('secondaryColor', e.target.value)}
                    className="flex-1 px-3 py-2 border rounded-lg text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm text-gray-600 mb-2">Text Color</label>
                <div className="flex items-center space-x-3">
                  <input
                    type="color"
                    value={styleSettings.textColor}
                    onChange={(e) => handleStyleChange('textColor', e.target.value)}
                    className="w-12 h-8 rounded border"
                  />
                  <input
                    type="text"
                    value={styleSettings.textColor}
                    onChange={(e) => handleStyleChange('textColor', e.target.value)}
                    className="flex-1 px-3 py-2 border rounded-lg text-sm"
                  />
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-medium text-gray-700 mb-3">Layout Style</h3>
            <div className="space-y-2">
              {[
                { value: 'modern', label: 'Modern', description: 'Clean lines, bold typography, and vibrant colors' },
                { value: 'minimal', label: 'Minimal', description: 'Simple design with lots of white space' },
                { value: 'classic', label: 'Classic', description: 'Traditional layout with elegant styling' }
              ].map((layout) => (
                <label key={layout.value} className="flex items-start space-x-3 p-3 bg-white border rounded-lg cursor-pointer hover:bg-gray-50">
                  <input
                    type="radio"
                    name="layout"
                    value={layout.value}
                    checked={styleSettings.layout === layout.value}
                    onChange={(e) => handleStyleChange('layout', e.target.value)}
                    className="mt-1"
                  />
                  <div>
                    <div className="font-medium text-sm">{layout.label}</div>
                    <div className="text-xs text-gray-600">{layout.description}</div>
                  </div>
                </label>
              ))}
            </div>
          </div>

          <div className="space-y-3 pt-4 border-t">
            <button
              onClick={applyStyles}
              className="w-full flex items-center justify-center space-x-2 bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Save className="w-4 h-4" />
              <span>Apply Styles</span>
            </button>
            
            <button
              onClick={resetStyles}
              className="w-full bg-gray-100 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-200 transition-colors"
            >
              Reset to Default
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StyleManager;