import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { useAnalytics } from "../contexts/AnalyticsContext";
import { useBuilder } from "../contexts/BuilderContext";
import { renderComponent } from "./builder/BuilderComponents";
import { Globe, ExternalLink, LogOut, User, Phone, Mail, MapPin, ShoppingCart, Menu, X, Code, Palette, Layers, Zap, Shield, Users, Image, Handshake, MessageCircle, Star, Settings, Home } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const UserView: React.FC = () => {
  const { user, logout } = useAuth();
  const { trackVisit } = useAnalytics();
  const { pages, globalHeader } = useBuilder();
  const publishedPages = pages.filter((page) => page.isPublished);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const navigate = useNavigate();

  // Track page visits
  React.useEffect(() => {
    const currentPath = window.location.pathname;
    const pageName = currentPath === '/' ? 'home' : currentPath.replace('/', '');
    trackVisit(pageName);
  }, [window.location.pathname, trackVisit]);

  // Helper functions for icons (moved before useMemo to fix initialization error)
  const getIconForPage = (href: string) => {
    const iconMap: Record<string, string> = {
      '/': '🏠',
      '/home': '🏠',
      '/about': 'ℹ️',
      '/products': '📦',
      '/services': '⚙️',
      '/facilitation': '⚙️',
      '/team': '👥',
      '/standards': '⭐',
      '/gallery': '🖼️',
      '/clients': '🤝',
      '/contact': '📞',
    };
    return iconMap[href] || '📄';
  };

  const getLucideIconForPage = (href: string) => {
    const iconMap: Record<string, any> = {
      '/': Home,
      '/home': Home,
      '/about': Users,
      '/products': Layers,
      '/services': Zap,
      '/facilitation': Zap,
      '/team': Users,
      '/standards': Shield,
      '/gallery': Image,
      '/clients': Handshake,
      '/contact': MessageCircle,
    };
    return iconMap[href] || Globe;
  };

  // Get navigation items from global header or use defaults
  const navigationItems = React.useMemo(() => {
    if (globalHeader && globalHeader.props.navigation) {
      return globalHeader.props.navigation.map((item: any) => ({
        name: item.label,
        slug: item.href === '/' ? 'home' : item.href.replace('/', ''),
        icon: getIconForPage(item.href),
        lucideIcon: getLucideIconForPage(item.href)
      }));
    }
    
    // Fallback to default navigation
    return [
      { name: "Home", slug: "home", icon: "🏠", lucideIcon: Home },
      { name: "About us", slug: "about", icon: "ℹ️", lucideIcon: Users },
      { name: "Products", slug: "products", icon: "📦", lucideIcon: Layers },
      { name: "Facilitation", slug: "facilitation", icon: "⚙️", lucideIcon: Zap },
      { name: "Our Team", slug: "team", icon: "👥", lucideIcon: Users },
      { name: "Standards", slug: "standards", icon: "⭐", lucideIcon: Shield },
      { name: "Gallery", slug: "gallery", icon: "🖼️", lucideIcon: Image },
      { name: "Clients", slug: "clients", icon: "🤝", lucideIcon: Handshake },
      { name: "Contact us", slug: "contact", icon: "📞", lucideIcon: MessageCircle },
    ];
  }, [globalHeader]);

  const contactInfo = {
    phone: "+1-234-567-8900",
    email: "info@websitebuilder.com",
    address: "123 Tech Street, Digital City, DC 12345",
    whatsapp: "+1-234-567-8901"
  };

  const scrollToSection = (sectionId: string) => {
    // Convert section ID to proper slug
    const targetSlug = sectionId === 'home' ? '/' : `/${sectionId}`;
    
    // Check if it's a published page
    const page = publishedPages.find(p => p.slug === targetSlug);
    if (page) {
      navigate(page.slug);
    } else {
      // Navigate to the URL anyway (will show default content)
      navigate(targetSlug);
    }
    setIsMenuOpen(false);
  };

  const Navbar: React.FC = () => {
    const headerTitle = globalHeader?.props?.title || 'WebBuilder Pro';
    const headerLogo = globalHeader?.props?.logo;
    
    return (
      <nav className="bg-white shadow-lg border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              {headerLogo ? (
                <img src={headerLogo} alt="Logo" className="h-10 w-10 rounded-full object-cover" />
              ) : (
                <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-2 rounded-lg">
                  <Code className="w-6 h-6" />
                </div>
              )}
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {headerTitle}
              </span>
            </div>

            <div className="hidden md:flex items-center space-x-1">
              {navigationItems.map((item) => (
                <button
                  key={item.slug}
                  onClick={() => scrollToSection(item.slug)}
                  className={`px-3 py-2 text-sm font-medium transition-colors flex items-center space-x-1 rounded-md ${
                    activeSection === item.slug 
                      ? 'text-blue-600 bg-blue-50' 
                      : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'
                  }`}
                >
                  <span>{item.icon}</span>
                  <span>{item.name}</span>
                </button>
              ))}
            </div>

            <div className="flex items-center space-x-4">
              <button className="p-2 text-gray-600 hover:text-blue-600 transition-colors">
                <ShoppingCart className="w-5 h-5" />
              </button>

              {user ? (
                <div className="flex items-center space-x-3">
                  <div className="flex items-center space-x-2">
                    <div className="bg-blue-100 w-8 h-8 rounded-full flex items-center justify-center">
                      <User className="w-4 h-4 text-blue-600" />
                    </div>
                    <span className="text-sm text-gray-700 hidden sm:block">{user.name}</span>
                  </div>
                  <button
                    onClick={logout}
                    className="flex items-center space-x-2 px-3 py-2 text-sm bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    <span className="hidden sm:block">Logout</span>
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => navigate("/login")}
                  className="flex items-center space-x-2 px-4 py-2 text-sm bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-lg hover:from-green-700 hover:to-blue-700 transition-all"
                >
                  <User className="w-4 h-4" />
                  <span>Login</span>
                </button>
              )}

              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden p-2 text-gray-600 hover:text-blue-600"
              >
                {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {isMenuOpen && (
            <div className="md:hidden border-t py-2">
              {navigationItems.map((item) => (
                <button
                  key={item.slug}
                  onClick={() => scrollToSection(item.slug)}
                  className="w-full text-left block px-3 py-2 text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 transition-colors flex items-center space-x-2"
                >
                  <span>{item.icon}</span>
                  <span>{item.name}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>
    );
  };

  const ContentSection: React.FC<{ id: string; title: string; children: React.ReactNode; className?: string }> = ({ 
    id, 
    title, 
    children, 
    className = "" 
  }) => {
    return (
      <section id={id} className={`py-16 ${className}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
            {title}
          </h2>
          {children}
        </div>
      </section>
    );
  };


  const PageRenderer: React.FC<{ pageSlug: string }> = ({ pageSlug }) => {
    // Find the page by matching the slug
    const page = publishedPages.find((p) => {
      // Handle both exact matches and normalized slug matches
      return p.slug === pageSlug || 
             (pageSlug === '/' && p.slug === '/') ||
             (pageSlug !== '/' && p.slug === pageSlug);
    });

    if (!page) {
      // Check if this is a page that exists but isn't published
      const unpublishedPage = pages.find((p) => p.slug === pageSlug);
      
      if (unpublishedPage) {
        // Show unpublished page content if user is admin
        if (user?.email === 'admin@builder.com') {
          return (
            <div className="min-h-screen bg-white flex flex-col">
              <div className="bg-yellow-100 border-b border-yellow-200 px-4 py-2">
                <p className="text-yellow-800 text-sm text-center">
                  ⚠️ This page is unpublished and only visible to admins
                </p>
              </div>
              <main className="flex-1">
                {unpublishedPage.components.map(component => renderComponent(component))}
              </main>
              <footer className="bg-gray-900 text-white py-4 border-t border-gray-800">
                <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
                  <p className="text-sm text-gray-400">© 2024 Website Builder Pro. All rights reserved.</p>
                  <div className="flex items-center space-x-4">
                    {user ? (
                      <div className="flex items-center space-x-3">
                        <div className="flex items-center space-x-2">
                          <div className="bg-blue-600 w-7 h-7 rounded-full flex items-center justify-center">
                            <User className="w-4 h-4" />
                          </div>
                          <span className="text-sm">{user.name}</span>
                        </div>
                        <button
                          onClick={logout}
                          className="flex items-center space-x-2 px-3 py-1.5 text-sm bg-red-600 rounded-lg hover:bg-red-700 transition-colors"
                        >
                          <LogOut className="w-3 h-3" />
                          <span>Logout</span>
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => navigate("/login")}
                        className="flex items-center space-x-2 px-4 py-2 text-sm bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        <User className="w-4 h-4" />
                        <span>Login</span>
                      </button>
                    )}
                  </div>
                </div>
              </footer>
            </div>
          );
        } else {
          // Show "page not found" for regular users
          return (
            <div className="min-h-screen flex flex-col bg-gray-50">
              <main className="flex-1">
                {getDefaultPageContent(pageSlug)}
              </main>
              <footer className="bg-gray-900 text-white py-4 border-t border-gray-800">
                <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
                  <p className="text-sm text-gray-400">© 2024 Website Builder Pro. All rights reserved.</p>
                  <div className="flex items-center space-x-4">
                    {user ? (
                      <div className="flex items-center space-x-3">
                        <div className="flex items-center space-x-2">
                          <div className="bg-blue-600 w-7 h-7 rounded-full flex items-center justify-center">
                            <User className="w-4 h-4" />
                          </div>
                          <span className="text-sm">{user.name}</span>
                        </div>
                        <button
                          onClick={logout}
                          className="flex items-center space-x-2 px-3 py-1.5 text-sm bg-red-600 rounded-lg hover:bg-red-700 transition-colors"
                        >
                          <LogOut className="w-3 h-3" />
                          <span>Logout</span>
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => navigate("/login")}
                        className="flex items-center space-x-2 px-4 py-2 text-sm bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        <User className="w-4 h-4" />
                        <span>Login</span>
                      </button>
                    )}
                  </div>
                </div>
              </footer>
            </div>
          );
        }
      }
      
      // Page doesn't exist at all, show default content
      return (
        <div className="min-h-screen flex flex-col bg-gray-50">
          <main className="flex-1">
            {getDefaultPageContent(pageSlug)}
          </main>
          <footer className="bg-gray-900 text-white py-4 border-t border-gray-800">
            <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
              <p className="text-sm text-gray-400">© 2024 Website Builder Pro. All rights reserved.</p>
              <div className="flex items-center space-x-4">
                {user ? (
                  <div className="flex items-center space-x-3">
                    <div className="flex items-center space-x-2">
                      <div className="bg-blue-600 w-7 h-7 rounded-full flex items-center justify-center">
                        <User className="w-4 h-4" />
                      </div>
                      <span className="text-sm">{user.name}</span>
                    </div>
                    <button
                      onClick={logout}
                      className="flex items-center space-x-2 px-3 py-1.5 text-sm bg-red-600 rounded-lg hover:bg-red-700 transition-colors"
                    >
                      <LogOut className="w-3 h-3" />
                      <span>Logout</span>
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => navigate("/login")}
                    className="flex items-center space-x-2 px-4 py-2 text-sm bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <User className="w-4 h-4" />
                    <span>Login</span>
                  </button>
                )}
              </div>
            </div>
          </footer>
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-white flex flex-col">
        <main className="flex-1">
          {page.components.map(component => renderComponent(component))}
        </main>
        <footer className="bg-gray-900 text-white py-4 border-t border-gray-800">
          <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
            <p className="text-sm text-gray-400">© 2024 Website Builder Pro. All rights reserved.</p>
            <div className="flex items-center space-x-4">
              {user ? (
                <div className="flex items-center space-x-3">
                  <div className="flex items-center space-x-2">
                    <div className="bg-blue-600 w-7 h-7 rounded-full flex items-center justify-center">
                      <User className="w-4 h-4" />
                    </div>
                    <span className="text-sm">{user.name}</span>
                  </div>
                  <button
                    onClick={logout}
                    className="flex items-center space-x-2 px-3 py-1.5 text-sm bg-red-600 rounded-lg hover:bg-red-700 transition-colors"
                  >
                    <LogOut className="w-3 h-3" />
                    <span>Logout</span>
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => navigate("/login")}
                  className="flex items-center space-x-2 px-4 py-2 text-sm bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <User className="w-4 h-4" />
                  <span>Login</span>
                </button>
              )}
            </div>
          </div>
        </footer>
      </div>
    );
  };

  const getDefaultPageContent = (slug: string) => {
    const pageInfo = {
      '/about': {
        title: 'About WebBuilder Pro',
        content: 'WebBuilder Pro is a cutting-edge website building platform that empowers businesses and individuals to create stunning, professional websites without any coding knowledge. Our intuitive drag-and-drop interface, combined with powerful customization options, makes website creation accessible to everyone.',
        features: [
          'Drag & Drop Interface',
          'Professional Templates',
          'Mobile Responsive Design',
          'SEO Optimization',
          'E-commerce Integration',
          '24/7 Customer Support'
        ]
      },
      '/products': {
        title: 'Our Products & Services',
        content: 'Discover our comprehensive suite of website building tools and services designed to help you create the perfect online presence for your business.',
        features: [
          'Website Builder Pro - Advanced drag & drop editor',
          'Template Library - 500+ professional templates',
          'E-commerce Suite - Complete online store solution',
          'SEO Tools - Boost your search rankings',
          'Analytics Dashboard - Track your website performance',
          'Custom Domain & Hosting - Professional web presence'
        ]
      },
      '/facilitation': {
        title: 'Facilitation Services',
        content: 'Our expert facilitation services help you get the most out of WebBuilder Pro. From initial setup to advanced customization, our team is here to guide you every step of the way.',
        features: [
          'One-on-One Training Sessions',
          'Website Setup Assistance',
          'Custom Design Consultation',
          'Content Strategy Planning',
          'Technical Support',
          'Performance Optimization'
        ]
      },
      '/team': {
        title: 'Our Team',
        content: 'Meet the talented individuals behind WebBuilder Pro. Our diverse team of designers, developers, and customer success specialists work together to deliver exceptional website building experiences.',
        features: [
          'Expert Web Designers',
          'Full-Stack Developers',
          'UX/UI Specialists',
          'Customer Success Managers',
          'SEO Consultants',
          'Technical Support Engineers'
        ]
      },
      '/standards': {
        title: 'Our Standards',
        content: 'At WebBuilder Pro, we maintain the highest standards in web development, security, and customer service. Our commitment to excellence ensures that every website built with our platform meets industry best practices.',
        features: [
          'W3C Compliant Code',
          'SSL Security Certificates',
          'GDPR Compliance',
          'Mobile-First Design',
          'Fast Loading Times',
          '99.9% Uptime Guarantee'
        ]
      },
      '/gallery': {
        title: 'Website Gallery',
        content: 'Explore our showcase of stunning websites created with WebBuilder Pro. From small business sites to large e-commerce platforms, see what\'s possible with our platform.',
        features: [
          'Business Websites',
          'E-commerce Stores',
          'Portfolio Sites',
          'Blog Platforms',
          'Landing Pages',
          'Corporate Websites'
        ]
      },
      '/clients': {
        title: 'Our Clients',
        content: 'We\'re proud to serve thousands of businesses worldwide, from startups to Fortune 500 companies. Our clients trust WebBuilder Pro to power their online presence.',
        features: [
          'Small & Medium Businesses',
          'E-commerce Companies',
          'Creative Agencies',
          'Non-Profit Organizations', 
          'Educational Institutions',
          'Enterprise Corporations'
        ]
      }
      // '/login':{
      //   return(
      //           <div className="flex items-center space-x-4">
      //         {user ? (
      //           <div className="flex items-center space-x-3">
      //             <div className="flex items-center space-x-2">
      //               <div className="bg-blue-600 w-7 h-7 rounded-full flex items-center justify-center">
      //                 <User className="w-4 h-4" />
      //               </div>
      //               <span className="text-sm">{user.name}</span>
      //             </div>
      //             <button
      //               onClick={logout}
      //               className="flex items-center space-x-2 px-3 py-1.5 text-sm bg-red-600 rounded-lg hover:bg-red-700 transition-colors"
      //             >
      //               <LogOut className="w-3 h-3" />
      //               <span>Logout</span>
      //             </button>
      //           </div>
      //         ) : (
      //           <button
      //             onClick={() => navigate("/login")}
      //             className="flex items-center space-x-2 px-4 py-2 text-sm bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
      //           >
      //             <User className="w-4 h-4" />
      //             <span>Login</span>
      //           </button>
      //         )}
      //       </div>
      //   )
      // }

      
    };

    const info = pageInfo[slug] || {
      title: 'Page Not Found',
      content: 'This page is currently under construction.',
      features: []
    };

    return (
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">{info.title}</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">{info.content}</p>
          </div>
          
          {info.features.length > 0 && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
              {info.features.map((feature, index) => (
                <div key={index} className="bg-white p-6 rounded-lg shadow-lg border border-gray-200">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="bg-blue-100 p-2 rounded-lg">
                      <Star className="w-5 h-5 text-blue-600" />
                    </div>
                    <h3 className="font-semibold text-gray-900">{feature.split(' - ')[0]}</h3>
                  </div>
                  {feature.includes(' - ') && (
                    <p className="text-gray-600 text-sm">{feature.split(' - ')[1]}</p>
                  )}
                </div>
              ))}
            </div>
          )}
          
          <div className="text-center mt-12">
            <button
              onClick={() => navigate('/')}
              className="inline-flex items-center space-x-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              <span>Back to Home</span>
              <ExternalLink className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    );
  };

  if (publishedPages.length === 0) {
    return (
      <div className="min-h-screen flex flex-col bg-gray-50">
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <Globe className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-gray-900 mb-2">No Pages Published</h1>
            <p className="text-gray-600">
              There are no published pages available at the moment.
            </p>
          </div>
        </div>
        <footer className="bg-gray-900 text-white py-4 border-t border-gray-800">
          <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
            <p className="text-sm text-gray-400">© 2024 Website Builder Pro. All rights reserved.</p>
            <div className="flex items-center space-x-4">
              {user ? (
                <div className="flex items-center space-x-3">
                  <div className="flex items-center space-x-2">
                    <div className="bg-blue-600 w-7 h-7 rounded-full flex items-center justify-center">
                      <User className="w-4 h-4" />
                    </div>
                    <span className="text-sm">{user.name}</span>
                  </div>
                  <button
                    onClick={logout}
                    className="flex items-center space-x-2 px-3 py-1.5 text-sm bg-red-600 rounded-lg hover:bg-red-700 transition-colors"
                  >
                    <LogOut className="w-3 h-3" />
                    <span>Logout</span>
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => navigate("/login")}
                  className="flex items-center space-x-2 px-4 py-2 text-sm bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <User className="w-4 h-4" />
                  <span>Login</span>
                </button>
              )}
            </div> 
          </div>
        </footer>
      </div>
    );
  }

  const homePage = publishedPages.find((p) => p.slug === "/") || publishedPages[0];

  const DynamicPageRoute: React.FC = () => {
    const currentPath = window.location.pathname;
    return <PageRenderer pageSlug={currentPath} />;
  };

  return (
    <Routes>
      <Route path="/" element={<PageRenderer pageSlug="/" />} />
      <Route path="/*" element={<DynamicPageRoute />} />
    </Routes>
  );
};

export default UserView;