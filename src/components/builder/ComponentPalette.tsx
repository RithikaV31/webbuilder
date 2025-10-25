import React from 'react';
import { LayoutGrid as Layout, Type, Image, ShoppingCart, Mail, Layers, Plus, Play, Video, FileText, Grid2x2 as Grid, Columns2 as Columns, Square, AlignLeft, Image as ImageIcon, FormInput, Youtube, Camera, Settings, Trash2, X } from 'lucide-react';
import { useBuilder } from '../../contexts/BuilderContext';

// Section Components
const SECTION_COMPONENTS = [
  {
    type: 'Section',
    name: 'Container Section',
    icon: Square,
    description: 'Flexible container section for organizing content',
    defaultProps: {
      backgroundColor: 'bg-white',
      padding: 'py-16',
      maxWidth: 'max-w-7xl',
      alignment: 'center',
      children: []
    }
  },
  {
    type: 'TwoColumnSection',
    name: 'Two Column Layout',
    icon: Columns,
    description: 'Two column layout section with customizable content',
    defaultProps: {
      backgroundColor: 'bg-white',
      padding: 'py-16',
      columnRatio: '1:1',
      gap: 'gap-8',
      leftColumn: [],
      rightColumn: []
    }
  },
  {
    type: 'GridSection',
    name: 'Grid Layout',
    icon: Grid,
    description: 'Responsive grid layout for multiple items',
    defaultProps: {
      backgroundColor: 'bg-gray-50',
      padding: 'py-16',
      columns: 3,
      gap: 'gap-6',
      items: []
    }
  }
];

// Widget Components (can be used inside sections)
const WIDGET_COMPONENTS = [
  {
    type: 'Text',
    name: 'Text Block',
    icon: Type,
    description: 'Simple text block with formatting options',
    defaultProps: {
      content: 'Your text content goes here. You can customize the styling and formatting.',
      fontSize: 'text-base',
      fontWeight: 'font-normal',
      textColor: 'text-gray-900',
      textAlign: 'text-left',
      marginBottom: 'mb-4'
    }
  },
  {
    type: 'Heading',
    name: 'Heading',
    icon: AlignLeft,
    description: 'Customizable heading with different sizes',
    defaultProps: {
      text: 'Your Heading Here',
      level: 'h2',
      size: 'text-3xl',
      fontWeight: 'font-bold',
      textColor: 'text-gray-900',
      textAlign: 'text-left',
      marginBottom: 'mb-6'
    }
  },
  {
    type: 'ImageWidget',
    name: 'Image',
    icon: ImageIcon,
    description: 'Responsive image with caption and styling options',
    defaultProps: {
      src: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=600',
      alt: 'Image description',
      caption: '',
      width: 'w-full',
      height: 'h-64',
      objectFit: 'object-cover',
      rounded: 'rounded-lg',
      shadow: 'shadow-lg'
    }
  },
  {
    type: 'VideoWidget',
    name: 'Video',
    icon: Video,
    description: 'Embedded video player with customization options',
    defaultProps: {
      src: '',
      poster: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=600',
      controls: true,
      autoplay: false,
      muted: false,
      loop: false,
      width: 'w-full',
      height: 'h-64',
      rounded: 'rounded-lg'
    }
  },
  {
    type: 'YouTubeVideo',
    name: 'YouTube Video',
    icon: Youtube,
    description: 'Embedded YouTube video player',
    defaultProps: {
      videoId: '',
      title: 'YouTube Video',
      width: 'w-full',
      height: 'h-64',
      autoplay: false,
      controls: true,
      modestBranding: true
    }
  },
  {
    type: 'SimpleForm',
    name: 'Simple Form',
    icon: FormInput,
    description: 'Basic contact form with customizable fields',
    defaultProps: {
      title: 'Contact Form',
      fields: [
        { type: 'text', name: 'name', label: 'Name', required: true, placeholder: 'Your name' },
        { type: 'email', name: 'email', label: 'Email', required: true, placeholder: 'your@email.com' },
        { type: 'textarea', name: 'message', label: 'Message', required: true, placeholder: 'Your message' }
      ],
      buttonText: 'Send Message',
      buttonColor: 'bg-blue-600',
      successMessage: 'Thank you for your message!'
    }
  },
  {
    type: 'Button',
    name: 'Button',
    icon: Plus,
    description: 'Customizable button with various styles',
    defaultProps: {
      text: 'Click Me',
      href: '#',
      target: '_self',
      style: 'primary',
      size: 'medium',
      fullWidth: false,
      icon: '',
      disabled: false
    }
  },
  {
    type: 'Spacer',
    name: 'Spacer',
    icon: Square,
    description: 'Add vertical spacing between elements',
    defaultProps: {
      height: 'h-8',
      backgroundColor: 'transparent'
    }
  }
];

