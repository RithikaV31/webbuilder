import React, { useState } from 'react';
import { DndContext, DragEndEvent, DragOverlay, DragStartEvent } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy, arrayMove } from '@dnd-kit/sortable';
import { useBuilder, ComponentData } from '../../contexts/BuilderContext';
import { renderComponent } from './BuilderComponents';
import ComponentPalette from './ComponentPalette';
import PropertyEditor from './PropertyEditor';
import { 
  Eye, 
  Save, 
  Download, 
  Settings, 
  Layers,
  Monitor,
  Smartphone,
  Tablet
} from 'lucide-react';
import DraggableComponent from './DraggableComponent';

const AdminBuilder: React.FC = () => {
  const { 
    currentPage, 
    selectedComponent, 
    setSelectedComponent,
    updatePage,
    updateComponent,
    deleteComponent,
    saveToStorage 
  } = useBuilder();
  
  const [activeId, setActiveId] = useState<string | null>(null);
  const [previewMode, setPreviewMode] = useState(false);
  const [viewportMode, setViewportMode] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [showPropertyPanel, setShowPropertyPanel] = useState(true);

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    setActiveId(active.id as string);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveId(null);
    
    if (!over || !currentPage) return;
    
    if (active.id !== over.id) {
      const oldIndex = currentPage.components.findIndex(c => c.id === active.id);
      const newIndex = currentPage.components.findIndex(c => c.id === over.id);
      
      if (oldIndex !== -1 && newIndex !== -1) {
        const newComponents = arrayMove(currentPage.components, oldIndex, newIndex);
        updatePage(currentPage.id, { components: newComponents });
      }
    }
  };

  const handleSave = () => {
    saveToStorage();
    // Show a more user-friendly notification
    const notification = document.createElement('div');
    notification.className = 'fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-fade-in';
    notification.textContent = 'Changes saved successfully!';
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.remove();
    }, 3000);
  };

  const handleExport = () => {
    if (!currentPage) return;
    
    const exportData = {
      page: currentPage,
      timestamp: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${currentPage.slug.replace('/', '') || 'page'}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const getViewportClass = () => {
    switch (viewportMode) {
      case 'mobile': return 'max-w-sm mx-auto';
      case 'tablet': return 'max-w-2xl mx-auto';
      default: return 'w-full';
    }
  };

  if (!currentPage) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <Monitor className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-600 mb-2">No Page Selected</h2>
          <p className="text-gray-500">Select a page from the sidebar to start editing</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-gray-50">
      <div className="bg-white border-b px-4 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <h2 className="text-lg font-semibold text-gray-800">
            Editing: {currentPage.name}
          </h2>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setViewportMode('desktop')}
              className={`p-2 rounded ${viewportMode === 'desktop' ? 'bg-blue-100 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
            >
              <Monitor className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewportMode('tablet')}
              className={`p-2 rounded ${viewportMode === 'tablet' ? 'bg-blue-100 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
            >
              <Tablet className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewportMode('mobile')}
              className={`p-2 rounded ${viewportMode === 'mobile' ? 'bg-blue-100 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
            >
              <Smartphone className="w-4 h-4" />
            </button>
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setPreviewMode(!previewMode)}
            className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
              previewMode 
                ? 'bg-green-100 text-green-700' 
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <Eye className="w-4 h-4" />
            <span>{previewMode ? 'Exit Preview' : 'Preview'}</span>
          </button>
          
          <button
            onClick={() => setShowPropertyPanel(!showPropertyPanel)}
            className="flex items-center space-x-2 px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
          >
            <Settings className="w-4 h-4" />
            <span>Properties</span>
          </button>
          
          <button
            onClick={handleSave}
            className="flex items-center space-x-2 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Save className="w-4 h-4" />
            <span>Save</span>
          </button>
          
          <button
            onClick={handleExport}
            className="flex items-center space-x-2 px-3 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Export</span>
          </button>
        </div>
      </div>

      <div className="flex-1 flex">
        {!previewMode && (
          <div className="w-64 bg-white border-r">
            <ComponentPalette />
          </div>
        )}

        <div className="flex-1 overflow-auto">
          <div className={`min-h-full bg-white transition-all duration-300 ${getViewportClass()}`}>
            {previewMode ? (
              <div>
                {currentPage.components.map(component => renderComponent(component))}
              </div>
            ) : (
              <div className="min-h-screen p-4">
                {currentPage.components.length === 0 ? (
                  <div className="flex items-center justify-center h-64 text-center border-2 border-dashed border-gray-300 rounded-lg">
                    <div>
                      <div className="text-gray-400 mb-4">
                        <Layers className="w-16 h-16 mx-auto" />
                      </div>
                      <h3 className="text-lg font-medium text-gray-600 mb-2">Start Building Your Page</h3>
                      <p className="text-gray-500">Click components from the left panel to add them to your page</p>
                    </div>
                  </div>
                ) : (
                  <DndContext onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
                    <SortableContext items={currentPage.components.map(c => c.id)} strategy={verticalListSortingStrategy}>
                      <div className="space-y-4">
                        {currentPage.components.map(component => (
                          <DraggableComponent
                            key={component.id}
                            component={component}
                            isSelected={selectedComponent?.id === component.id}
                            onSelect={() => setSelectedComponent(component)}
                            onDelete={() => deleteComponent(component.id)}
                            onResize={(width, height) => {
                              updateComponent(component.id, {
                                style: {
                                  ...component.style,
                                  width: `${width}px`,
                                  height: `${height}px`
                                }
                              });
                            }}
                          />
                        ))}
                      </div>
                    </SortableContext>
                    
                    <DragOverlay>
                      {activeId && (
                        <div className="opacity-75">
                          <div className="bg-white p-4 rounded-lg shadow-lg border-2 border-blue-500">
                            <div className="flex items-center space-x-2">
                              <div className="bg-blue-100 p-2 rounded">
                                <Layers className="w-4 h-4 text-blue-600" />
                              </div>
                              <span className="font-medium">Moving Component</span>
                            </div>
                          </div>
                        </div>
                      )}
                    </DragOverlay>
                  </DndContext>
                )}
              </div>
            )}
          </div>
        </div>

        {!previewMode && showPropertyPanel && (
          <div className="w-80 bg-white border-l">
            <PropertyEditor />
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminBuilder;