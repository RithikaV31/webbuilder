import React, { createContext, useContext, useState, useEffect } from 'react'
export interface ComponentData {
  id: string
  type: string
  props: Record<string, any>
  style?: Record<string, any>
  children?: ComponentData[]
}
export interface PageData {
  id: string
  name: string
  slug: string
  components: ComponentData[]
  isPublished: boolean
}
interface BuilderContextType {
  pages: PageData[]
  currentPage: PageData | null
  selectedComponent: ComponentData | null
  globalHeader: ComponentData
  customSections: ComponentData[]
  setGlobalHeader: (component: ComponentData) => void
  addCustomSection: (section: ComponentData) => void
  deleteCustomSection: (sectionId: string) => void
  setCurrentPage: (page: PageData) => void
  setSelectedComponent: (component: ComponentData | null) => void
  addPage: (page: Omit<PageData, 'id'>) => void
  updatePage: (pageId: string, updates: Partial<PageData>) => void
  deletePage: (pageId: string) => void
  addComponent: (component: Omit<ComponentData, 'id'>) => void
  updateComponent: (
    componentId: string,
    updates: Partial<ComponentData>
  ) => void
  deleteComponent: (componentId: string) => void
  saveToStorage: () => void
  loadFromStorage: () => void
}
const BuilderContext = createContext<BuilderContextType | undefined>(undefined)
export const useBuilder = () => {
  const context = useContext(BuilderContext)
  if (!context) {
    throw new Error('useBuilder must be used within a BuilderProvider')
  }
  return context
}
const INITIAL_PAGES: PageData[] = [
  {
    id: 'home',
    name: 'Home',
    slug: '/',
    isPublished: true,
    components: [
      {
        id: 'hero-1',
        type: 'Hero',
        props: {
          title: 'Build Amazing Websites',
          description:
            'Create stunning, professional websites with our intuitive drag-and-drop builder',
          backgroundImage:
            'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1200',
          buttonText: 'Get Started',
          buttonLink: '/about',
          buttonStyle: 'primary',
          textAlignment: 'center',
          overlay: true,
        },
      },
      {
        id: 'footer-1',
        type: 'Footer',
        props: {
          companyInfo: {
            name: 'WebBuilder Pro',
            logo: 'https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&w=200',
            description:
              'We create amazing digital experiences for businesses worldwide.',
            address: '123 Business Street, City, State 12345',
            phone: '+1 (555) 123-4567',
            email: 'contact@company.com',
          },
          quickLinks: [
            { label: 'Home', href: '/' },
            { label: 'About', href: '/about' },
            { label: 'Products', href: '/products' },
            { label: 'Facilitation', href: '/facilitation' },
            { label: 'Our Team', href: '/team' },
            { label: 'Standards', href: '/standards' },
            { label: 'Gallery', href: '/gallery' },
            { label: 'Clients', href: '/clients' },
            { label: 'Contact', href: '/contact' },
            { label: 'Privacy Policy', href: '/privacy' },
          ],
          socialMedia: {
            facebook: 'https://facebook.com',
            twitter: 'https://twitter.com',
            instagram: 'https://instagram.com',
            linkedin: 'https://linkedin.com',
            youtube: 'https://youtube.com',
          },
          newsletterTitle: 'Subscribe to our newsletter',
          backgroundColor: 'bg-gray-900',
        },
      },
    ],
  },
  {
    id: 'about',
    name: 'About Us',
    slug: '/about',
    isPublished: true,
    components: [
      {
        id: 'about-hero',
        type: 'Hero',
        props: {
          title: 'About WebBuilder Pro',
          description: 'Empowering businesses to create stunning websites with our intuitive platform',
          backgroundImage: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=1200',
          buttonText: 'Contact Us',
          buttonLink: '/contact',
          buttonStyle: 'primary',
          textAlignment: 'center',
          overlay: true,
        },
      },
      {
        id: 'about-content',
        type: 'TextContent',
        props: {
          title: 'Our Mission',
          content: 'WebBuilder Pro is dedicated to democratizing web design. We believe that everyone should have the power to create beautiful, functional websites without needing to code. Our platform combines ease of use with professional-grade features, enabling businesses of all sizes to establish a strong online presence.',
          image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=600',
          linkLabel: 'Learn More',
          linkUrl: '/contact',
          linkTarget: '_self'
        },
      },
    ],
  },
  {
    id: 'products',
    name: 'Products',
    slug: '/products',
    isPublished: true,
    components: [
      {
        id: 'products-hero',
        type: 'Hero',
        props: {
          title: 'Our Products & Services',
          description: 'Comprehensive website building solutions for every need',
          backgroundImage: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=1200',
          buttonText: 'Get Started',
          buttonLink: '/contact',
          buttonStyle: 'primary',
          textAlignment: 'center',
          overlay: true,
        },
      },
      {
        id: 'products-grid',
        type: 'ProductGrid',
        props: {
          title: 'Featured Products',
          products: [
            {
              id: '1',
              title: 'Website Builder Pro',
              price: 99,
              originalPrice: 149,
              image:
                'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=400',
              category: 'Software',
              description: 'Professional website building tool with advanced features',
            },
            {
              id: '2',
              title: 'Design Templates Pack',
              price: 49,
              originalPrice: 79,
              image:
                'https://images.pexels.com/photos/196645/pexels-photo-196645.jpeg?auto=compress&cs=tinysrgb&w=400',
              category: 'Templates',
              description: 'Beautiful pre-made templates for any industry',
            },
            {
              id: '3',
              title: 'E-commerce Suite',
              price: 199,
              originalPrice: 299,
              image: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=400',
              category: 'E-commerce',
              description: 'Complete online store solution with payment integration',
            },
          ],
        },
      },
    ],
  },
  {
    id: 'facilitation',
    name: 'Facilitation',
    slug: '/facilitation',
    isPublished: true,
    components: [
      {
        id: 'facilitation-hero',
        type: 'Hero',
        props: {
          title: 'Expert Facilitation Services',
          description: 'Get personalized guidance to maximize your WebBuilder Pro experience',
          backgroundImage: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1200',
          buttonText: 'Book Consultation',
          buttonLink: '/contact',
          buttonStyle: 'primary',
          textAlignment: 'center',
          overlay: true,
        },
      },
      {
        id: 'facilitation-content',
        type: 'TextContent',
        props: {
          title: 'Professional Guidance',
          content: 'Our facilitation services provide you with expert guidance throughout your website building journey. From initial planning to launch and beyond, our team ensures you get the most out of WebBuilder Pro.',
          image: 'https://images.pexels.com/photos/3184639/pexels-photo-3184639.jpeg?auto=compress&cs=tinysrgb&w=600',
          linkLabel: 'Contact Us',
          linkUrl: '/contact',
          linkTarget: '_self'
        },
      },
    ],
  },
  {
    id: 'team',
    name: 'Our Team',
    slug: '/team',
    isPublished: true,
    components: [
      {
        id: 'team-hero',
        type: 'Hero',
        props: {
          title: 'Meet Our Team',
          description: 'The talented individuals behind WebBuilder Pro',
          backgroundImage: 'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=1200',
          buttonText: 'Join Our Team',
          buttonLink: '/contact',
          buttonStyle: 'primary',
          textAlignment: 'center',
          overlay: true,
        },
      },
      {
        id: 'team-content',
        type: 'TextContent',
        props: {
          title: 'Passionate Professionals',
          content: 'Our diverse team brings together expertise in web design, development, user experience, and customer success. We are united by our passion for creating exceptional website building experiences.',
          image: 'https://images.pexels.com/photos/3184357/pexels-photo-3184357.jpeg?auto=compress&cs=tinysrgb&w=600',
          linkLabel: 'Contact Us',
          linkUrl: '/contact',
          linkTarget: '_self'
        },
      },
    ],
  },
  {
    id: 'standards',
    name: 'Standards',
    slug: '/standards',
    isPublished: true,
    components: [
      {
        id: 'standards-hero',
        type: 'Hero',
        props: {
          title: 'Our Standards',
          description: 'Committed to excellence in every aspect of web development',
          backgroundImage: 'https://images.pexels.com/photos/3184454/pexels-photo-3184454.jpeg?auto=compress&cs=tinysrgb&w=1200',
          buttonText: 'Learn More',
          buttonLink: '/contact',
          buttonStyle: 'primary',
          textAlignment: 'center',
          overlay: true,
        },
      },
      {
        id: 'standards-content',
        type: 'TextContent',
        props: {
          title: 'Quality Assurance',
          content: 'We maintain the highest standards in web development, security, and customer service. Every website built with WebBuilder Pro meets industry best practices and compliance requirements.',
          image: 'https://images.pexels.com/photos/3184432/pexels-photo-3184432.jpeg?auto=compress&cs=tinysrgb&w=600',
          linkLabel: 'Contact Us',
          linkUrl: '/contact',
          linkTarget: '_self'
        },
      },
    ],
  },
  {
    id: 'gallery',
    name: 'Gallery',
    slug: '/gallery',
    isPublished: true,
    components: [
      {
        id: 'gallery-hero',
        type: 'Hero',
        props: {
          title: 'Website Gallery',
          description: 'Explore stunning websites created with WebBuilder Pro',
          backgroundImage: 'https://images.pexels.com/photos/3184306/pexels-photo-3184306.jpeg?auto=compress&cs=tinysrgb&w=1200',
          buttonText: 'Start Building',
          buttonLink: '/contact',
          buttonStyle: 'primary',
          textAlignment: 'center',
          overlay: true,
        },
      },
      {
        id: 'gallery-content',
        type: 'TextContent',
        props: {
          title: 'Showcase of Excellence',
          content: 'Browse through our curated collection of websites built using WebBuilder Pro. From small business sites to large e-commerce platforms, see what\'s possible with our platform.',
          image: 'https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=600',
          linkLabel: 'View Gallery',
          linkUrl: '/contact',
          linkTarget: '_self'
        },
      },
    ],
  },
  {
    id: 'clients',
    name: 'Clients',
    slug: '/clients',
    isPublished: true,
    components: [
      {
        id: 'clients-hero',
        type: 'Hero',
        props: {
          title: 'Our Valued Clients',
          description: 'Trusted by thousands of businesses worldwide',
          backgroundImage: 'https://images.pexels.com/photos/3184317/pexels-photo-3184317.jpeg?auto=compress&cs=tinysrgb&w=1200',
          buttonText: 'Become a Client',
          buttonLink: '/contact',
          buttonStyle: 'primary',
          textAlignment: 'center',
          overlay: true,
        },
      },
      {
        id: 'clients-content',
        type: 'TextContent',
        props: {
          title: 'Success Stories',
          content: 'We\'re proud to serve businesses of all sizes, from startups to Fortune 500 companies. Our clients trust WebBuilder Pro to power their online presence and drive their digital success.',
          image: 'https://images.pexels.com/photos/3184394/pexels-photo-3184394.jpeg?auto=compress&cs=tinysrgb&w=600',
          linkLabel: 'Contact Us',
          linkUrl: '/contact',
          linkTarget: '_self'
        },
      },
    ],
  },
  {
    id: 'contact',
    name: 'Contact',
    slug: '/contact',
    isPublished: true,
    components: [
      {
        id: 'contact-hero',
        type: 'Hero',
        props: {
          title: 'Get In Touch',
          description: 'Ready to start building your dream website? Contact us today!',
          backgroundImage: 'https://images.pexels.com/photos/3184287/pexels-photo-3184287.jpeg?auto=compress&cs=tinysrgb&w=1200',
          buttonText: 'Contact Now',
          buttonLink: '#contact-form',
          buttonStyle: 'primary',
          textAlignment: 'center',
          overlay: true,
        },
      },
      {
        id: 'contact-form',
        type: 'ContactForm',
        props: {
          title: 'Get In Touch',
          address: '123 Business Street, City, State 12345',
          phone: '+1 (555) 123-4567',
          email: 'contact@company.com',
          whatsapp: '+1234567890',
          mapUrl:
            'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3024.216285866837!2d-74.00597368459625!3d40.71278097932681!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25a316c3b2d07%3A0x6c7c8b1b8c8c8b1b!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2sus!4v1635959600000!5v1635959600000',
        },
      },
    ],
  },
]