const COMPONENT_TYPES = [
  {
    type: 'Header',
    name: 'Header',
    icon: Layout,
    description: 'Enhanced header with social media icons and navigation',
    defaultProps: {
      title: 'Website Title',
      subtitle: 'Your tagline',
      logo: 'https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&w=200',
      navigation: [
        { label: 'Home', href: '/', icon: "🏠"},
        { label: 'About', href: '/about' },
        { label: 'Services', href: '/services' },
        { label: 'Products', href: '/products' },
        { label: 'Facilitation', href: '/facilitation' },
        { label: 'Our Team', href: '/team' },
        { label: 'Standards', href: '/standards' },
        { label: 'Gallery', href: '/gallery' },  
        { label: 'Clients', href: '/clients' },
        { label: 'login', href: '/login' }
      ],
      buttonText: '',
      buttonLink: '#',
      backgroundColor: 'bg-white'
    }
  },
  {
    type: 'Hero',
    name: 'Hero Section',
    icon: Image,
    description: 'Hero section with background image and call-to-action',
    defaultProps: {
      title: 'Welcome to Our Site',
      description: 'Create amazing experiences with our platform',
      backgroundImage: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1200',
      buttonText: 'Get Started',
      buttonLink: '#',
      buttonStyle: 'primary',
      textAlignment: 'center',
      overlay: true
    }
  },
  {
    type: 'Carousel',
    name: 'Carousel',
    icon: Play,
    description: 'Image carousel with multiple slides, text, and buttons',
    defaultProps: {
      slides: [
        {
          id: '1',
          image: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1200',
          title: 'Welcome to Our Platform',
          description: 'Discover amazing features and capabilities that will transform your business',
          buttonText: 'Get Started',
          buttonLink: '#',
          buttonTarget: '_self'
        },
        {
          id: '2',
          image: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=1200',
          title: 'Innovative Solutions',
          description: 'Experience cutting-edge technology designed to meet your unique needs',
          buttonText: 'Learn More',
          buttonLink: '#',
          buttonTarget: '_self'
        },
        {
          id: '3',
          image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1200',
          title: 'Join Our Community',
          description: 'Connect with thousands of satisfied customers worldwide',
          buttonText: 'Join Now',
          buttonLink: '#',
          buttonTarget: '_self'
        }
      ],
      autoPlay: true,
      autoPlayInterval: 5000,
      showDots: true,
      showArrows: true,
      height: '500px'
    }
  },
  {
    type: 'TextContent',
    name: 'Text Content',
    icon: Type,
    description: 'Text content with optional image and link',
    defaultProps: {
      title: 'About Us',
      content: 'Write your content here. This is a flexible text component with customizable typography and layout options.',
      image: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=600',
      fontSize: 'base',
      fontWeight: 'normal',
      textAlignment: 'left',
      imagePosition: 'right',
      linkLabel: 'Learn More',
      linkUrl: 'https://example.com',
      linkTarget: '_blank'
    }
  },
  {
    type: 'ProductGrid',
    name: 'Product Grid',
    icon: ShoppingCart,
    description: 'Display products in a grid layout',
    defaultProps: {
      title: 'Our Products',
      products: [
        {
          id: '1',
          title: 'Sample Product',
          price: 99,
          originalPrice: 149,
          image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=400',
          category: 'Category',
          description: 'Product description goes here'
        }
      ]
    }
  },
  {
    type: 'ContactForm',
    name: 'Contact Form',
    icon: Mail,
    description: 'Contact form with map integration',
    defaultProps: {
      title: 'Contact Us',
      address: '123 Business Street, City, State 12345',
      phone: '+1 (555) 123-4567',
      email: 'contact@company.com',
      whatsapp: '+1234567890',
      mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3024.216285866837!2d-74.00597368459625!3d40.71278097932681!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25a316c3b2d07%3A0x6c7c8b1b8c8c8b1b!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2sus!4v1635959600000!5v1635959600000'
    }
  },
  {
    type: 'Footer',
    name: 'Footer',
    icon: Layout,
    description: 'Footer with company info, links, and newsletter',
    defaultProps: {
      companyInfo: {
        name: 'Your Company',
        logo: 'https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&w=200',
        description: 'We create amazing digital experiences for businesses worldwide.',
        address: '123 Business Street, City, State 12345',
        phone: '+1 (555) 123-4567',
        email: 'contact@company.com'
      },
      quickLinks: [
        { label: 'Home', href: '/' },
        { label: 'About', href: '/about' },
        { label: 'Services', href: '/services' },
        { label: 'Contact', href: '/contact' },
        { label: 'Privacy Policy', href: '/privacy' }
      ],
      socialMedia: {
        facebook: 'https://facebook.com',
        twitter: 'https://twitter.com',
        instagram: 'https://instagram.com',
        linkedin: 'https://linkedin.com',
        youtube: 'https://youtube.com'
      },
      newsletterTitle: 'Subscribe to our newsletter',
      backgroundColor: 'bg-gray-900'
    }
  }
];

