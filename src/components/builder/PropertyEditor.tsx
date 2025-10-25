import React from 'react'
import { useBuilder } from '../../contexts/BuilderContext'
import { Settings } from 'lucide-react'

const PropertyEditor: React.FC = () => {
  const { selectedComponent, updateComponent } = useBuilder()

  if (!selectedComponent) {
    return (
      <div className="h-full flex flex-col">
        <div className="p-4 border-b bg-gray-50">
          <div className="flex items-center space-x-2">
            <Settings className="w-5 h-5 text-gray-600" />
            <h2 className="font-semibold text-gray-800">Properties</h2>
          </div>
        </div>
        <div className="flex-1 flex items-center justify-center text-center p-4">
          <div>
            <Settings className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-500">
              Select a component to edit its properties
            </p>
          </div>
        </div>
      </div>
    )
  }

  const handlePropertyChange = (key: string, value: any) => {
    updateComponent(selectedComponent.id, {
      props: {
        ...selectedComponent.props,
        [key]: value,
      },
    })
  }

  const handleArrayPropertyChange = (
    key: string,
    index: number,
    field: string,
    value: any
  ) => {
    const array = [...(selectedComponent.props[key] || [])]
    array[index] = { ...array[index], [field]: value }
    handlePropertyChange(key, array)
  }

  const addArrayItem = (key: string, defaultItem: any) => {
    const array = [...(selectedComponent.props[key] || [])]
    array.push(defaultItem)
    handlePropertyChange(key, array)
  }

  const removeArrayItem = (key: string, index: number) => {
    const array = [...(selectedComponent.props[key] || [])]
    array.splice(index, 1)
    handlePropertyChange(key, array)
  }

  const renderPropertyField = (key: string, value: any, type?: string) => {
    const fieldType = type || typeof value

    switch (fieldType) {
      case 'string':
        if (
          key.toLowerCase().includes('image') ||
          key.toLowerCase().includes('url')
        ) {
          return (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1 capitalize">
                {key.replace(/([A-Z])/g, ' $1').trim()}
              </label>
              <input
                type="url"
                value={value || ''}
                onChange={(e) => handlePropertyChange(key, e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="https://..."
              />
            </div>
          )
        }
        if (
          key.toLowerCase().includes('content') ||
          key.toLowerCase().includes('description')
        ) {
          return (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1 capitalize">
                {key.replace(/([A-Z])/g, ' $1').trim()}
              </label>
              <textarea
                value={value || ''}
                onChange={(e) => handlePropertyChange(key, e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                rows={3}
              />
            </div>
          )
        }
        return (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1 capitalize">
              {key.replace(/([A-Z])/g, ' $1').trim()}
            </label>
            <input
              type="text"
              value={value || ''}
              onChange={(e) => handlePropertyChange(key, e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        )
      case 'number':
        return (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1 capitalize">
              {key.replace(/([A-Z])/g, ' $1').trim()}
            </label>
            <input
              type="number"
              value={value || 0}
              onChange={(e) =>
                handlePropertyChange(key, parseInt(e.target.value))
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        )
      case 'boolean':
        return (
          <div className="flex items-center">
            <input
              type="checkbox"
              checked={value || false}
              onChange={(e) => handlePropertyChange(key, e.target.checked)}
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
            <label className="ml-2 text-sm text-gray-700 capitalize">
              {key.replace(/([A-Z])/g, ' $1').trim()}
            </label>
          </div>
        )
      default:
        return null
    }
  }

  const renderNavigationEditor = () => {
    const navigation = selectedComponent.props.navigation || []
    return (
      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="block text-sm font-medium text-gray-700">
            Navigation Items
          </label>
          <button
            onClick={() =>
              addArrayItem('navigation', { label: 'New Item', href: '#' })
            }
            className="flex items-center space-x-1 text-xs bg-blue-600 text-white px-3 py-1.5 rounded-md hover:bg-blue-700 transition-colors"
          >
            <span>+</span>
            <span>Add Item</span>
          </button>
        </div>
        <div className="space-y-2 max-h-40 overflow-y-auto scrollbar-thin">
          {navigation.map((item: any, index: number) => (
            <div key={index} className="border rounded p-2 bg-gray-50">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-medium">Item {index + 1}</span>
                <button
                  onClick={() => removeArrayItem('navigation', index)}
                  className="text-xs text-red-600 hover:text-red-800 px-2 py-1 rounded hover:bg-red-50"
                >
                  Remove
                </button>
              </div>
              <div className="space-y-1">
                <input
                  type="text"
                  value={item.label || ''}
                  onChange={(e) =>
                    handleArrayPropertyChange(
                      'navigation',
                      index,
                      'label',
                      e.target.value
                    )
                  }
                  placeholder="Label"
                  className="w-full px-2 py-1 text-xs border rounded"
                />
                <input
                  type="text"
                  value={item.href || ''}
                  onChange={(e) =>
                    handleArrayPropertyChange(
                      'navigation',
                      index,
                      'href',
                      e.target.value
                    )
                  }
                  placeholder="Link"
                  className="w-full px-2 py-1 text-xs border rounded"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

const renderProductsEditor = () => {
  const products = selectedComponent.props.products || []

  const handleAddProduct = () => {
    const newProduct = {
      id: Date.now().toString(),
      title: 'New Product',
      price: 99,
      image: '',
      category: 'Category',
      description: 'Product description',
    }
    handlePropertyChange('products', [...products, newProduct])
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <label className="block text-sm font-medium text-gray-700">
          Products
        </label>
        <button
          onClick={handleAddProduct}
          className="flex items-center space-x-1 text-xs bg-blue-600 text-white px-3 py-1.5 rounded-md hover:bg-blue-700 transition-colors"
        >
          <span>+</span>
          <span>Add Product</span>
        </button>
      </div>
      <div className="space-y-3 max-h-60 overflow-y-auto scrollbar-thin">
        {products.map((product: any, index: number) => (
          <div
            key={product.id || index}
            className="border rounded p-3 bg-gray-50"
          >
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-medium text-gray-600">Product {index + 1}</span>
              <button
                onClick={() => removeArrayItem('products', index)}
                className="text-xs text-red-600 hover:text-red-800 px-2 py-1 rounded hover:bg-red-50"
              >
                Remove
              </button>
            </div>
            <input
              type="text"
              value={product.title || ''}
              onChange={(e) =>
                handleArrayPropertyChange(
                  'products',
                  index,
                  'title',
                  e.target.value
                )
              }
              placeholder="Product Title"
              className="w-full px-2 py-1 text-xs border rounded mb-1"
            />
            <input
              type="number"
              value={product.price || 0}
              onChange={(e) =>
                handleArrayPropertyChange(
                  'products',
                  index,
                  'price',
                  parseInt(e.target.value) || 0
                )
              }
              placeholder="Price"
              className="w-full px-2 py-1 text-xs border rounded mb-1"
            />
            <input
              type="url"
              value={product.image || ''}
              onChange={(e) =>
                handleArrayPropertyChange(
                  'products',
                  index,
                  'image',
                  e.target.value
                )
              }
              placeholder="Image URL"
              className="w-full px-2 py-1 text-xs border rounded mb-1"
            />
            <input
              type="text"
              value={product.category || ''}
              onChange={(e) =>
                handleArrayPropertyChange(
                  'products',
                  index,
                  'category',
                  e.target.value
                )
              }
              placeholder="Category"
              className="w-full px-2 py-1 text-xs border rounded mb-1"
            />
            <textarea
              value={product.description || ''}
              onChange={(e) =>
                handleArrayPropertyChange(
                  'products',
                  index,
                  'description',
                  e.target.value
                )
              }
              placeholder="Description"
              className="w-full px-2 py-1 text-xs border rounded"
              rows={2}
            />
          </div>
        ))}
      </div>
    </div>
  )
}

  const renderQuickLinksEditor = () => {
    const links = selectedComponent.props.quickLinks || []
    return (
      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="block text-sm font-medium text-gray-700">
            Quick Links
          </label>
          <button
            onClick={() =>
              addArrayItem('quickLinks', { label: 'New Link', href: '#' })
            }
            className="flex items-center space-x-1 text-xs bg-blue-600 text-white px-3 py-1.5 rounded-md hover:bg-blue-700 transition-colors"
          >
            <span>+</span>
            <span>Add Link</span>
          </button>
        </div>
        {links.map((link: any, index: number) => (
          <div key={index} className="border rounded p-2 bg-gray-50 mb-1">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-medium text-gray-600">Link {index + 1}</span>
              <button
                onClick={() => removeArrayItem('quickLinks', index)}
                className="text-xs text-red-600 hover:text-red-800 px-2 py-1 rounded hover:bg-red-50"
              >
                Remove
              </button>
            </div>
            <input
              type="text"
              value={link.label || ''}
              onChange={(e) =>
                handleArrayPropertyChange(
                  'quickLinks',
                  index,
                  'label',
                  e.target.value
                )
              }
              placeholder="Label"
              className="w-full px-2 py-1 text-xs border rounded mb-1"
            />
            <input
              type="url"
              value={link.href || ''}
              onChange={(e) =>
                handleArrayPropertyChange(
                  'quickLinks',
                  index,
                  'href',
                  e.target.value
                )
              }
              placeholder="URL"
              className="w-full px-2 py-1 text-xs border rounded"
            />
          </div>
        ))}
      </div>
    )
  }

  const renderSlidesEditor = () => {
    const slides = selectedComponent.props.slides || []

    const handleAddSlide = () => {
      const newSlide = {
        id: Date.now().toString(),
        image: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1200',
        title: 'New Slide',
        description: 'Slide description',
        buttonText: 'Learn More',
        buttonLink: '#',
        buttonTarget: '_self'
      }
      handlePropertyChange('slides', [...slides, newSlide])
    }

    const handleRemoveSlide = (index: number) => {
      const updatedSlides = slides.filter((_: any, i: number) => i !== index)
      handlePropertyChange('slides', updatedSlides)
    }

    return (
      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="block text-sm font-medium text-gray-700">
            Carousel Slides
          </label>
          <button
            onClick={handleAddSlide}
            className="flex items-center space-x-1 text-xs bg-blue-600 text-white px-3 py-1.5 rounded-md hover:bg-blue-700 transition-colors"
          >
            <span>+</span>
            <span>Add Slide</span>
          </button>
        </div>
        <div className="space-y-3 max-h-80 overflow-y-auto scrollbar-thin">
          {slides.map((slide: any, index: number) => (
            <div
              key={slide.id || index}
              className="border rounded p-3 bg-gray-50"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium">Slide {index + 1}</span>
                <button
                  onClick={() => handleRemoveSlide(index)}
                  className="text-xs text-red-600 hover:text-red-800 px-2 py-1 rounded hover:bg-red-50"
                >
                  Remove
                </button>
              </div>
              
              <div className="space-y-2">
                <input
                  type="url"
                  value={slide.image || ''}
                  onChange={(e) =>
                    handleArrayPropertyChange(
                      'slides',
                      index,
                      'image',
                      e.target.value
                    )
                  }
                  placeholder="Image URL"
                  className="w-full px-2 py-1 text-xs border rounded"
                />
                <input
                  type="text"
                  value={slide.title || ''}
                  onChange={(e) =>
                    handleArrayPropertyChange(
                      'slides',
                      index,
                      'title',
                      e.target.value
                    )
                  }
                  placeholder="Slide Title"
                  className="w-full px-2 py-1 text-xs border rounded"
                />
                <textarea
                  value={slide.description || ''}
                  onChange={(e) =>
                    handleArrayPropertyChange(
                      'slides',
                      index,
                      'description',
                      e.target.value
                    )
                  }
                  placeholder="Slide Description"
                  className="w-full px-2 py-1 text-xs border rounded"
                  rows={2}
                />
                <input
                  type="text"
                  value={slide.buttonText || ''}
                  onChange={(e) =>
                    handleArrayPropertyChange(
                      'slides',
                      index,
                      'buttonText',
                      e.target.value
                    )
                  }
                  placeholder="Button Text"
                  className="w-full px-2 py-1 text-xs border rounded"
                />
                <input
                  type="url"
                  value={slide.buttonLink || ''}
                  onChange={(e) =>
                    handleArrayPropertyChange(
                      'slides',
                      index,
                      'buttonLink',
                      e.target.value
                    )
                  }
                  placeholder="Button Link"
                  className="w-full px-2 py-1 text-xs border rounded"
                />
                <select
                  value={slide.buttonTarget || '_self'}
                  onChange={(e) =>
                    handleArrayPropertyChange(
                      'slides',
                      index,
                      'buttonTarget',
                      e.target.value
                    )
                  }
                  className="w-full px-2 py-1 text-xs border rounded"
                >
                  <option value="_self">Same Window</option>
                  <option value="_blank">New Window</option>
                </select>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  // Add form fields editor
  const renderFormFieldsEditor = () => {
    const fields = selectedComponent.props.fields || []

    const handleAddField = () => {
      const newField = {
        type: 'text',
        name: `field_${Date.now()}`,
        label: 'New Field',
        required: false,
        placeholder: 'Enter value'
      }
      handlePropertyChange('fields', [...fields, newField])
    }

    const handleRemoveField = (index: number) => {
      const updatedFields = fields.filter((_: any, i: number) => i !== index)
      handlePropertyChange('fields', updatedFields)
    }

    return (
      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="block text-sm font-medium text-gray-700">
            Form Fields
          </label>
          <button
            onClick={handleAddField}
            className="flex items-center space-x-1 text-xs bg-blue-600 text-white px-3 py-1.5 rounded-md hover:bg-blue-700 transition-colors"
          >
            <span>+</span>
            <span>Add Field</span>
          </button>
        </div>
        <div className="space-y-3 max-h-80 overflow-y-auto scrollbar-thin">
          {fields.map((field: any, index: number) => (
            <div
              key={index}
              className="border rounded p-3 bg-gray-50"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium">Field {index + 1}</span>
                <button
                  onClick={() => handleRemoveField(index)}
                  className="text-xs text-red-600 hover:text-red-800 px-2 py-1 rounded hover:bg-red-50"
                >
                  Remove
                </button>
              </div>
              
              <div className="space-y-2">
                <select
                  value={field.type || 'text'}
                  onChange={(e) =>
                    handleArrayPropertyChange(
                      'fields',
                      index,
                      'type',
                      e.target.value
                    )
                  }
                  className="w-full px-2 py-1 text-xs border rounded"
                >
                  <option value="text">Text</option>
                  <option value="email">Email</option>
                  <option value="tel">Phone</option>
                  <option value="textarea">Textarea</option>
                  <option value="number">Number</option>
                  <option value="date">Date</option>
                </select>
                <input
                  type="text"
                  value={field.name || ''}
                  onChange={(e) =>
                    handleArrayPropertyChange(
                      'fields',
                      index,
                      'name',
                      e.target.value
                    )
                  }
                  placeholder="Field Name"
                  className="w-full px-2 py-1 text-xs border rounded"
                />
                <input
                  type="text"
                  value={field.label || ''}
                  onChange={(e) =>
                    handleArrayPropertyChange(
                      'fields',
                      index,
                      'label',
                      e.target.value
                    )
                  }
                  placeholder="Field Label"
                  className="w-full px-2 py-1 text-xs border rounded"
                />
                <input
                  type="text"
                  value={field.placeholder || ''}
                  onChange={(e) =>
                    handleArrayPropertyChange(
                      'fields',
                      index,
                      'placeholder',
                      e.target.value
                    )
                  }
                  placeholder="Placeholder Text"
                  className="w-full px-2 py-1 text-xs border rounded"
                />
                <label className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={field.required || false}
                    onChange={(e) =>
                      handleArrayPropertyChange(
                        'fields',
                        index,
                        'required',
                        e.target.checked
                      )
                    }
                    className="h-3 w-3"
                  />
                  <span className="text-xs">Required</span>
                </label>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  // Add section children editor for layout sections
  const renderSectionChildrenEditor = (childrenKey: string, title: string) => {
    const children = selectedComponent.props[childrenKey] || []

    return (
      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="block text-sm font-medium text-gray-700">
            {title}
          </label>
          <span className="text-xs text-gray-500">
            {children.length} items
          </span>
        </div>
        <div className="bg-gray-50 rounded p-3 text-center text-sm text-gray-600">
          <p>Drag components from the palette into this section in the preview</p>
          <p className="text-xs mt-1">Components will appear here automatically</p>
        </div>
      </div>
    )
  }

  // Add a generic function to handle social media links
  const renderSocialMediaEditor = () => {
    const socialMedia = selectedComponent.props.socialMedia || {}
    const socialPlatforms = [
      { key: 'facebook', label: 'Facebook', placeholder: 'https://facebook.com/yourpage' },
      { key: 'twitter', label: 'Twitter', placeholder: 'https://twitter.com/yourhandle' },
      { key: 'instagram', label: 'Instagram', placeholder: 'https://instagram.com/yourhandle' },
      { key: 'linkedin', label: 'LinkedIn', placeholder: 'https://linkedin.com/company/yourcompany' },
      { key: 'youtube', label: 'YouTube', placeholder: 'https://youtube.com/channel/yourchannel' }
    ]

    return (
      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="block text-sm font-medium text-gray-700">
            Social Media Links
          </label>
        </div>
        <div className="space-y-2">
          {socialPlatforms.map((platform) => (
            <div key={platform.key}>
              <label className="block text-xs text-gray-600 mb-1">{platform.label}</label>
              <input
                type="url"
                value={socialMedia[platform.key] || ''}
                onChange={(e) => {
                  const updatedSocialMedia = {
                    ...socialMedia,
                    [platform.key]: e.target.value
                  }
                  handlePropertyChange('socialMedia', updatedSocialMedia)
                }}
                placeholder={platform.placeholder}
                className="w-full px-2 py-1 text-xs border rounded"
              />
            </div>
          ))}
        </div>
      </div>
    )
  }

  // Add a function to handle company info object
  const renderCompanyInfoEditor = () => {
    const companyInfo = selectedComponent.props.companyInfo || {}
    const fields = [
      { key: 'name', label: 'Company Name', type: 'text', placeholder: 'Your Company Name' },
      { key: 'logo', label: 'Logo URL', type: 'url', placeholder: 'https://example.com/logo.png' },
      { key: 'description', label: 'Description', type: 'textarea', placeholder: 'Company description...' },
      { key: 'address', label: 'Address', type: 'text', placeholder: '123 Business Street, City, State' },
      { key: 'phone', label: 'Phone', type: 'tel', placeholder: '+1 (555) 123-4567' },
      { key: 'email', label: 'Email', type: 'email', placeholder: 'contact@company.com' }
    ]

    return (
      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="block text-sm font-medium text-gray-700">
            Company Information
          </label>
        </div>
        <div className="space-y-2">
          {fields.map((field) => (
            <div key={field.key}>
              <label className="block text-xs text-gray-600 mb-1">{field.label}</label>
              {field.type === 'textarea' ? (
                <textarea
                  value={companyInfo[field.key] || ''}
                  onChange={(e) => {
                    const updatedCompanyInfo = {
                      ...companyInfo,
                      [field.key]: e.target.value
                    }
                    handlePropertyChange('companyInfo', updatedCompanyInfo)
                  }}
                  placeholder={field.placeholder}
                  className="w-full px-2 py-1 text-xs border rounded"
                  rows={2}
                />
              ) : (
                <input
                  type={field.type}
                  value={companyInfo[field.key] || ''}
                  onChange={(e) => {
                    const updatedCompanyInfo = {
                      ...companyInfo,
                      [field.key]: e.target.value
                    }
                    handlePropertyChange('companyInfo', updatedCompanyInfo)
                  }}
                  placeholder={field.placeholder}
                  className="w-full px-2 py-1 text-xs border rounded"
                />
              )}
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="h-full flex flex-col">
      <div className="p-4 border-b bg-gray-50">
        <div className="flex items-center space-x-2">
          <Settings className="w-5 h-5 text-gray-600" />
          <h2 className="font-semibold text-gray-800">Properties</h2>
        </div>
        <p className="text-sm text-gray-600 mt-1">
          {selectedComponent.type} Component
        </p>
      </div>
      <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin">
        {Object.entries(selectedComponent.props).map(([key, value]) => {
          if (key === 'navigation')
            return <div key={key}>{renderNavigationEditor()}</div>
          if (key === 'products')
            return <div key={key}>{renderProductsEditor()}</div>
          if (key === 'quickLinks')
            return <div key={key}>{renderQuickLinksEditor()}</div>
          if (key === 'slides')
            return <div key={key}>{renderSlidesEditor()}</div>
          if (key === 'fields')
            return <div key={key}>{renderFormFieldsEditor()}</div>
          if (key === 'children' || key === 'leftColumn' || key === 'rightColumn' || key === 'items')
            return <div key={key}>{renderSectionChildrenEditor(key, key.charAt(0).toUpperCase() + key.slice(1))}</div>
          if (key === 'socialMedia')
            return <div key={key}>{renderSocialMediaEditor()}</div>
          if (key === 'companyInfo')
            return <div key={key}>{renderCompanyInfoEditor()}</div>
          if (Array.isArray(value)) return null
          if (typeof value === 'object' && value !== null) return null
          return <div key={key}>{renderPropertyField(key, value)}</div>
        })}
      </div>
    </div>
  )
}

export default PropertyEditor