export const BuilderProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [pages, setPages] = useState<PageData[]>(INITIAL_PAGES)
  const [currentPage, setCurrentPage] = useState<PageData | null>(null)
  const [selectedComponent, setSelectedComponent] =
    useState<ComponentData | null>(null)
  const [customSections, setCustomSections] = useState<ComponentData[]>([])

  const [globalHeader, setGlobalHeader] = useState<ComponentData>({
    id: 'global-header',
    type: 'Header',
    props: {
      title: 'WebBuilder Pro',
      subtitle: 'Professional Website Builder',
      logo: 'https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&w=200',
      navigation: [
        { label: 'Home', href: '/' },
        { label: 'About', href: '/about' },
        { label: 'Products', href: '/products' },
        { label: 'Facilitation', href: '/facilitation' },
        { label: 'Our Team', href: '/team' },
        { label: 'Standards', href: '/standards' },
        { label: 'Gallery', href: '/gallery' },
        { label: 'Clients', href: '/clients' },
        { label: 'Contact', href: '/contact' },
      ],
      socialMedia: {
        facebook: 'https://facebook.com',
        twitter: 'https://twitter.com',
        instagram: 'https://instagram.com',
        linkedin: 'https://linkedin.com',
      },
      sticky: true,
      backgroundColor: 'bg-white',
    },
  })

  useEffect(() => {
    loadFromStorage()
  }, [])

  const saveToStorage = () => {
    const data = {
      pages,
      globalHeader,
      customSections,
    }
    localStorage.setItem('builderData', JSON.stringify(data))
  }

  const loadFromStorage = () => {
    const saved = localStorage.getItem('builderData')
    if (saved) {
      try {
        const parsed = JSON.parse(saved)
        if (parsed.pages) setPages(parsed.pages)
        if (parsed.globalHeader) setGlobalHeader(parsed.globalHeader)
        if (parsed.customSections) setCustomSections(parsed.customSections)
      } catch (error) {
        console.error('Failed to load from storage:', error)
      }
    }
  }

  const addCustomSection = (section: ComponentData) => {
    setCustomSections(prev => [...prev, section])
    
    // Auto-save after adding a custom section
    setTimeout(() => {
      saveToStorage()
    }, 100)
  }

  const deleteCustomSection = (sectionId: string) => {
    setCustomSections(prev => prev.filter(section => section.id !== sectionId))
    
    // Auto-save after deleting a custom section
    setTimeout(() => {
      saveToStorage()
    }, 100)
  }

  const addPage = (pageData: Omit<PageData, 'id'>) => {
    const newPage: PageData = {
      ...pageData,
      id: Date.now().toString(),
    }
    setPages((prev) => [...prev, newPage])
    
    // Auto-save after adding a page
    setTimeout(() => {
      saveToStorage()
    }, 100)
  }

  const updatePage = (pageId: string, updates: Partial<PageData>) => {
    setPages((prev) =>
      prev.map((page) => (page.id === pageId ? { ...page, ...updates } : page))
    )

    if (currentPage?.id === pageId) {
      setCurrentPage((prev) => (prev ? { ...prev, ...updates } : null))
    }
    
    // Auto-save after updating a page
    setTimeout(() => {
      saveToStorage()
    }, 100)
  }

  const deletePage = (pageId: string) => {
    setPages((prev) => prev.filter((page) => page.id !== pageId))
    if (currentPage?.id === pageId) {
      setCurrentPage(null)
    }
    
    // Auto-save after deleting a page
    setTimeout(() => {
      saveToStorage()
    }, 100)
  }

  const addComponent = (componentData: Omit<ComponentData, 'id'>) => {
    if (!currentPage) return

    const newComponent: ComponentData = {
      ...componentData,
      id: Date.now().toString(),
    }

    const updatedComponents = [...currentPage.components, newComponent]
    updatePage(currentPage.id, { components: updatedComponents })

    setCurrentPage((prev) =>
      prev ? { ...prev, components: updatedComponents } : null
    )
  }

  const updateComponent = (
    componentId: string,
    updates: Partial<ComponentData>
  ) => {
    if (componentId === 'global-header') {
      setGlobalHeader((prev) => ({
        ...prev,
        ...updates,
        props: {
          ...prev.props,
          ...(updates.props || {}),
        },
      }))

      if (selectedComponent?.id === 'global-header') {
        setSelectedComponent((prev) =>
          prev
            ? {
                ...prev,
                ...updates,
                props: {
                  ...prev.props,
                  ...(updates.props || {}),
                },
              }
            : null
        )
      }
      return
    }

    if (!currentPage) return

    const updatedComponents = currentPage.components.map((comp) => {
      if (comp.id !== componentId) return comp

      return {
        ...comp,
        ...updates,
        props: {
          ...comp.props,
          ...(updates.props || {}),
        },
        style: {
          ...comp.style,
          ...(updates.style || {}),
        },
        children: updates.children ?? comp.children,
      }
    })

    updatePage(currentPage.id, { components: updatedComponents })

    if (selectedComponent?.id === componentId) {
      setSelectedComponent((prev) =>
        prev
          ? {
              ...prev,
              ...updates,
              props: {
                ...prev.props,
                ...(updates.props || {}),
              },
              style: {
                ...prev.style,
                ...(updates.style || {}),
              },
              children: updates.children ?? prev.children,
            }
          : null
      )
    }
    
    // Auto-save after updating a component
    setTimeout(() => {
      saveToStorage()
    }, 100)
  }

  const deleteComponent = (componentId: string) => {
    if (!currentPage) return

    const updatedComponents = currentPage.components.filter(
      (comp) => comp.id !== componentId
    )
    updatePage(currentPage.id, { components: updatedComponents })

    if (selectedComponent?.id === componentId) {
      setSelectedComponent(null)
    }
    
    // Auto-save after deleting a component
    setTimeout(() => {
      saveToStorage()
    }, 100)
  }

  const value = {
    pages,
    currentPage,
    selectedComponent,
    globalHeader,
    customSections,
    setGlobalHeader,
    addCustomSection,
    deleteCustomSection,
    setCurrentPage,
    setSelectedComponent,
    addPage,
    updatePage,
    deletePage,
    addComponent,
    updateComponent,
    deleteComponent,
    saveToStorage,
    loadFromStorage,
  }

  return (
    <BuilderContext.Provider value={value}>{children}</BuilderContext.Provider>
  )
}