interface ComponentCategoryProps {
  title: string;
  components: typeof COMPONENT_TYPES;
  isExpanded: boolean;
  onToggle: () => void;
}

const ComponentCategory: React.FC<ComponentCategoryProps> = ({ 
  title, 
  components, 
  isExpanded, 
  onToggle 
}) => {
  return (
    <div className="mb-4">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-3 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
      >
        <span className="font-medium text-gray-800">{title}</span>
        <div className={`transform transition-transform ${isExpanded ? 'rotate-180' : ''}`}>
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        </div>
      </button>
      
      {isExpanded && (
        <div className="mt-2 space-y-2">
          {components.map((componentType) => (
            <ComponentItem
              key={componentType.type}
              componentType={componentType}
            />
          ))}
        </div>
      )}
    </div>
  );
};

interface ComponentItemProps {
  componentType: typeof COMPONENT_TYPES[0];
}

const ComponentItem: React.FC<ComponentItemProps> = ({ componentType }) => {
  const { addComponent, setSelectedComponent } = useBuilder();
  
  const handleAddComponent = () => {
    const newComponent = {
      type: componentType.type,
      props: componentType.defaultProps
    };
    
    addComponent(newComponent);
    
    setTimeout(() => {
      const addedComponent = {
        id: Date.now().toString(),
        type: componentType.type,
        props: componentType.defaultProps
      };
      setSelectedComponent(addedComponent);
    }, 100);
  };

  const Icon = componentType.icon;

  return (
    <div
      onClick={handleAddComponent}
      className="p-3 border rounded-lg cursor-pointer hover:bg-blue-50 hover:border-blue-300 transition-colors bg-white shadow-sm select-none group"
    >
      <div className="flex items-center space-x-3 mb-2">
        <div className="bg-blue-100 p-2 rounded group-hover:bg-blue-200 transition-colors">
          <Icon className="w-4 h-4 text-blue-600" />
        </div>
        <div className="flex-1">
          <h3 className="font-medium text-gray-900 text-sm">{componentType.name}</h3>
        </div>
        <div className="opacity-0 group-hover:opacity-100 transition-opacity">
          <Plus className="w-4 h-4 text-blue-600" />
        </div>
      </div>
      <p className="text-xs text-gray-600">{componentType.description}</p>
    </div>
  );
};

