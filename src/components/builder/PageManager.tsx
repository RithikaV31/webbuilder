import React, { useState } from 'react';
import { useBuilder } from '../../contexts/BuilderContext';
import { Plus, Eye, EyeOff, Trash2, FileText, Globe, CreditCard as Edit } from 'lucide-react';

const PageManager: React.FC = () => {
  const { 
    pages, 
    currentPage, 
    setCurrentPage, 
    addPage, 
    updatePage, 
    deletePage,
    globalHeader,
    updateComponent
  } = useBuilder();
  
  const [showNewPageModal, setShowNewPageModal] = useState(false);
  const [newPageName, setNewPageName] = useState('');
  const [newPageSlug, setNewPageSlug] = useState('');
  const [addToNavigation, setAddToNavigation] = useState(true);

  const handleAddPage = () => {
    if (!newPageName.trim()) return;
    
    let slug = newPageSlug.trim();
    if (!slug) {
      slug = `/${newPageName.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')}`;
    }
    if (!slug.startsWith('/')) {
      slug = `/${slug}`;
    }
    
    addPage({
      name: newPageName,
      slug,
      components: [],
      isPublished: false
    });

    // Add to navigation if requested
    if (addToNavigation && globalHeader) {
      const currentNavigation = globalHeader.props.navigation || [];
      const newNavItem = {
        label: newPageName,
        href: slug
      };
      
      // Check if navigation item already exists
      const existingIndex = currentNavigation.findIndex((item: any) => item.href === slug);
      if (existingIndex === -1) {
        updateComponent('global-header', {
          props: {
            ...globalHeader.props,
            navigation: [...currentNavigation, newNavItem]
          }
        });
      }
    }
    
    setNewPageName('');
    setNewPageSlug('');
    setAddToNavigation(true);
    setShowNewPageModal(false);
  };

  const togglePagePublished = (pageId: string, isPublished: boolean) => {
    const page = pages.find(p => p.id === pageId);
    if (!page) return;

    const newPublishedState = !isPublished;
    updatePage(pageId, { isPublished: newPublishedState });

    // Update navigation visibility based on published state
    if (globalHeader && globalHeader.props.navigation) {
      const currentNavigation = globalHeader.props.navigation || [];
      const navIndex = currentNavigation.findIndex((item: any) => item.href === page.slug);
      
      if (newPublishedState && navIndex === -1) {
        // Add to navigation when publishing
        const newNavItem = {
          label: page.name,
          href: page.slug
        };
        updateComponent('global-header', {
          props: {
            ...globalHeader.props,
            navigation: [...currentNavigation, newNavItem]
          }
        });
      } else if (!newPublishedState && navIndex !== -1) {
        // Remove from navigation when unpublishing
        const updatedNavigation = currentNavigation.filter((item: any) => item.href !== page.slug);
        updateComponent('global-header', {
          props: {
            ...globalHeader.props,
            navigation: updatedNavigation
          }
        });
      }
    }
  };

  const handleDeletePage = (pageId: string) => {
    const page = pages.find(p => p.id === pageId);
    if (!page) return;

    if (window.confirm(`Are you sure you want to delete the page "${page.name}"? This action cannot be undone.`)) {
      // Remove from navigation first
      if (globalHeader && globalHeader.props.navigation) {
        const currentNavigation = globalHeader.props.navigation || [];
        const updatedNavigation = currentNavigation.filter((item: any) => item.href !== page.slug);
        updateComponent('global-header', {
          props: {
            ...globalHeader.props,
            navigation: updatedNavigation
          }
        });
      }
      
      deletePage(pageId);
    }
  };

  return (
    <div className="h-full flex flex-col">
      <div className="p-4 border-b bg-gray-50">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <FileText className="w-5 h-5 text-gray-600" />
            <h2 className="font-semibold text-gray-800">Pages</h2>
          </div>
          <button
            onClick={() => setShowNewPageModal(true)}
            className="bg-blue-600 text-white p-1 rounded hover:bg-blue-700 transition-colors"
            title="Add new page"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto scrollbar-thin">
        <div className="p-2">
          {pages.map((page) => (
            <div
              key={page.id}
              className={`p-3 rounded-lg border mb-2 cursor-pointer transition-colors ${
                currentPage?.id === page.id
                  ? 'bg-blue-50 border-blue-200'
                  : 'bg-white border-gray-200 hover:bg-gray-50'
              }`}
              onClick={() => setCurrentPage(page)}
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <h3 className="font-medium text-gray-900">{page.name}</h3>
                    {page.isPublished ? (
                      <Globe className="w-4 h-4 text-green-600" title="Published" />
                    ) : (
                      <EyeOff className="w-4 h-4 text-gray-400" title="Draft" />
                    )}
                  </div>
                  <p className="text-sm text-gray-600">{page.slug}</p>
                  <p className="text-xs text-gray-500">
                    {page.components.length} components
                  </p>
                </div>
                
                <div className="flex items-center space-x-1">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      togglePagePublished(page.id, page.isPublished);
                    }}
                    className={`p-1 rounded hover:bg-gray-200 ${
                      page.isPublished ? 'text-green-600' : 'text-gray-400'
                    }`}
                    title={page.isPublished ? 'Unpublish' : 'Publish'}
                  >
                    {page.isPublished ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                  </button>
                  
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setCurrentPage(page);
                    }}
                    className="p-1 rounded hover:bg-blue-100 text-blue-600"
                    title="Edit page"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeletePage(page.id);
                    }}
                    className="p-1 rounded hover:bg-red-100 text-red-600"
                    title="Delete page"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {showNewPageModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-96 max-w-md mx-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Create New Page</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Page Name *
                </label>
                <input
                  type="text"
                  value={newPageName}
                  onChange={(e) => setNewPageName(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-black"
                  placeholder="e.g., About Us, Services, Contact"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  URL Slug
                </label>
                <input
                  type="text"
                  value={newPageSlug}
                  onChange={(e) => setNewPageSlug(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-black"
                  placeholder="e.g., /about-us, /services, /contact"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Leave empty to auto-generate from page name
                </p>
              </div>
              
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="addToNavigation"
                  checked={addToNavigation}
                  onChange={(e) => setAddToNavigation(e.target.checked)}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label htmlFor="addToNavigation" className="ml-2 text-sm text-gray-700">
                  Add to navigation menu
                </label>
              </div>
            </div>
            
            <div className="flex justify-end space-x-3 mt-6">
              <button
                onClick={() => setShowNewPageModal(false)}
                className="px-4 py-2 text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleAddPage}
                disabled={!newPageName.trim()}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Create Page
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PageManager;