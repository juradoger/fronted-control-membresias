'use client';

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import logo from '../assets/img/logo.png';

export default function LandingPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState('');
  const [currentSlide, setCurrentSlide] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const role = localStorage.getItem('role');
    const username = localStorage.getItem('username');
    if (role && username) {
      setIsLoggedIn(true);
      setUserName(username);
    }
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % 4);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('role');
    localStorage.removeItem('username');
    setIsLoggedIn(false);
    setUserName('');
  };

  const slides = [
    {
      title: 'Networking Profesional',
      description: 'Conecta con más de 5,000 profesionales en tu área',
      image:
        'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600',
    },
    {
      title: 'Desarrollo Continuo',
      description: 'Acceso a cursos, talleres y certificaciones exclusivas',
      image:
        'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600',
    },
    {
      title: 'Eventos Exclusivos',
      description: 'Conferencias, seminarios y encuentros profesionales',
      image:
        'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600',
    },
    {
      title: 'Recursos Premium',
      description:
        'Biblioteca digital, herramientas y materiales especializados',
      image:
        'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600',
    },
  ];

  return (
    <div className='min-h-screen bg-background'>
      {/* Navbar */}
      <nav className='fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-sm z-50'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='flex justify-between items-center h-16'>
            <a
              href='#inicio'
              className='flex items-center gap-2 font-bold text-lg'
            >
              <img
                src={logo || '/placeholder.svg'}
                alt='Logo'
                className='h-12 w-12 object-contain rounded-full'
              />
              Colegio de Profesionales
            </a>

            <div className='hidden md:flex items-center gap-6'>
              <a
                href='#inicio'
                className='text-foreground hover:text-primary transition-colors'
              >
                Inicio
              </a>
              <a
                href='#caracteristicas'
                className='text-foreground hover:text-primary transition-colors'
              >
                Características
              </a>
              <a
                href='#como-funciona'
                className='text-foreground hover:text-primary transition-colors'
              >
                Cómo Funciona
              </a>

              {isLoggedIn ? (
                <div className='flex items-center gap-3'>
                  <span className='text-sm text-muted-foreground flex items-center gap-2'>
                    <svg
                      className='w-5 h-5'
                      fill='currentColor'
                      viewBox='0 0 20 20'
                    >
                      <path
                        fillRule='evenodd'
                        d='M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-6-3a2 2 0 11-4 0 2 2 0 014 0zm-2 4a5 5 0 00-4.546 2.916A5.986 5.986 0 0010 16a5.986 5.986 0 004.546-2.084A5 5 0 0010 11z'
                        clipRule='evenodd'
                      />
                    </svg>
                    {userName}
                  </span>
                  <button
                    onClick={() => navigate('/socio')}
                    className='px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors'
                  >
                    Mi Cuenta
                  </button>
                  <button
                    onClick={handleLogout}
                    className='px-4 py-2 border border-border rounded-lg hover:bg-accent transition-colors'
                  >
                    Cerrar Sesión
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => navigate('/login')}
                  className='px-4 py-2 border border-border rounded-lg hover:bg-accent transition-colors'
                >
                  Iniciar Sesión
                </button>
              )}
            </div>
          </div>
        </div>
      </nav>

      <section
        id='inicio'
        className='pt-24 pb-20 bg-gradient-to-br from-primary/5 via-background to-primary/10'
      >
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='grid lg:grid-cols-2 gap-12 items-center py-16'>
            <div className='space-y-8'>
              <div className='inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold'>
                ✨ Únete a más de 1,000 profesionales
              </div>
              <h1 className='text-5xl lg:text-7xl font-bold leading-tight text-balance'>
                Impulsa tu carrera
                <span className='text-primary'> profesional</span>
              </h1>
              <p className='text-xl text-muted-foreground leading-relaxed text-pretty'>
                Accede a una red exclusiva de profesionales, recursos premium,
                eventos especializados y oportunidades de crecimiento continuo.
                Todo en una sola plataforma.
              </p>
              <div className='flex flex-wrap gap-4'>
                {isLoggedIn ? (
                  <button
                    onClick={() => navigate('/socio')}
                    className='px-8 py-4 bg-primary text-primary-foreground rounded-xl hover:bg-primary/90 transition-all hover:scale-105 flex items-center gap-2 text-lg font-semibold shadow-lg'
                  >
                    <svg
                      className='w-6 h-6'
                      fill='currentColor'
                      viewBox='0 0 20 20'
                    >
                      <path d='M10 3.5a1.5 1.5 0 013 0V4a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-.5a1.5 1.5 0 000 3h.5a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-.5a1.5 1.5 0 00-3 0v.5a1 1 0 01-1 1H6a1 1 0 01-1-1v-3a1 1 0 00-1-1h-.5a1.5 1.5 0 010-3H4a1 1 0 001-1V6a1 1 0 011-1h3a1 1 0 001-1v-.5z' />
                    </svg>
                    Ir a Mi Dashboard
                  </button>
                ) : (
                  <>
                    <button
                      onClick={() => navigate('/register')}
                      className='px-8 py-4 bg-primary text-primary-foreground rounded-xl hover:bg-primary/90 transition-all hover:scale-105 text-lg font-semibold shadow-lg'
                    >
                      Registrarse Ahora
                    </button>
                    <button
                      onClick={() => navigate('/login')}
                      className='px-8 py-4 border-2 border-border rounded-xl hover:bg-accent transition-all text-lg font-semibold'
                    >
                      Iniciar Sesión
                    </button>
                  </>
                )}
              </div>
            </div>

            <div className='flex justify-center lg:justify-end'>
              <div className='relative w-full max-w-lg'>
                <div className='absolute -top-4 -left-4 w-72 h-72 bg-primary/20 rounded-full blur-3xl'></div>
                <div className='absolute -bottom-4 -right-4 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl'></div>
                <img
                  src='./membresia.jpg'
                  alt='Tarjeta de Membresía Profesional'
                  className='relative w-full h-auto rounded-2xl shadow-2xl transform hover:scale-105 transition-transform duration-300'
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className='py-20 bg-background'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='text-center mb-12'>
            <h2 className='text-4xl font-bold mb-4'>Beneficios Exclusivos</h2>
            <p className='text-xl text-muted-foreground'>
              Descubre todo lo que tu membresía incluye
            </p>
          </div>

          <div className='relative overflow-hidden rounded-2xl bg-card border border-border'>
            <div
              className='flex transition-transform duration-500 ease-in-out'
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {slides.map((slide, index) => (
                <div key={index} className='min-w-full'>
                  <div className='grid md:grid-cols-2 gap-8 p-8 md:p-12 items-center'>
                    <div className='space-y-4'>
                      <h3 className='text-3xl font-bold'>{slide.title}</h3>
                      <p className='text-lg text-muted-foreground leading-relaxed'>
                        {slide.description}
                      </p>
                      <button className='px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors'>
                        Conocer Más
                      </button>
                    </div>
                    <div className='order-first md:order-last'>
                      <img
                        src={slide.image || '/placeholder.svg'}
                        alt={slide.title}
                        className='w-full h-80 object-cover rounded-xl shadow-lg'
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Carousel indicators */}
            <div className='absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-2'>
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    currentSlide === index
                      ? 'bg-primary w-8'
                      : 'bg-muted-foreground/30'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>

            {/* Navigation arrows */}
            <button
              onClick={() =>
                setCurrentSlide(
                  (prev) => (prev - 1 + slides.length) % slides.length
                )
              }
              className='absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 hover:bg-white rounded-full shadow-lg flex items-center justify-center transition-all hover:scale-110'
              aria-label='Previous slide'
            >
              <svg
                className='w-6 h-6'
                fill='none'
                stroke='currentColor'
                viewBox='0 0 24 24'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M15 19l-7-7 7-7'
                />
              </svg>
            </button>
            <button
              onClick={() =>
                setCurrentSlide((prev) => (prev + 1) % slides.length)
              }
              className='absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 hover:bg-white rounded-full shadow-lg flex items-center justify-center transition-all hover:scale-110'
              aria-label='Next slide'
            >
              <svg
                className='w-6 h-6'
                fill='none'
                stroke='currentColor'
                viewBox='0 0 24 24'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M9 5l7 7-7 7'
                />
              </svg>
            </button>
          </div>
        </div>
      </section>

      <section id='caracteristicas' className='py-20 bg-muted/30'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='text-center mb-16'>
            <h2 className='text-4xl font-bold mb-4'>
              Características de la Plataforma
            </h2>
            <p className='text-xl text-muted-foreground'>
              Una experiencia completa diseñada para profesionales como tú
            </p>
          </div>

          <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-8'>
            <div className='bg-card border border-border rounded-2xl overflow-hidden hover:shadow-xl transition-all hover:-translate-y-1'>
              <div className='h-48 overflow-hidden'>
                <img
                  src='https://plus.unsplash.com/premium_photo-1681487870238-4a2dfddc6bcb?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2080'
                  alt='Registro Simple'
                  className='w-full h-full object-cover hover:scale-110 transition-transform duration-300'
                />
              </div>
              <div className='p-6'>
                <div className='w-12 h-12 bg-primary/10 text-primary rounded-lg flex items-center justify-center mb-4'>
                  <svg
                    className='w-6 h-6'
                    fill='currentColor'
                    viewBox='0 0 20 20'
                  >
                    <path d='M8 9a3 3 0 100-6 3 3 0 000 6zM8 11a6 6 0 016 6H2a6 6 0 016-6zM16 7a1 1 0 10-2 0v1h-1a1 1 0 100 2h1v1a1 1 0 102 0v-1h1a1 1 0 100-2h-1V7z' />
                  </svg>
                </div>
                <h3 className='text-xl font-bold mb-3'>Registro Simple</h3>
                <p className='text-muted-foreground leading-relaxed'>
                  Proceso de registro rápido y sencillo. Completa tu perfil en
                  minutos y comienza a disfrutar de los beneficios
                  inmediatamente.
                </p>
              </div>
            </div>

            <div className='bg-card border border-border rounded-2xl overflow-hidden hover:shadow-xl transition-all hover:-translate-y-1'>
              <div className='h-48 overflow-hidden'>
                <img
                  src='https://images.unsplash.com/photo-1571867424488-4565932edb41?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687'
                  alt='Pagos Seguros'
                  className='w-full h-full object-cover hover:scale-110 transition-transform duration-300'
                />
              </div>
              <div className='p-6'>
                <div className='w-12 h-12 bg-green-500/10 text-green-600 rounded-lg flex items-center justify-center mb-4'>
                  <svg
                    className='w-6 h-6'
                    fill='currentColor'
                    viewBox='0 0 20 20'
                  >
                    <path d='M4 4a2 2 0 00-2 2v1h16V6a2 2 0 002-2H4z' />
                    <path
                      fillRule='evenodd'
                      d='M18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z'
                      clipRule='evenodd'
                    />
                  </svg>
                </div>
                <h3 className='text-xl font-bold mb-3'>Pagos Seguros</h3>
                <p className='text-muted-foreground leading-relaxed'>
                  Realiza tus pagos de forma segura con múltiples métodos de
                  pago. Historial completo de transacciones y recibos digitales.
                </p>
              </div>
            </div>

            <div className='bg-card border border-border rounded-2xl overflow-hidden hover:shadow-xl transition-all hover:-translate-y-1'>
              <div className='h-48 overflow-hidden'>
                <img
                  src='https://plus.unsplash.com/premium_photo-1728313181661-5b93fbfe362a?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=784'
                  alt='Renovación Automática'
                  className='w-full h-full object-cover hover:scale-110 transition-transform duration-300'
                />
              </div>
              <div className='p-6'>
                <div className='w-12 h-12 bg-blue-500/10 text-blue-600 rounded-lg flex items-center justify-center mb-4'>
                  <svg
                    className='w-6 h-6'
                    fill='currentColor'
                    viewBox='0 0 20 20'
                  >
                    <path
                      fillRule='evenodd'
                      d='M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z'
                      clipRule='evenodd'
                    />
                  </svg>
                </div>
                <h3 className='text-xl font-bold mb-3'>
                  Renovación Automática
                </h3>
                <p className='text-muted-foreground leading-relaxed'>
                  Renueva tu membresía con un solo clic. Recibe notificaciones
                  antes del vencimiento y mantén tu acceso sin interrupciones.
                </p>
              </div>
            </div>

            <div className='bg-card border border-border rounded-2xl overflow-hidden hover:shadow-xl transition-all hover:-translate-y-1'>
              <div className='h-48 overflow-hidden'>
                <img
                  src='https://plus.unsplash.com/premium_photo-1661286715027-48e1cafb4eef?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170'
                  alt='Dashboard Personalizado'
                  className='w-full h-full object-cover hover:scale-110 transition-transform duration-300'
                />
              </div>
              <div className='p-6'>
                <div className='w-12 h-12 bg-purple-500/10 text-purple-600 rounded-lg flex items-center justify-center mb-4'>
                  <svg
                    className='w-6 h-6'
                    fill='currentColor'
                    viewBox='0 0 20 20'
                  >
                    <path d='M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z' />
                  </svg>
                </div>
                <h3 className='text-xl font-bold mb-3'>
                  Dashboard Personalizado
                </h3>
                <p className='text-muted-foreground leading-relaxed'>
                  Accede a tu panel de control personalizado con toda tu
                  información, estadísticas y accesos rápidos a servicios.
                </p>
              </div>
            </div>

            <div className='bg-card border border-border rounded-2xl overflow-hidden hover:shadow-xl transition-all hover:-translate-y-1'>
              <div className='h-48 overflow-hidden'>
                <img
                  src='https://images.unsplash.com/photo-1552664730-d307ca884978?w=600'
                  alt='Red de Contactos'
                  className='w-full h-full object-cover hover:scale-110 transition-transform duration-300'
                />
              </div>
              <div className='p-6'>
                <div className='w-12 h-12 bg-orange-500/10 text-orange-600 rounded-lg flex items-center justify-center mb-4'>
                  <svg
                    className='w-6 h-6'
                    fill='currentColor'
                    viewBox='0 0 20 20'
                  >
                    <path d='M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z' />
                  </svg>
                </div>
                <h3 className='text-xl font-bold mb-3'>Red de Contactos</h3>
                <p className='text-muted-foreground leading-relaxed'>
                  Conecta con miles de profesionales en tu área. Expande tu red
                  y crea oportunidades de colaboración.
                </p>
              </div>
            </div>

            <div className='bg-card border border-border rounded-2xl overflow-hidden hover:shadow-xl transition-all hover:-translate-y-1'>
              <div className='h-48 overflow-hidden'>
                <img
                  src='https://plus.unsplash.com/premium_photo-1681488379875-ab3ec6a4e7a3?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1257'
                  alt='Soporte 24/7'
                  className='w-full h-full object-cover hover:scale-110 transition-transform duration-300'
                />
              </div>
              <div className='p-6'>
                <div className='w-12 h-12 bg-pink-500/10 text-pink-600 rounded-lg flex items-center justify-center mb-4'>
                  <svg
                    className='w-6 h-6'
                    fill='currentColor'
                    viewBox='0 0 20 20'
                  >
                    <path d='M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z' />
                  </svg>
                </div>
                <h3 className='text-xl font-bold mb-3'>Soporte 24/7</h3>
                <p className='text-muted-foreground leading-relaxed'>
                  Nuestro equipo está disponible para ayudarte en cualquier
                  momento. Soporte técnico y administrativo siempre a tu
                  disposición.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className='py-20 bg-background'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='text-center mb-16'>
            <h2 className='text-4xl font-bold mb-4'>Planes de Membresía</h2>
            <p className='text-xl text-muted-foreground'>
              Elige el plan que mejor se adapte a tus necesidades
            </p>
          </div>

          <div className='grid md:grid-cols-3 gap-8'>
            {/* Basic Plan */}
            <div className='bg-card border-2 border-border rounded-2xl p-8 hover:shadow-xl transition-all hover:-translate-y-2'>
              <div className='text-center mb-6'>
                <h3 className='text-2xl font-bold mb-2'>Básico</h3>
                <div className='text-4xl font-bold text-primary mb-2'>
                  $499
                  <span className='text-lg text-muted-foreground'>/año</span>
                </div>
                <p className='text-muted-foreground'>Ideal para comenzar</p>
              </div>

              <ul className='space-y-4 mb-8'>
                <li className='flex items-start gap-3'>
                  <svg
                    className='w-6 h-6 text-green-500 flex-shrink-0 mt-0.5'
                    fill='currentColor'
                    viewBox='0 0 20 20'
                  >
                    <path
                      fillRule='evenodd'
                      d='M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z'
                      clipRule='evenodd'
                    />
                  </svg>
                  <span className='text-sm'>
                    Acceso a la plataforma digital
                  </span>
                </li>
                <li className='flex items-start gap-3'>
                  <svg
                    className='w-6 h-6 text-green-500 flex-shrink-0 mt-0.5'
                    fill='currentColor'
                    viewBox='0 0 20 20'
                  >
                    <path
                      fillRule='evenodd'
                      d='M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z'
                      clipRule='evenodd'
                    />
                  </svg>
                  <span className='text-sm'>Tarjeta de membresía digital</span>
                </li>
                <li className='flex items-start gap-3'>
                  <svg
                    className='w-6 h-6 text-green-500 flex-shrink-0 mt-0.5'
                    fill='currentColor'
                    viewBox='0 0 20 20'
                  >
                    <path
                      fillRule='evenodd'
                      d='M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z'
                      clipRule='evenodd'
                    />
                  </svg>
                  <span className='text-sm'>Directorio de miembros</span>
                </li>
                <li className='flex items-start gap-3'>
                  <svg
                    className='w-6 h-6 text-green-500 flex-shrink-0 mt-0.5'
                    fill='currentColor'
                    viewBox='0 0 20 20'
                  >
                    <path
                      fillRule='evenodd'
                      d='M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z'
                      clipRule='evenodd'
                    />
                  </svg>
                  <span className='text-sm'>Boletín mensual</span>
                </li>
                <li className='flex items-start gap-3'>
                  <svg
                    className='w-6 h-6 text-green-500 flex-shrink-0 mt-0.5'
                    fill='currentColor'
                    viewBox='0 0 20 20'
                  >
                    <path
                      fillRule='evenodd'
                      d='M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z'
                      clipRule='evenodd'
                    />
                  </svg>
                  <span className='text-sm'>Acceso a eventos públicos</span>
                </li>
              </ul>

              <button
                onClick={() => navigate(isLoggedIn ? '/socio' : '/register')}
                className='w-full px-6 py-3 border-2 border-primary text-primary rounded-xl hover:bg-primary hover:text-primary-foreground transition-colors font-semibold'
              >
                Seleccionar Plan
              </button>
            </div>

            {/* Professional Plan - Featured */}
            <div className='bg-primary text-primary-foreground rounded-2xl p-8 hover:shadow-2xl transition-all hover:-translate-y-2 relative'>
              <div className='absolute -top-4 left-1/2 transform -translate-x-1/2 bg-yellow-400 text-yellow-900 px-4 py-1 rounded-full text-sm font-bold'>
                Más Popular
              </div>

              <div className='text-center mb-6'>
                <h3 className='text-2xl font-bold mb-2'>Profesional</h3>
                <div className='text-4xl font-bold mb-2'>
                  $999<span className='text-lg opacity-80'>/año</span>
                </div>
                <p className='opacity-90'>Para profesionales activos</p>
              </div>

              <ul className='space-y-4 mb-8'>
                <li className='flex items-start gap-3'>
                  <svg
                    className='w-6 h-6 flex-shrink-0 mt-0.5'
                    fill='currentColor'
                    viewBox='0 0 20 20'
                  >
                    <path
                      fillRule='evenodd'
                      d='M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z'
                      clipRule='evenodd'
                    />
                  </svg>
                  <span className='text-sm font-medium'>
                    Todo lo del plan Básico
                  </span>
                </li>
                <li className='flex items-start gap-3'>
                  <svg
                    className='w-6 h-6 flex-shrink-0 mt-0.5'
                    fill='currentColor'
                    viewBox='0 0 20 20'
                  >
                    <path
                      fillRule='evenodd'
                      d='M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z'
                      clipRule='evenodd'
                    />
                  </svg>
                  <span className='text-sm'>Tarjeta física de membresía</span>
                </li>
                <li className='flex items-start gap-3'>
                  <svg
                    className='w-6 h-6 flex-shrink-0 mt-0.5'
                    fill='currentColor'
                    viewBox='0 0 20 20'
                  >
                    <path
                      fillRule='evenodd'
                      d='M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z'
                      clipRule='evenodd'
                    />
                  </svg>
                  <span className='text-sm'>Acceso a todos los eventos</span>
                </li>
                <li className='flex items-start gap-3'>
                  <svg
                    className='w-6 h-6 flex-shrink-0 mt-0.5'
                    fill='currentColor'
                    viewBox='0 0 20 20'
                  >
                    <path
                      fillRule='evenodd'
                      d='M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z'
                      clipRule='evenodd'
                    />
                  </svg>
                  <span className='text-sm'>Descuentos en cursos (20%)</span>
                </li>
                <li className='flex items-start gap-3'>
                  <svg
                    className='w-6 h-6 flex-shrink-0 mt-0.5'
                    fill='currentColor'
                    viewBox='0 0 20 20'
                  >
                    <path
                      fillRule='evenodd'
                      d='M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z'
                      clipRule='evenodd'
                    />
                  </svg>
                  <span className='text-sm'>Biblioteca digital completa</span>
                </li>
                <li className='flex items-start gap-3'>
                  <svg
                    className='w-6 h-6 flex-shrink-0 mt-0.5'
                    fill='currentColor'
                    viewBox='0 0 20 20'
                  >
                    <path
                      fillRule='evenodd'
                      d='M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z'
                      clipRule='evenodd'
                    />
                  </svg>
                  <span className='text-sm'>Certificado profesional</span>
                </li>
                <li className='flex items-start gap-3'>
                  <svg
                    className='w-6 h-6 flex-shrink-0 mt-0.5'
                    fill='currentColor'
                    viewBox='0 0 20 20'
                  >
                    <path
                      fillRule='evenodd'
                      d='M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z'
                      clipRule='evenodd'
                    />
                  </svg>
                  <span className='text-sm'>Soporte prioritario</span>
                </li>
              </ul>

              <button
                onClick={() => navigate(isLoggedIn ? '/socio' : '/register')}
                className='w-full px-6 py-3 bg-white text-primary rounded-xl hover:bg-gray-100 transition-colors font-semibold'
              >
                Seleccionar Plan
              </button>
            </div>

            {/* Premium Plan */}
            <div className='bg-card border-2 border-border rounded-2xl p-8 hover:shadow-xl transition-all hover:-translate-y-2'>
              <div className='text-center mb-6'>
                <h3 className='text-2xl font-bold mb-2'>Premium</h3>
                <div className='text-4xl font-bold text-primary mb-2'>
                  $1,999
                  <span className='text-lg text-muted-foreground'>/año</span>
                </div>
                <p className='text-muted-foreground'>Experiencia completa</p>
              </div>

              <ul className='space-y-4 mb-8'>
                <li className='flex items-start gap-3'>
                  <svg
                    className='w-6 h-6 text-green-500 flex-shrink-0 mt-0.5'
                    fill='currentColor'
                    viewBox='0 0 20 20'
                  >
                    <path
                      fillRule='evenodd'
                      d='M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z'
                      clipRule='evenodd'
                    />
                  </svg>
                  <span className='text-sm font-semibold'>
                    Todo lo del plan Profesional
                  </span>
                </li>
                <li className='flex items-start gap-3'>
                  <svg
                    className='w-6 h-6 text-green-500 flex-shrink-0 mt-0.5'
                    fill='currentColor'
                    viewBox='0 0 20 20'
                  >
                    <path
                      fillRule='evenodd'
                      d='M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z'
                      clipRule='evenodd'
                    />
                  </svg>
                  <span className='text-sm'>
                    Acceso VIP a eventos exclusivos
                  </span>
                </li>
                <li className='flex items-start gap-3'>
                  <svg
                    className='w-6 h-6 text-green-500 flex-shrink-0 mt-0.5'
                    fill='currentColor'
                    viewBox='0 0 20 20'
                  >
                    <path
                      fillRule='evenodd'
                      d='M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z'
                      clipRule='evenodd'
                    />
                  </svg>
                  <span className='text-sm'>
                    Cursos y certificaciones gratis
                  </span>
                </li>
                <li className='flex items-start gap-3'>
                  <svg
                    className='w-6 h-6 text-green-500 flex-shrink-0 mt-0.5'
                    fill='currentColor'
                    viewBox='0 0 20 20'
                  >
                    <path
                      fillRule='evenodd'
                      d='M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z'
                      clipRule='evenodd'
                    />
                  </svg>
                  <span className='text-sm'>Mentoría personalizada</span>
                </li>
                <li className='flex items-start gap-3'>
                  <svg
                    className='w-6 h-6 text-green-500 flex-shrink-0 mt-0.5'
                    fill='currentColor'
                    viewBox='0 0 20 20'
                  >
                    <path
                      fillRule='evenodd'
                      d='M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z'
                      clipRule='evenodd'
                    />
                  </svg>
                  <span className='text-sm'>
                    Perfil destacado en directorio
                  </span>
                </li>
                <li className='flex items-start gap-3'>
                  <svg
                    className='w-6 h-6 text-green-500 flex-shrink-0 mt-0.5'
                    fill='currentColor'
                    viewBox='0 0 20 20'
                  >
                    <path
                      fillRule='evenodd'
                      d='M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z'
                      clipRule='evenodd'
                    />
                  </svg>
                  <span className='text-sm'>Networking exclusivo</span>
                </li>
                <li className='flex items-start gap-3'>
                  <svg
                    className='w-6 h-6 text-green-500 flex-shrink-0 mt-0.5'
                    fill='currentColor'
                    viewBox='0 0 20 20'
                  >
                    <path
                      fillRule='evenodd'
                      d='M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z'
                      clipRule='evenodd'
                    />
                  </svg>
                  <span className='text-sm'>Asesoría legal y fiscal</span>
                </li>
                <li className='flex items-start gap-3'>
                  <svg
                    className='w-6 h-6 text-green-500 flex-shrink-0 mt-0.5'
                    fill='currentColor'
                    viewBox='0 0 20 20'
                  >
                    <path
                      fillRule='evenodd'
                      d='M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z'
                      clipRule='evenodd'
                    />
                  </svg>
                  <span className='text-sm'>Soporte dedicado 24/7</span>
                </li>
              </ul>

              <button
                onClick={() => navigate(isLoggedIn ? '/socio' : '/register')}
                className='w-full px-6 py-3 bg-primary text-primary-foreground rounded-xl hover:bg-primary/90 transition-colors font-semibold'
              >
                Seleccionar Plan
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id='como-funciona' className='py-20 bg-muted/50'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='text-center mb-16'>
            <h2 className='text-4xl font-bold mb-4'>Cómo Funciona</h2>
            <p className='text-xl text-muted-foreground'>
              Tres simples pasos para gestionar tu membresía
            </p>
          </div>

          <div className='grid md:grid-cols-3 gap-12'>
            <div className='text-center'>
              <div className='w-20 h-20 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-3xl font-bold mx-auto mb-6'>
                1
              </div>
              <h3 className='text-xl font-bold mb-3'>Crea tu Cuenta</h3>
              <p className='text-muted-foreground'>
                Regístrate con tus datos básicos para crear tu cuenta
              </p>
            </div>

            <div className='text-center'>
              <div className='w-20 h-20 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-3xl font-bold mx-auto mb-6'>
                2
              </div>
              <h3 className='text-xl font-bold mb-3'>Solicita tu Membresía</h3>
              <p className='text-muted-foreground'>
                Completa tu información profesional y selecciona tu plan
              </p>
            </div>

            <div className='text-center'>
              <div className='w-20 h-20 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-3xl font-bold mx-auto mb-6'>
                3
              </div>
              <h3 className='text-xl font-bold mb-3'>Gestiona tu Cuenta</h3>
              <p className='text-muted-foreground'>
                Accede a tu dashboard y gestiona tu membresía fácilmente
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Ventajas Exclusivas Section */}
      <section className='py-20 bg-gradient-to-br from-primary/10 via-background to-blue-500/10'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='text-center mb-16'>
            <h2 className='text-4xl font-bold mb-4'>
              Ventajas Exclusivas de tu Membresía
            </h2>
            <p className='text-xl text-muted-foreground'>
              Descubre beneficios únicos que harán crecer tu carrera profesional
            </p>
          </div>

          <div className='grid lg:grid-cols-2 gap-12 items-center'>
            <div className='space-y-8'>
              <div className='grid gap-6'>
                <div className='flex gap-4 p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-1'>
                  <div className='flex-shrink-0 w-12 h-12 bg-green-500/10 text-green-600 rounded-xl flex items-center justify-center'>
                    <svg
                      className='w-6 h-6'
                      fill='currentColor'
                      viewBox='0 0 20 20'
                    >
                      <path d='M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z' />
                    </svg>
                  </div>
                  <div>
                    <h3 className='text-xl font-bold mb-2'>
                      Networking de Alto Impacto
                    </h3>
                    <p className='text-muted-foreground'>
                      Conecta con líderes de industria y profesionales
                      influyentes en eventos exclusivos y sesiones de networking
                      dirigidas.
                    </p>
                  </div>
                </div>

                <div className='flex gap-4 p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-1'>
                  <div className='flex-shrink-0 w-12 h-12 bg-blue-500/10 text-blue-600 rounded-xl flex items-center justify-center'>
                    <svg
                      className='w-6 h-6'
                      fill='currentColor'
                      viewBox='0 0 20 20'
                    >
                      <path
                        fillRule='evenodd'
                        d='M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z'
                        clipRule='evenodd'
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className='text-xl font-bold mb-2'>
                      Desarrollo Profesional Continuo
                    </h3>
                    <p className='text-muted-foreground'>
                      Acceso ilimitado a webinars, cursos de actualización y
                      certificaciones con descuentos especiales para miembros.
                    </p>
                  </div>
                </div>

                <div className='flex gap-4 p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-1'>
                  <div className='flex-shrink-0 w-12 h-12 bg-purple-500/10 text-purple-600 rounded-xl flex items-center justify-center'>
                    <svg
                      className='w-6 h-6'
                      fill='currentColor'
                      viewBox='0 0 20 20'
                    >
                      <path d='M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z' />
                    </svg>
                  </div>
                  <div>
                    <h3 className='text-xl font-bold mb-2'>
                      Credencialización Premium
                    </h3>
                    <p className='text-muted-foreground'>
                      Tarjeta de membresía física y digital, certificado de
                      afiliación y badge digital para tu firma de correo y redes
                      profesionales.
                    </p>
                  </div>
                </div>

                <div className='flex gap-4 p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-1'>
                  <div className='flex-shrink-0 w-12 h-12 bg-orange-500/10 text-orange-600 rounded-xl flex items-center justify-center'>
                    <svg
                      className='w-6 h-6'
                      fill='currentColor'
                      viewBox='0 0 20 20'
                    >
                      <path
                        fillRule='evenodd'
                        d='M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z'
                        clipRule='evenodd'
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className='text-xl font-bold mb-2'>
                      Oportunidades de Negocio
                    </h3>
                    <p className='text-muted-foreground'>
                      Acceso a bolsa de trabajo exclusiva, proyectos de
                      consultoría y oportunidades de colaboración con empresas
                      asociadas.
                    </p>
                  </div>
                </div>
              </div>

              <div className='flex flex-wrap gap-4 pt-6'>
                <button
                  onClick={() => navigate(isLoggedIn ? '/socio' : '/register')}
                  className='px-6 py-3 bg-primary text-primary-foreground rounded-xl hover:bg-primary/90 transition-all hover:scale-105 font-semibold'
                >
                  {isLoggedIn ? 'Ver Mis Beneficios' : 'Descubrir Beneficios'}
                </button>
              </div>
            </div>

            <div className='relative'>
              <div className='absolute -top-6 -left-6 w-64 h-64 bg-primary/20 rounded-full blur-3xl'></div>
              <div className='absolute -bottom-6 -right-6 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl'></div>

              <div className='relative bg-white rounded-3xl shadow-2xl overflow-hidden'>
                <img
                  src='https://images.unsplash.com/photo-1576085898274-069be5a26c58?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687'
                  alt='Profesionales colaborando'
                  className='w-full h-64 object-cover'
                />
                <div className='p-6'>
                  <h3 className='text-2xl font-bold mb-3'>
                    Evento Exclusivo: Summit de Líderes 2024
                  </h3>
                  <p className='text-muted-foreground mb-4'>
                    Únete a este evento exclusivo para miembros donde podrás
                    conectar con los principales referentes de tu industria y
                    acceder a insights de valor.
                  </p>
                  <div className='flex items-center justify-between'>
                    <div className='flex items-center gap-2 text-sm text-muted-foreground'>
                      <svg
                        className='w-4 h-4'
                        fill='currentColor'
                        viewBox='0 0 20 20'
                      >
                        <path
                          fillRule='evenodd'
                          d='M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z'
                          clipRule='evenodd'
                        />
                      </svg>
                      <span>15 Noviembre, 2024</span>
                    </div>
                    <span className='px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-semibold'>
                      Exclusivo Miembros
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className='py-20 bg-primary text-primary-foreground text-center'>
        <div className='max-w-4xl mx-auto px-4 sm:px-6 lg:px-8'>
          <h2 className='text-4xl font-bold mb-4'>
            Únete al Colegio de Profesionales
          </h2>
          <p className='text-xl mb-8 opacity-90'>
            Forma parte de nuestra comunidad profesional y accede a todos los
            beneficios exclusivos
          </p>
          {isLoggedIn ? (
            <button
              onClick={() => navigate('/socio')}
              className='px-8 py-4 bg-white text-primary rounded-lg hover:bg-white/90 transition-colors text-lg font-semibold'
            >
              Ir a Mi Dashboard
            </button>
          ) : (
            <button
              onClick={() => navigate('/register')}
              className='px-8 py-4 bg-white text-primary rounded-lg hover:bg-white/90 transition-colors text-lg font-semibold'
            >
              Registrarse Ahora
            </button>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className='bg-muted py-12'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='grid md:grid-cols-4 gap-8 mb-8'>
            <div>
              <h5 className='font-bold mb-4'>Colegio de Profesionales</h5>
              <p className='text-sm text-muted-foreground'>
                Sistema de gestión de membresías profesionales
              </p>
            </div>
            <div>
              <h5 className='font-bold mb-4'>Navegación</h5>
              <ul className='space-y-2 text-sm'>
                <li>
                  <a
                    href='#inicio'
                    className='text-muted-foreground hover:text-foreground transition-colors'
                  >
                    Inicio
                  </a>
                </li>
                {!isLoggedIn && (
                  <>
                    <li>
                      <a
                        href='/login'
                        className='text-muted-foreground hover:text-foreground transition-colors'
                      >
                        Iniciar Sesión
                      </a>
                    </li>
                    <li>
                      <button
                        onClick={() => navigate('/register')}
                        className='text-muted-foreground hover:text-foreground transition-colors'
                      >
                        Registrarse
                      </button>
                    </li>
                  </>
                )}
                {isLoggedIn && (
                  <li>
                    <a
                      href='/socio'
                      className='text-muted-foreground hover:text-foreground transition-colors'
                    >
                      Mi Cuenta
                    </a>
                  </li>
                )}
              </ul>
            </div>
            <div>
              <h5 className='font-bold mb-4'>Soporte</h5>
              <ul className='space-y-2 text-sm'>
                <li>
                  <a
                    href='#'
                    className='text-muted-foreground hover:text-foreground transition-colors'
                  >
                    Ayuda
                  </a>
                </li>
                <li>
                  <a
                    href='#'
                    className='text-muted-foreground hover:text-foreground transition-colors'
                  >
                    Contacto
                  </a>
                </li>
                <li>
                  <a
                    href='#'
                    className='text-muted-foreground hover:text-foreground transition-colors'
                  >
                    FAQ
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h5 className='font-bold mb-4'>Legal</h5>
              <ul className='space-y-2 text-sm'>
                <li>
                  <a
                    href='#'
                    className='text-muted-foreground hover:text-foreground transition-colors'
                  >
                    Términos
                  </a>
                </li>
                <li>
                  <a
                    href='#'
                    className='text-muted-foreground hover:text-foreground transition-colors'
                  >
                    Privacidad
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className='border-t border-border pt-8 text-center text-sm text-muted-foreground'>
            <p>
              &copy; 2025 Colegio de Profesionales. Todos los derechos
              reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