const ComponentPalette: React.FC = () => {
  const { customSections, addCustomSection, deleteCustomSection } = useBuilder();
  const [expandedCategories, setExpandedCategories] = React.useState<Record<string, boolean>>({
    'Layout Sections': true,
    'Content Widgets': false,
    'Page Components': false
  });
  const [showCustomSectionModal, setShowCustomSectionModal] = React.useState(false);

  const toggleCategory = (category: string) => {
    setExpandedCategories(prev => ({
      ...prev,
      [category]: !prev[category]
    }));
  };

  // Combine built-in sections with custom sections
  const allSectionComponents = React.useMemo(() => {
    const customSectionComponents = customSections.map(section => ({
      type: section.type,
      name: section.props.displayName || section.type,
      icon: getIconComponent(section.props.icon) || Square,
      description: section.props.description || 'Custom section',
      defaultProps: section.props.defaultProps || {},
      isCustom: true,
      id: section.id
    }));
    
    return [...SECTION_COMPONENTS, ...customSectionComponents];
  }, [customSections]);

  // Helper function to get icon component from string
  const getIconComponent = (iconName: string) => {
    const iconMap: Record<string, any> = {
      Square, Layout, Type, Image, ShoppingCart, Mail, Layers, Plus, Play, Video, 
      FileText, Grid, Columns, AlignLeft, ImageIcon, FormInput, Youtube, Camera
    };
    return iconMap[iconName];
  };

  // Enhanced ComponentItem that handles custom sections
  const ComponentItem: React.FC<{ componentType: any }> = ({ componentType }) => {
    const { addComponent, setSelectedComponent } = useBuilder();
    
    const handleAddComponent = () => {
      const newComponent = {
        type: componentType.type,
        props: componentType.defaultProps
      };
      
      addComponent(newComponent);
      
      setTimeout(() => {
        const addedComponent = {
          id: Date.now().toString(),
          type: componentType.type,
          props: componentType.defaultProps
        };
        setSelectedComponent(addedComponent);
      }, 100);
    };

    const handleDeleteCustomSection = (e: React.MouseEvent) => {
      e.stopPropagation();
      if (window.confirm(`Are you sure you want to delete "${componentType.name}"?`)) {
        deleteCustomSection(componentType.id);
      }
    };

    const Icon = componentType.icon;

    return (
      <div
        onClick={handleAddComponent}
        className="p-3 border rounded-lg cursor-pointer hover:bg-blue-50 hover:border-blue-300 transition-colors bg-white shadow-sm select-none group relative"
      >
        <div className="flex items-center space-x-3 mb-2">
          <div className="bg-blue-100 p-2 rounded group-hover:bg-blue-200 transition-colors">
            <Icon className="w-4 h-4 text-blue-600" />
          </div>
          <div className="flex-1">
            <div className="flex items-center space-x-2">
              <h3 className="font-medium text-gray-900 text-sm">{componentType.name}</h3>
              {componentType.isCustom && (
                <span className="text-xs bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full">
                  Custom
                </span>
              )}
            </div>
          </div>
          <div className="flex items-center space-x-1">
            {componentType.isCustom && (
              <button
                onClick={handleDeleteCustomSection}
                className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-red-100 rounded"
                title="Delete custom section"
              >
                <Trash2 className="w-3 h-3 text-red-600" />
              </button>
            )}
            <div className="opacity-0 group-hover:opacity-100 transition-opacity">
              <Plus className="w-4 h-4 text-blue-600" />
            </div>
          </div>
        </div>
        <p className="text-xs text-gray-600">{componentType.description}</p>
      </div>
    );
  };

  // Enhanced ComponentCategory that uses the new ComponentItem
  const ComponentCategory: React.FC<{
    title: string;
    components: any[];
    isExpanded: boolean;
    onToggle: () => void;
  }> = ({ title, components, isExpanded, onToggle }) => {
    return (
      <div className="mb-4">
        <button
          onClick={onToggle}
          className="w-full flex items-center justify-between p-3 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
        >
          <span className="font-medium text-gray-800">{title}</span>
          <div className={`transform transition-transform ${isExpanded ? 'rotate-180' : ''}`}>
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </div>
        </button>
        
        {isExpanded && (
          <div className="mt-2 space-y-2">
            {components.map((componentType) => (
              <ComponentItem
                key={componentType.id || componentType.type}
                componentType={componentType}
              />
            ))}
          </div>
        )}
      </div>
    );
  };
  return (
    <div className="h-full flex flex-col">
      <div className="p-4 border-b bg-gray-50">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Layers className="w-5 h-5 text-gray-600" />
            <h2 className="font-semibold text-gray-800">Components</h2>
          </div>
          <button
            onClick={() => setShowCustomSectionModal(true)}
            className="p-1.5 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
            title="Add Custom Section"
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>
        <p className="text-sm text-gray-600 mt-1">Click components to add them to your page</p>
      </div>
      
      <div className="flex-1 overflow-y-auto p-3 scrollbar-thin">
        <div className="space-y-1">
          <ComponentCategory
            title="Layout Sections"
            components={allSectionComponents}
            isExpanded={expandedCategories['Layout Sections']}
            onToggle={() => toggleCategory('Layout Sections')}
          />
          
          <ComponentCategory
            title="Content Widgets"
            components={WIDGET_COMPONENTS}
            isExpanded={expandedCategories['Content Widgets']}
            onToggle={() => toggleCategory('Content Widgets')}
          />
          
          <ComponentCategory
            title="Page Components"
            components={COMPONENT_TYPES}
            isExpanded={expandedCategories['Page Components']}
            onToggle={() => toggleCategory('Page Components')}
          />
        </div>
      </div>

      {showCustomSectionModal && (
        <CustomSectionModal
          onClose={() => setShowCustomSectionModal(false)}
          onSave={addCustomSection}
        />
      )}
    </div>
  );
};

