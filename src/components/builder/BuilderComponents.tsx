import React, { useState } from 'react';
import { ComponentData } from '../../contexts/BuilderContext';
import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin, Youtube, Share2, Download, Upload, Eye, Users, Star, Calendar, BarChart3, Grid3x3 as Grid3X3, Play, ExternalLink, Video, Image as ImageIcon, FileText, Square } from 'lucide-react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface HeaderProps {
  title: string;
  subtitle?: string;
  logo?: string;
  navigation?: Array<{ label: string; href: string; dropdown?: Array<{ label: string; href: string }> }>;
  socialMedia?: {
    facebook?: string;
    twitter?: string;
    instagram?: string;
    linkedin?: string;
  };
  sticky?: boolean;
  backgroundColor?: string;
}

export const Header: React.FC<HeaderProps> = ({ 
  title, 
  subtitle, 
  logo, 
  navigation = [], 
  socialMedia,
  sticky = false,
  backgroundColor = 'bg-white'
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<number | null>(null);

  return (
    <header className={`${backgroundColor} shadow-sm border-b ${sticky ? 'sticky top-0 z-50' : ''}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-4">
            {logo && (
              <img src={logo} alt="Logo" className="h-10 w-10 rounded-full object-cover" />
            )}
            <div>
              <h1 className="text-xl font-bold text-gray-900">{title}</h1>
              {subtitle && <p className="text-sm text-gray-600">{subtitle}</p>}
            </div>
          </div>

          <nav className="hidden md:flex items-center space-x-6">
            {navigation.map((item, index) => (
              <div key={index} className="relative">
                {item.dropdown ? (
                  <div
                    className="relative"
                    onMouseEnter={() => setActiveDropdown(index)}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    <button className="text-gray-700 hover:text-blue-600 transition-colors flex items-center">
                      {item.label}
                      <svg className="ml-1 h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </button>
                    {activeDropdown === index && (
                      <div className="absolute top-full left-0 mt-1 w-48 bg-white rounded-md shadow-lg border z-50">
                        {item.dropdown.map((dropItem, dropIndex) => (
                          <a
                            key={dropIndex}
                            href={dropItem.href}
                            className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                          >
                            {dropItem.label}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <a
                    href={item.href}
                    className="text-gray-700 hover:text-blue-600 transition-colors"
                  >
                    {item.label}
                  </a>
                )}
              </div>
            ))}
          </nav>

          {socialMedia && (
            <div className="hidden md:flex items-center space-x-3">
              {socialMedia.facebook && (
                <a href={socialMedia.facebook} target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-blue-600">
                  <Facebook className="w-5 h-5" />
                </a>
              )}
              {socialMedia.twitter && (
                <a href={socialMedia.twitter} target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-blue-400">
                  <Twitter className="w-5 h-5" />
                </a>
              )}
              {socialMedia.instagram && (
                <a href={socialMedia.instagram} target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-pink-600">
                  <Instagram className="w-5 h-5" />
                </a>
              )}
              {socialMedia.linkedin && (
                <a href={socialMedia.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-blue-700">
                  <Linkedin className="w-5 h-5" />
                </a>
              )}
            </div>
          )}

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200 py-4">
            {navigation.map((item, index) => (
              <a
                key={index}
                href={item.href}
                className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
              >
                {item.label}
              </a>
            ))}
            {socialMedia && (
              <div className="flex items-center space-x-3 px-4 py-2 border-t border-gray-200 mt-2 pt-4">
                {socialMedia.facebook && (
                  <a href={socialMedia.facebook} target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-blue-600">
                    <Facebook className="w-5 h-5" />
                  </a>
                )}
                {socialMedia.twitter && (
                  <a href={socialMedia.twitter} target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-blue-400">
                    <Twitter className="w-5 h-5" />
                  </a>
                )}
                {socialMedia.instagram && (
                  <a href={socialMedia.instagram} target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-pink-600">
                    <Instagram className="w-5 h-5" />
                  </a>
                )}
                {socialMedia.linkedin && (
                  <a href={socialMedia.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-blue-700">
                    <Linkedin className="w-5 h-5" />
                  </a>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
};

interface HeroProps {
  title: string;
  description?: string;
  backgroundImage?: string;
  backgroundVideo?: string;
  buttonText?: string;
  buttonLink?: string;
  buttonStyle?: 'primary' | 'secondary' | 'ghost';
  textAlignment?: 'left' | 'center' | 'right';
  overlay?: boolean;
}

export const Hero: React.FC<HeroProps> = ({ 
  title, 
  description, 
  backgroundImage, 
  backgroundVideo,
  buttonText, 
  buttonLink,
  buttonStyle = 'primary',
  textAlignment = 'center',
  overlay = true
}) => {
  const buttonStyles = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700',
    secondary: 'bg-white text-blue-600 border border-blue-600 hover:bg-blue-50',
    ghost: 'bg-transparent text-white border border-white hover:bg-white hover:text-gray-900'
  };

  const textAlignmentClass = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right'
  };

  return (
    <section className="relative bg-gray-900 text-white py-24 overflow-hidden">
      {backgroundVideo ? (
        <video
          autoPlay
          muted
          loop
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src={backgroundVideo} type="video/mp4" />
        </video>
      ) : backgroundImage && (
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${backgroundImage})` }}
        />
      )}
      
      {overlay && <div className="absolute inset-0 bg-black opacity-50"></div>}
      
      <div className={`relative max-w-7xl mx-auto px-4 ${textAlignmentClass[textAlignment]}`}>
        <h1 className="text-4xl md:text-6xl font-bold mb-6">{title}</h1>
        {description && (
          <p className="text-xl md:text-2xl mb-8 opacity-90 max-w-3xl mx-auto">{description}</p>
        )}
        {buttonText && (
          <a
            href={buttonLink || '#'}
            className={`inline-block px-8 py-3 rounded-lg text-lg font-semibold transition-colors ${buttonStyles[buttonStyle]}`}
          >
            {buttonText}
          </a>
        )}
      </div>
    </section>
  );
};

interface TextContentProps {
  title: string;
  content: string;
  image?: string;
  fontSize?: 'sm' | 'base' | 'lg' | 'xl';
  fontWeight?: 'normal' | 'medium' | 'semibold' | 'bold';
  textAlignment?: 'left' | 'center' | 'right';
  imagePosition?: 'left' | 'right' | 'top' | 'bottom';
  linkUrl?: string;
  linkLabel?: string;
  linkTarget?: '_self' | '_blank';
}

export const TextContent: React.FC<TextContentProps> = ({
  title,
  content,
  image,
  fontSize = 'base',
  fontWeight = 'normal',
  textAlignment = 'left',
  imagePosition = 'right',
  linkUrl,
  linkLabel,
  linkTarget = '_self'
}) => {
  const fontSizeClasses = {
    sm: 'text-sm',
    base: 'text-base',
    lg: 'text-lg',
    xl: 'text-xl'
  };

  const fontWeightClasses = {
    normal: 'font-normal',
    medium: 'font-medium',
    semibold: 'font-semibold',
    bold: 'font-bold'
  };

  const textAlignmentClass = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right'
  };

  const getLayoutClass = () => {
    if (!image) return '';
    if (imagePosition === 'top' || imagePosition === 'bottom') return 'flex flex-col';
    return 'grid md:grid-cols-2 gap-12 items-center';
  };

  const getImageOrder = () => {
    if (imagePosition === 'left') return 'order-first';
    if (imagePosition === 'right') return 'order-last';
    return '';
  };

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className={getLayoutClass()}>
          <div
            className={`${textAlignmentClass[textAlignment]} ${
              imagePosition === 'bottom' ? 'order-last' : ''
            }`}
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-6">{title}</h2>
            <p
              className={`${fontSizeClasses[fontSize]} ${fontWeightClasses[fontWeight]} text-gray-700 leading-relaxed`}
            >
              {content}
            </p>

            {linkUrl && linkLabel && (
              <div className="mt-6">
                <a
                  href={linkUrl}
                  target={linkTarget}
                  rel={linkTarget === '_blank' ? 'noopener noreferrer' : undefined}
                  className="inline-block px-6 py-3 text-white bg-blue-600 rounded-lg shadow hover:bg-blue-700 transition focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {linkLabel}
                </a>
              </div>
            )}
          </div>

          {image && (
            <div className={getImageOrder()}>
              <img
                src={image}
                alt={title}
                className="rounded-lg shadow-lg w-full h-64 object-cover"
                loading="lazy"
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

interface ProductGridProps {
  title: string;
  products: Array<{
    id: string;
    title: string;
    price: number;
    originalPrice?: number;
    image: string;
    category: string;
    description: string;
  }>;
}

export const ProductGrid: React.FC<ProductGridProps> = ({ title, products }) => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">{title}</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div key={product.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <img 
                src={product.image} 
                alt={product.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <div className="text-sm text-blue-600 font-medium mb-2">{product.category}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{product.title}</h3>
                <p className="text-gray-600 mb-4">{product.description}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl font-bold text-gray-900">${product.price}</span>
                    {product.originalPrice && (
                      <span className="text-lg text-gray-500 line-through">${product.originalPrice}</span>
                    )}
                  </div>
                  <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                    Buy Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

interface ContactFormProps {
  title: string;
  address: string;
  phone: string;
  email: string;
  whatsapp?: string;
  mapUrl?: string;
  recaptchaSiteKey?: string;
}

export const ContactForm: React.FC<ContactFormProps> = ({ 
  title, 
  address, 
  phone, 
  email, 
  whatsapp, 
  mapUrl,
  recaptchaSiteKey
}) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    alert('Message sent successfully!');
    setFormData({ name: '', email: '', phone: '', message: '' });
    setIsSubmitting(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">{title}</h2>
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <div className="space-y-6 mb-8">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-blue-600 mt-1" />
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">Address</h3>
                  <p className="text-gray-600">{address}</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-blue-600 mt-1" />
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">Phone</h3>
                  <p className="text-gray-600">{phone}</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Mail className="w-5 h-5 text-blue-600 mt-1" />
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">Email</h3>
                  <p className="text-gray-600">{email}</p>
                </div>
              </div>
              {whatsapp && (
                <div className="flex items-start space-x-3">
                  <Phone className="w-5 h-5 text-green-600 mt-1" />
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">WhatsApp</h3>
                    <a 
                      href={`https://wa.me/${whatsapp}`}
                      className="text-green-600 hover:text-green-700"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {whatsapp}
                    </a>
                  </div>
                </div>
              )}
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Name *</label>
                  <input 
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Your name"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                  <input 
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Your phone number"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                <input 
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Your email"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Message *</label>
                <textarea 
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Your message"
                  required
                />
              </div>
              
              <button 
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
          
          {mapUrl && (
            <div>
              <iframe
                src={mapUrl}
                width="100%"
                height="500"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="rounded-lg shadow-lg"
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

interface FooterProps {
  companyInfo: {
    name: string;
    logo?: string;
    description: string;
    address?: string;
    phone?: string;
    email?: string;
  };
  quickLinks: Array<{ label: string; href: string }>;
  socialMedia: {
    facebook?: string;
    twitter?: string;
    instagram?: string;
    linkedin?: string;
    youtube?: string;
  };
  newsletterTitle?: string;
  backgroundColor?: string;
}

export const Footer: React.FC<FooterProps> = ({ 
  companyInfo, 
  quickLinks, 
  socialMedia,
  newsletterTitle = "Subscribe to our newsletter",
  backgroundColor = 'bg-gray-900'
}) => {
  const [email, setEmail] = useState('');

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for subscribing!');
    setEmail('');
  };

  return (
    <footer className={`${backgroundColor} text-white py-12`}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              {companyInfo.logo && (
                <img src={companyInfo.logo} alt="Logo" className="h-10 w-10 rounded-full object-cover" />
              )}
              <h3 className="text-xl font-bold">{companyInfo.name}</h3>
            </div>
            <p className="text-gray-300 mb-4">{companyInfo.description}</p>
            {companyInfo.address && (
              <div className="flex items-start space-x-2 mb-2">
                <MapPin className="w-4 h-4 text-gray-400 mt-1 flex-shrink-0" />
                <p className="text-gray-300 text-sm">{companyInfo.address}</p>
              </div>
            )}
            {companyInfo.phone && (
              <div className="flex items-center space-x-2 mb-2">
                <Phone className="w-4 h-4 text-gray-400" />
                <p className="text-gray-300 text-sm">{companyInfo.phone}</p>
              </div>
            )}
            {companyInfo.email && (
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-gray-400" />
                <p className="text-gray-300 text-sm">{companyInfo.email}</p>
              </div>
            )}
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href}
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">{newsletterTitle}</h3>
            <form onSubmit={handleNewsletterSubmit} className="mb-6">
              <div className="flex">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1 px-3 py-2 bg-gray-800 text-white rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-4 py-2 rounded-r-lg hover:bg-blue-700 transition-colors"
                >
                  Subscribe
                </button>
              </div>
            </form>
            
            <div className="flex space-x-4">
              {socialMedia.facebook && (
                <a href={socialMedia.facebook} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white">
                  <Facebook className="w-5 h-5" />
                </a>
              )}
              {socialMedia.twitter && (
                <a href={socialMedia.twitter} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white">
                  <Twitter className="w-5 h-5" />
                </a>
              )}
              {socialMedia.instagram && (
                <a href={socialMedia.instagram} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white">
                  <Instagram className="w-5 h-5" />
                </a>
              )}
              {socialMedia.linkedin && (
                <a href={socialMedia.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white">
                  <Linkedin className="w-5 h-5" />
                </a>
              )}
              {socialMedia.youtube && (
                <a href={socialMedia.youtube} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white">
                  <Youtube className="w-5 h-5" />
                </a>
              )}
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400">© 2024 {companyInfo.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

interface CarouselProps {
  slides: Array<{
    id: string;
    image: string;
    title: string;
    description: string;
    buttonText?: string;
    buttonLink?: string;
    buttonTarget?: '_self' | '_blank';
  }>;
  autoPlay?: boolean;
  autoPlayInterval?: number;
  showDots?: boolean;
  showArrows?: boolean;
  height?: string;
}

export const Carousel: React.FC<CarouselProps> = ({
  slides = [],
  autoPlay = true,
  autoPlayInterval = 5000,
  showDots = true,
  showArrows = true,
  height = '500px'
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-play functionality
  React.useEffect(() => {
    if (!autoPlay || slides.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, autoPlayInterval);

    return () => clearInterval(interval);
  }, [autoPlay, autoPlayInterval, slides.length]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const goToPrevious = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  if (slides.length === 0) {
    return (
      <div className="relative bg-gray-200 flex items-center justify-center" style={{ height }}>
        <div className="text-center text-gray-500">
          <div className="text-4xl mb-2">📷</div>
          <p>No slides added yet</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-lg shadow-lg" style={{ height }}>
      {/* Slides */}
      <div className="relative w-full h-full">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-transform duration-500 ease-in-out ${
              index === currentSlide ? 'translate-x-0' : 
              index < currentSlide ? '-translate-x-full' : 'translate-x-full'
            }`}
          >
            {/* Background Image */}
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${slide.image})` }}
            />
            
            {/* Overlay */}
            <div className="absolute inset-0 bg-black bg-opacity-40" />
            
            {/* Content */}
            <div className="relative h-full flex items-center justify-center text-center text-white px-4">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-3xl md:text-5xl font-bold mb-4 animate-fade-in">
                  {slide.title}
                </h2>
                <p className="text-lg md:text-xl mb-8 opacity-90 animate-fade-in">
                  {slide.description}
                </p>
                {slide.buttonText && slide.buttonLink && (
                  <a
                    href={slide.buttonLink}
                    target={slide.buttonTarget || '_self'}
                    rel={slide.buttonTarget === '_blank' ? 'noopener noreferrer' : undefined}
                    className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors animate-fade-in"
                  >
                    {slide.buttonText}
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      {showArrows && slides.length > 1 && (
        <>
          <button
            onClick={goToPrevious}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-2 rounded-full transition-all"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={goToNext}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-2 rounded-full transition-all"
            aria-label="Next slide"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </>
      )}

      {/* Dots Indicator */}
      {showDots && slides.length > 1 && (
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                index === currentSlide
                  ? 'bg-white'
                  : 'bg-white bg-opacity-50 hover:bg-opacity-75'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}

      {/* Slide Counter */}
      <div className="absolute top-4 right-4 bg-black bg-opacity-50 text-white px-3 py-1 rounded-full text-sm">
        {currentSlide + 1} / {slides.length}
      </div>
    </div>
  );
};

// Section Components
interface SectionProps {
  backgroundColor?: string;
  padding?: string;
  maxWidth?: string;
  alignment?: 'left' | 'center' | 'right';
  children?: ComponentData[];
}

export const Section: React.FC<SectionProps> = ({
  backgroundColor = 'bg-white',
  padding = 'py-16',
  maxWidth = 'max-w-7xl',
  alignment = 'center',
  children = []
}) => {
  const alignmentClass = {
    left: 'text-left',
    center: 'text-center mx-auto',
    right: 'text-right ml-auto'
  };

  return (
    <section className={`${backgroundColor} ${padding}`}>
      <div className={`${maxWidth} ${alignmentClass[alignment]} px-4`}>
        {children.length > 0 ? (
          children.map((child) => renderComponent(child))
        ) : (
          <div className="py-8 text-center text-gray-500 border-2 border-dashed border-gray-300 rounded-lg">
            <div className="text-4xl mb-2">📦</div>
            <p>Drop components here</p>
          </div>
        )}
      </div>
    </section>
  );
};

interface TwoColumnSectionProps {
  backgroundColor?: string;
  padding?: string;
  columnRatio?: '1:1' | '1:2' | '2:1';
  gap?: string;
  leftColumn?: ComponentData[];
  rightColumn?: ComponentData[];
}

export const TwoColumnSection: React.FC<TwoColumnSectionProps> = ({
  backgroundColor = 'bg-white',
  padding = 'py-16',
  columnRatio = '1:1',
  gap = 'gap-8',
  leftColumn = [],
  rightColumn = []
}) => {
  const getGridClass = () => {
    switch (columnRatio) {
      case '1:2': return 'grid-cols-1 md:grid-cols-3';
      case '2:1': return 'grid-cols-1 md:grid-cols-3';
      default: return 'grid-cols-1 md:grid-cols-2';
    }
  };

  const getColumnClass = (column: 'left' | 'right') => {
    if (columnRatio === '1:2') {
      return column === 'left' ? 'md:col-span-1' : 'md:col-span-2';
    }
    if (columnRatio === '2:1') {
      return column === 'left' ? 'md:col-span-2' : 'md:col-span-1';
    }
    return '';
  };

  return (
    <section className={`${backgroundColor} ${padding}`}>
      <div className="max-w-7xl mx-auto px-4">
        <div className={`grid ${getGridClass()} ${gap} items-start`}>
          <div className={getColumnClass('left')}>
            {leftColumn.length > 0 ? (
              leftColumn.map((child) => renderComponent(child))
            ) : (
              <div className="py-8 text-center text-gray-500 border-2 border-dashed border-gray-300 rounded-lg">
                <div className="text-4xl mb-2">📦</div>
                <p>Left Column</p>
              </div>
            )}
          </div>
          <div className={getColumnClass('right')}>
            {rightColumn.length > 0 ? (
              rightColumn.map((child) => renderComponent(child))
            ) : (
              <div className="py-8 text-center text-gray-500 border-2 border-dashed border-gray-300 rounded-lg">
                <div className="text-4xl mb-2">📦</div>
                <p>Right Column</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

interface GridSectionProps {
  backgroundColor?: string;
  padding?: string;
  columns?: number;
  gap?: string;
  items?: ComponentData[];
}

export const GridSection: React.FC<GridSectionProps> = ({
  backgroundColor = 'bg-gray-50',
  padding = 'py-16',
  columns = 3,
  gap = 'gap-6',
  items = []
}) => {
  const getGridClass = () => {
    switch (columns) {
      case 1: return 'grid-cols-1';
      case 2: return 'grid-cols-1 md:grid-cols-2';
      case 3: return 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3';
      case 4: return 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4';
      default: return 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3';
    }
  };

  return (
    <section className={`${backgroundColor} ${padding}`}>
      <div className="max-w-7xl mx-auto px-4">
        <div className={`grid ${getGridClass()} ${gap}`}>
          {items.length > 0 ? (
            items.map((item) => renderComponent(item))
          ) : (
            Array.from({ length: columns }).map((_, index) => (
              <div key={index} className="py-8 text-center text-gray-500 border-2 border-dashed border-gray-300 rounded-lg">
                <div className="text-4xl mb-2">📦</div>
                <p>Item {index + 1}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
};

// Widget Components
interface TextProps {
  content?: string;
  fontSize?: string;
  fontWeight?: string;
  textColor?: string;
  textAlign?: string;
  marginBottom?: string;
}

export const Text: React.FC<TextProps> = ({
  content = 'Your text content goes here.',
  fontSize = 'text-base',
  fontWeight = 'font-normal',
  textColor = 'text-gray-900',
  textAlign = 'text-left',
  marginBottom = 'mb-4'
}) => {
  return (
    <p className={`${fontSize} ${fontWeight} ${textColor} ${textAlign} ${marginBottom}`}>
      {content}
    </p>
  );
};

interface HeadingProps {
  text?: string;
  level?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  size?: string;
  fontWeight?: string;
  textColor?: string;
  textAlign?: string;
  marginBottom?: string;
}

export const Heading: React.FC<HeadingProps> = ({
  text = 'Your Heading Here',
  level = 'h2',
  size = 'text-3xl',
  fontWeight = 'font-bold',
  textColor = 'text-gray-900',
  textAlign = 'text-left',
  marginBottom = 'mb-6'
}) => {
  const Tag = level;
  
  return (
    <Tag className={`${size} ${fontWeight} ${textColor} ${textAlign} ${marginBottom}`}>
      {text}
    </Tag>
  );
};

interface ImageWidgetProps {
  src?: string;
  alt?: string;
  caption?: string;
  width?: string;
  height?: string;
  objectFit?: string;
  rounded?: string;
  shadow?: string;
}

export const ImageWidget: React.FC<ImageWidgetProps> = ({
  src = 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=600',
  alt = 'Image description',
  caption = '',
  width = 'w-full',
  height = 'h-64',
  objectFit = 'object-cover',
  rounded = 'rounded-lg',
  shadow = 'shadow-lg'
}) => {
  return (
    <figure className={width}>
      <img
        src={src}
        alt={alt}
        className={`${width} ${height} ${objectFit} ${rounded} ${shadow}`}
      />
      {caption && (
        <figcaption className="mt-2 text-sm text-gray-600 text-center">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};

interface VideoWidgetProps {
  src?: string;
  poster?: string;
  controls?: boolean;
  autoplay?: boolean;
  muted?: boolean;
  loop?: boolean;
  width?: string;
  height?: string;
  rounded?: string;
}

export const VideoWidget: React.FC<VideoWidgetProps> = ({
  src = '',
  poster = 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=600',
  controls = true,
  autoplay = false,
  muted = false,
  loop = false,
  width = 'w-full',
  height = 'h-64',
  rounded = 'rounded-lg'
}) => {
  if (!src) {
    return (
      <div className={`${width} ${height} ${rounded} bg-gray-200 flex items-center justify-center`}>
        <div className="text-center text-gray-500">
          <Video className="w-12 h-12 mx-auto mb-2" />
          <p>No video source</p>
        </div>
      </div>
    );
  }

  return (
    <video
      src={src}
      poster={poster}
      controls={controls}
      autoPlay={autoplay}
      muted={muted}
      loop={loop}
      className={`${width} ${height} ${rounded}`}
    >
      Your browser does not support the video tag.
    </video>
  );
};

interface YouTubeVideoProps {
  videoId?: string;
  title?: string;
  width?: string;
  height?: string;
  autoplay?: boolean;
  controls?: boolean;
  modestBranding?: boolean;
}

export const YouTubeVideo: React.FC<YouTubeVideoProps> = ({
  videoId = '',
  title = 'YouTube Video',
  width = 'w-full',
  height = 'h-64',
  autoplay = false,
  controls = true,
  modestBranding = true
}) => {
  if (!videoId) {
    return (
      <div className={`${width} ${height} bg-gray-200 flex items-center justify-center rounded-lg`}>
        <div className="text-center text-gray-500">
          <Youtube className="w-12 h-12 mx-auto mb-2" />
          <p>Enter YouTube Video ID</p>
        </div>
      </div>
    );
  }

  const params = new URLSearchParams({
    autoplay: autoplay ? '1' : '0',
    controls: controls ? '1' : '0',
    modestbranding: modestBranding ? '1' : '0',
    rel: '0'
  });

  return (
    <div className={`${width} ${height}`}>
      <iframe
        src={`https://www.youtube.com/embed/${videoId}?${params.toString()}`}
        title={title}
        className="w-full h-full rounded-lg"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  );
};

interface SimpleFormProps {
  title?: string;
  fields?: Array<{
    type: string;
    name: string;
    label: string;
    required?: boolean;
    placeholder?: string;
  }>;
  buttonText?: string;
  buttonColor?: string;
  successMessage?: string;
}

export const SimpleForm: React.FC<SimpleFormProps> = ({
  title = 'Contact Form',
  fields = [],
  buttonText = 'Send Message',
  buttonColor = 'bg-blue-600',
  successMessage = 'Thank you for your message!'
}) => {
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setShowSuccess(true);
    setFormData({});
    setIsSubmitting(false);
    
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  if (showSuccess) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
        <div className="text-green-600 text-4xl mb-2">✓</div>
        <p className="text-green-800">{successMessage}</p>
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg">
      <h3 className="text-xl font-bold text-gray-900 mb-4">{title}</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        {fields.map((field) => (
          <div key={field.name}>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {field.label} {field.required && <span className="text-red-500">*</span>}
            </label>
            {field.type === 'textarea' ? (
              <textarea
                name={field.name}
                value={formData[field.name] || ''}
                onChange={handleChange}
                placeholder={field.placeholder}
                required={field.required}
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            ) : (
              <input
                type={field.type}
                name={field.name}
                value={formData[field.name] || ''}
                onChange={handleChange}
                placeholder={field.placeholder}
                required={field.required}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            )}
          </div>
        ))}
        <button
          type="submit"
          disabled={isSubmitting}
          className={`w-full ${buttonColor} text-white py-3 px-4 rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed`}
        >
          {isSubmitting ? 'Sending...' : buttonText}
        </button>
      </form>
    </div>
  );
};

interface ButtonProps {
  text?: string;
  href?: string;
  target?: '_self' | '_blank';
  style?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
  fullWidth?: boolean;
  icon?: string;
  disabled?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  text = 'Click Me',
  href = '#',
  target = '_self',
  style = 'primary',
  size = 'medium',
  fullWidth = false,
  disabled = false
}) => {
  const styleClasses = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700',
    secondary: 'bg-gray-200 text-gray-900 hover:bg-gray-300',
    ghost: 'bg-transparent text-blue-600 border border-blue-600 hover:bg-blue-50'
  };

  const sizeClasses = {
    small: 'px-3 py-1.5 text-sm',
    medium: 'px-4 py-2 text-base',
    large: 'px-6 py-3 text-lg'
  };

  const className = `
    inline-block rounded-lg font-medium transition-colors
    ${styleClasses[style]}
    ${sizeClasses[size]}
    ${fullWidth ? 'w-full text-center' : ''}
    ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
  `.trim();

  if (disabled) {
    return (
      <span className={className}>
        {text}
      </span>
    );
  }

  return (
    <a
      href={href}
      target={target}
      rel={target === '_blank' ? 'noopener noreferrer' : undefined}
      className={className}
    >
      {text}
    </a>
  );
};

interface SpacerProps {
  height?: string;
  backgroundColor?: string;
}

export const Spacer: React.FC<SpacerProps> = ({
  height = 'h-8',
  backgroundColor = 'transparent'
}) => {
  return (
    <div 
      className={`${height} w-full`}
      style={{ backgroundColor: backgroundColor === 'transparent' ? undefined : backgroundColor }}
    />
  );
};

export const componentRegistry: Record<string, React.FC<any>> = {
  Header,
  Hero,
  Carousel,
  TextContent,
  ProductGrid,
  ContactForm,
  Footer,
  Section,
  TwoColumnSection,
  GridSection,
  Text,
  Heading,
  ImageWidget,
  VideoWidget,
  YouTubeVideo,
  SimpleForm,
  Button,
  Spacer,
};

export const renderComponent = (componentData: ComponentData) => {
  const Component = componentRegistry[componentData.type];
  if (!Component) {
    return (
      <div className="p-4 bg-red-100 border border-red-300 rounded-lg text-red-800">
        <div className="flex items-center space-x-2">
          <div className="text-red-500">⚠️</div>
          <div>
            <p className="font-medium">Unknown component: {componentData.type}</p>
            <p className="text-sm text-red-600">This component type is not registered in the component registry.</p>
          </div>
        </div>
      </div>
    );
  }
  
  return (
    <div key={componentData.id} style={componentData.style}>
      <Component {...componentData.props} />
    </div>
  );
};