// Custom Section Modal Component
interface CustomSectionModalProps {
  onClose: () => void;
  onSave: (section: any) => void;
}

const CustomSectionModal: React.FC<CustomSectionModalProps> = ({ onClose, onSave }) => {
  const [formData, setFormData] = React.useState({
    componentType: '',
    displayName: '',
    icon: 'Square',
    description: '',
    properties: [] as Array<{
      key: string;
      label: string;
      type: 'text' | 'number' | 'color' | 'select' | 'boolean' | 'array' | 'object';
      defaultValue: string;
      options?: string;
    }>
  });

  const availableIcons = [
    'Square', 'Layout', 'Type', 'Image', 'ShoppingCart', 'Mail', 'Layers', 
    'Plus', 'Play', 'Video', 'FileText', 'Grid', 'Columns', 'AlignLeft', 
    'ImageIcon', 'FormInput', 'Youtube', 'Camera'
  ];

  const propertyTypes = [
    { value: 'text', label: 'Text' },
    { value: 'number', label: 'Number' },
    { value: 'color', label: 'Color' },
    { value: 'select', label: 'Select' },
    { value: 'boolean', label: 'Boolean' },
    { value: 'array', label: 'Array' },
    { value: 'object', label: 'Object' }
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const addProperty = () => {
    setFormData(prev => ({
      ...prev,
      properties: [...prev.properties, {
        key: '',
        label: '',
        type: 'text',
        defaultValue: '',
        options: ''
      }]
    }));
  };

  const updateProperty = (index: number, field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      properties: prev.properties.map((prop, i) => 
        i === index ? { ...prop, [field]: value } : prop
      )
    }));
  };

  const removeProperty = (index: number) => {
    setFormData(prev => ({
      ...prev,
      properties: prev.properties.filter((_, i) => i !== index)
    }));
  };

  const handleSave = () => {
    if (!formData.componentType || !formData.displayName) {
      alert('Please fill in Component Type and Display Name');
      return;
    }

    // Build default props from properties
    const defaultProps: Record<string, any> = {
      displayName: formData.displayName,
      icon: formData.icon,
      description: formData.description
    };

    formData.properties.forEach(prop => {
      if (prop.key) {
        let value = prop.defaultValue;
        
        // Parse value based on type
        switch (prop.type) {
          case 'number':
            value = parseFloat(prop.defaultValue) || 0;
            break;
          case 'boolean':
            value = prop.defaultValue.toLowerCase() === 'true';
            break;
          case 'array':
            try {
              value = JSON.parse(prop.defaultValue || '[]');
            } catch {
              value = [];
            }
            break;
          case 'object':
            try {
              value = JSON.parse(prop.defaultValue || '{}');
            } catch {
              value = {};
            }
            break;
        }
        
        defaultProps[prop.key] = value;
      }
    });

    const newSection = {
      id: `custom-${Date.now()}`,
      type: formData.componentType,
      props: {
        displayName: formData.displayName,
        icon: formData.icon,
        description: formData.description,
        defaultProps,
        properties: formData.properties
      }
    };

    onSave(newSection);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
        <div className="flex items-center justify-between p-4 border-b">
          <h3 className="text-lg font-semibold">Add Custom Section</h3>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Component Type *
              </label>
              <input
                type="text"
                value={formData.componentType}
                onChange={(e) => handleInputChange('componentType', e.target.value)}
                placeholder="e.g., HeroSection"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Display Name *
              </label>
              <input
                type="text"
                value={formData.displayName}
                onChange={(e) => handleInputChange('displayName', e.target.value)}
                placeholder="e.g., Hero Section"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Icon
              </label>
              <select
                value={formData.icon}
                onChange={(e) => handleInputChange('icon', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                {availableIcons.map(icon => (
                  <option key={icon} value={icon}>{icon}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Description
              </label>
              <input
                type="text"
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                placeholder="Short description"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-medium text-gray-700">
                Properties
              </label>
              <button
                onClick={addProperty}
                className="flex items-center space-x-1 text-sm bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
              >
                <Plus className="w-3 h-3" />
                <span>Add Property</span>
              </button>
            </div>
            
            <div className="space-y-3 max-h-60 overflow-y-auto">
              {formData.properties.map((property, index) => (
                <div key={index} className="border rounded-lg p-3 bg-gray-50">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">Property {index + 1}</span>
                    <button
                      onClick={() => removeProperty(index)}
                      className="text-red-600 hover:text-red-800 p-1"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-2 mb-2">
                    <input
                      type="text"
                      value={property.key}
                      onChange={(e) => updateProperty(index, 'key', e.target.value)}
                      placeholder="Property Key"
                      className="px-2 py-1 text-sm border rounded"
                    />
                    <input
                      type="text"
                      value={property.label}
                      onChange={(e) => updateProperty(index, 'label', e.target.value)}
                      placeholder="Label"
                      className="px-2 py-1 text-sm border rounded"
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-2">
                    <select
                      value={property.type}
                      onChange={(e) => updateProperty(index, 'type', e.target.value)}
                      className="px-2 py-1 text-sm border rounded"
                    >
                      {propertyTypes.map(type => (
                        <option key={type.value} value={type.value}>{type.label}</option>
                      ))}
                    </select>
                    <input
                      type="text"
                      value={property.defaultValue}
                      onChange={(e) => updateProperty(index, 'defaultValue', e.target.value)}
                      placeholder="Default Value"
                      className="px-2 py-1 text-sm border rounded"
                    />
                  </div>
                  
                  {property.type === 'select' && (
                    <input
                      type="text"
                      value={property.options || ''}
                      onChange={(e) => updateProperty(index, 'options', e.target.value)}
                      placeholder="Options (comma-separated)"
                      className="w-full px-2 py-1 text-sm border rounded mt-2"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex justify-end space-x-3 p-4 border-t">
          <button
            onClick={onClose}
            className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Save Section
          </button>
        </div>
      </div>
    </div>
  );
};

export default ComponentPalette;