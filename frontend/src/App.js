import React, { useState, useEffect, useCallback } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route, Link, useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { Button } from "./components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./components/ui/card";
import { Input } from "./components/ui/input";
import { Label } from "./components/ui/label";
import { Textarea } from "./components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./components/ui/select";
import { Badge } from "./components/ui/badge";
import { Separator } from "./components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/ui/tabs";
import { Alert, AlertDescription } from "./components/ui/alert";
import { useToast } from "./hooks/use-toast";
import { Toaster } from "./components/ui/toaster";
import { Calendar, MapPin, Users, CheckCircle, XCircle, Clock, Phone, Instagram, Mail, Menu, X, ChevronLeft, ChevronRight } from "lucide-react";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "./components/ui/carousel";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

// Gallery images - Real Moto Trilha Barro Preto photos
const galleryImages = [
  // Real club photos - Moto Trilha Barro Preto
  "https://customer-assets.emergentagent.com/job_936f9a86-dc54-40d8-960d-4076b7195476/artifacts/ymxts1gt_WhatsApp%20Image%202025-08-28%20at%2021.19.04.jpeg",
  "https://customer-assets.emergentagent.com/job_936f9a86-dc54-40d8-960d-4076b7195476/artifacts/1u02zvlu_WhatsApp%20Image%202025-08-28%20at%2021.19.03%20%283%29.jpeg",
  "https://customer-assets.emergentagent.com/job_936f9a86-dc54-40d8-960d-4076b7195476/artifacts/ecfzgs8y_WhatsApp%20Image%202025-08-28%20at%2021.19.03%20%282%29.jpeg",
  "https://customer-assets.emergentagent.com/job_936f9a86-dc54-40d8-960d-4076b7195476/artifacts/fzq0jsm5_WhatsApp%20Image%202025-08-28%20at%2021.19.03%20%281%29.jpeg",
  "https://customer-assets.emergentagent.com/job_936f9a86-dc54-40d8-960d-4076b7195476/artifacts/edgqxw6n_WhatsApp%20Image%202025-08-28%20at%2021.19.03.jpeg",
  "https://customer-assets.emergentagent.com/job_936f9a86-dc54-40d8-960d-4076b7195476/artifacts/tfgrvh04_WhatsApp%20Image%202025-08-28%20at%2021.19.02%20%282%29.jpeg",
  "https://customer-assets.emergentagent.com/job_936f9a86-dc54-40d8-960d-4076b7195476/artifacts/n8a33zcq_WhatsApp%20Image%202025-08-28%20at%2021.19.02%20%281%29.jpeg",
  "https://customer-assets.emergentagent.com/job_936f9a86-dc54-40d8-960d-4076b7195476/artifacts/j5o6k7rf_WhatsApp%20Image%202025-08-28%20at%2021.19.02.jpeg",
  // Latest real club photos - Community events and adventures
  "https://customer-assets.emergentagent.com/job_936f9a86-dc54-40d8-960d-4076b7195476/artifacts/z4o5z956_WhatsApp%20Image%202025-08-28%20at%2021.19.01%20%281%29.jpeg",
  "https://customer-assets.emergentagent.com/job_936f9a86-dc54-40d8-960d-4076b7195476/artifacts/xftdrch2_WhatsApp%20Image%202025-08-28%20at%2021.19.01.jpeg",
  "https://customer-assets.emergentagent.com/job_936f9a86-dc54-40d8-960d-4076b7195476/artifacts/3tglz9o8_WhatsApp%20Image%202025-09-08%20at%2022.11.20%20%281%29.jpeg",
  "https://customer-assets.emergentagent.com/job_936f9a86-dc54-40d8-960d-4076b7195476/artifacts/vmef84cj_WhatsApp%20Image%202025-09-08%20at%2022.11.20.jpeg"
];

// Video links (Real Moto Trilha Barro Preto videos)
const videoLinks = [
  "https://customer-assets.emergentagent.com/job_936f9a86-dc54-40d8-960d-4076b7195476/artifacts/s14lglif_Lleg%C3%B3%20el%20gran%20d%C3%ADa%20.mp4",
  "https://customer-assets.emergentagent.com/job_936f9a86-dc54-40d8-960d-4076b7195476/artifacts/iv4hds3g_Sobre%20o%20nosso%20trilh%C3%A3o.mp4"
];

// Header Component
const Header = ({ isMenuOpen, setIsMenuOpen }) => {
  return (
    <header className="bg-slate-900 border-b border-amber-500/20 sticky top-0 z-50 backdrop-blur-sm bg-slate-900/95">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center space-x-3">
            <img 
              src="https://customer-assets.emergentagent.com/job_936f9a86-dc54-40d8-960d-4076b7195476/artifacts/mn1a9xzq_logo.jpeg" 
              alt="Moto Trilha Barro Preto" 
              className="h-12 w-auto rounded-lg"
            />
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold text-amber-400">Moto Trilha</h1>
              <p className="text-sm text-amber-200">Barro Preto</p>
            </div>
          </Link>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link to="/" className="text-amber-100 hover:text-amber-400 transition-colors font-medium">Início</Link>
            <Link to="/events" className="text-amber-100 hover:text-amber-400 transition-colors font-medium">Eventos</Link>
            <Link to="/lookup" className="text-amber-100 hover:text-amber-400 transition-colors font-medium">Consultar</Link>
            <Link to="/registrations" className="text-amber-100 hover:text-amber-400 transition-colors font-medium">Inscritos</Link>
            <Link to="/admin" className="text-amber-100 hover:text-amber-400 transition-colors font-medium">Admin</Link>
          </nav>
          
          {/* Mobile menu button */}
          <button 
            className="md:hidden text-amber-400"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        
        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden py-4 border-t border-amber-500/20">
            <div className="flex flex-col space-y-4">
              <Link to="/" className="text-amber-100 hover:text-amber-400 transition-colors font-medium" onClick={() => setIsMenuOpen(false)}>Início</Link>
              <Link to="/events" className="text-amber-100 hover:text-amber-400 transition-colors font-medium" onClick={() => setIsMenuOpen(false)}>Eventos</Link>
              <Link to="/lookup" className="text-amber-100 hover:text-amber-400 transition-colors font-medium" onClick={() => setIsMenuOpen(false)}>Consultar</Link>
              <Link to="/registrations" className="text-amber-100 hover:text-amber-400 transition-colors font-medium" onClick={() => setIsMenuOpen(false)}>Inscritos</Link>
              <Link to="/admin" className="text-amber-100 hover:text-amber-400 transition-colors font-medium" onClick={() => setIsMenuOpen(false)}>Admin</Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

// Footer Component
const Footer = () => {
  return (
    <footer className="bg-slate-900 border-t border-amber-500/20 py-8">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-amber-400 font-bold text-lg mb-4">Moto Trilha Barro Preto</h3>
            <p className="text-amber-100 text-sm leading-relaxed">
              Clube dedicado à paixão pelas trilhas e aventuras off-road. 
              Junte-se a nós em Santa Teresa - PY.
            </p>
          </div>
          
          <div>
            <h4 className="text-amber-400 font-semibold mb-4">Contato</h4>
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-amber-100 text-sm">
                <Phone size={16} />
                <span>(95) 99999-9999</span>
              </div>
              <div className="flex items-center space-x-2 text-amber-100 text-sm">
                <Mail size={16} />
                <span>jose85.sti57@gmail.com</span>
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="text-amber-400 font-semibold mb-4">Redes Sociais</h4>
            <div className="flex space-x-4">
              <a 
                href="https://www.instagram.com/moto_trilha_barro_preto/?igsh=MWoyc2QxNXkzaTJ3YQ%3D%3D" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-100 hover:text-amber-400 transition-colors"
              >
                <Instagram size={20} />
              </a>
            </div>
          </div>
        </div>
        
        <Separator className="my-8 bg-amber-500/20" />
        
        <div className="text-center text-amber-200 text-sm">
          <p>&copy; 2024 Moto Trilha Barro Preto. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

// Home Component
const Home = () => {
  const [events, setEvents] = useState([]);
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await axios.get(`${API}/events`);
        setEvents(response.data.slice(0, 1)); // Show only next event
      } catch (error) {
        console.error('Error fetching events:', error);
      }
    };
    fetchEvents();
  }, []);

  const openLightbox = (image, index) => {
    setSelectedImage(image);
    setSelectedImageIndex(index);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
    setSelectedImageIndex(0);
  };

  const nextImage = () => {
    const nextIndex = (selectedImageIndex + 1) % galleryImages.length;
    setSelectedImageIndex(nextIndex);
    setSelectedImage(galleryImages[nextIndex]);
  };

  const prevImage = () => {
    const prevIndex = selectedImageIndex === 0 ? galleryImages.length - 1 : selectedImageIndex - 1;
    setSelectedImageIndex(prevIndex);
    setSelectedImage(galleryImages[prevIndex]);
  };

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (selectedImage) {
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowRight' || e.key === 'Enter') nextImage();
        if (e.key === 'ArrowLeft') prevImage();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [selectedImage, selectedImageIndex]);

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Hero Section */}
      <section className="relative h-[70vh] bg-gradient-to-br from-slate-900 via-slate-800 to-amber-900/20 flex items-center">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{
            backgroundImage: `url(https://customer-assets.emergentagent.com/job_936f9a86-dc54-40d8-960d-4076b7195476/artifacts/5ltmftm7_SaveClip.App_469223609_1238350510603333_2735364224202298040_n.jpg)`
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 to-slate-900/40" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl">
            <h1 className="text-5xl md:text-7xl font-bold text-amber-400 mb-6 tracking-tight">
              Moto Trilha
              <span className="block text-amber-200">Barro Preto</span>
            </h1>
            <p className="text-xl md:text-2xl text-amber-100 mb-8 leading-relaxed">
              Tradição, amizade e emoção sobre duas rodas! O Moto Trilha Barro Preto convida você a explorar as melhores trilhas de Santa Teresa – PY e viver experiências únicas.
            </p>
            {events.length > 0 && (
              <Link to="/events">
                <Button className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold text-lg px-8 py-4 rounded-xl shadow-lg transform hover:scale-105 transition-all duration-200">
                  Ver Próximo Evento
                </Button>
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-16 bg-slate-900">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-amber-400 text-center mb-12">Galeria</h2>
          
          <div className="max-w-4xl mx-auto">
            <Carousel className="w-full" opts={{ align: "start", loop: true }}>
              <CarouselContent>
                {galleryImages.map((image, index) => (
                  <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                    <div className="p-1">
                      <div 
                        className="group relative aspect-square overflow-hidden rounded-xl cursor-pointer transform hover:scale-105 transition-all duration-300"
                        onClick={() => openLightbox(image, index)}
                      >
                        <img 
                          src={image} 
                          alt={`Aventura ${index + 1}`}
                          className="w-full h-full object-cover group-hover:brightness-110 transition-all duration-300"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <div className="bg-amber-500 text-slate-900 rounded-full p-2">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="left-4 bg-slate-800 border-amber-500/20 text-amber-400 hover:bg-amber-500 hover:text-slate-900" />
              <CarouselNext className="right-4 bg-slate-800 border-amber-500/20 text-amber-400 hover:bg-amber-500 hover:text-slate-900" />
            </Carousel>
          </div>
        </div>
      </section>

      {/* Videos Section */}
      <section className="py-16 bg-slate-800">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-amber-400 text-center mb-12">Vídeos em Ação</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {videoLinks.map((video, index) => (
              <div key={index} className="aspect-video rounded-xl overflow-hidden shadow-2xl">
                <video
                  src={video}
                  title={`Vídeo ${index + 1}`}
                  className="w-full h-full object-cover"
                  controls
                  preload="metadata"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 bg-slate-900">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-amber-400 mb-8">Sobre o Clube</h2>
            <p className="text-lg text-amber-100 leading-relaxed mb-8">
              Fundado em Santa Teresa – PY, o Moto Trilha Barro Preto nasceu para unir amantes do off-road em um ambiente de companheirismo, adrenalina e respeito. Organizamos eventos e trilhas que acolhem desde iniciantes até pilotos experientes, sempre valorizando a amizade e a paixão pelas motos.
            </p>
            <div className="grid md:grid-cols-2 gap-8 mt-12">
              <div className="text-center">
                <MapPin className="mx-auto mb-4 text-amber-400" size={48} />
                <h3 className="text-xl font-bold text-amber-400 mb-2">Localização</h3>
                <p className="text-amber-100">Santa Teresa - Paraguai</p>
              </div>
              <div className="text-center">
                <Calendar className="mx-auto mb-4 text-amber-400" size={48} />
                <h3 className="text-xl font-bold text-amber-400 mb-2">Eventos</h3>
                <p className="text-amber-100">Consulte</p>
              </div>
            </div>
            
            <div className="text-center mt-8">
              <h4 className="text-amber-400 font-semibold mb-4">Siga-nos no Instagram</h4>
              <a 
                href="https://www.instagram.com/moto_trilha_barro_preto/?igsh=MWoyc2QxNXkzaTJ3YQ%3D%3D" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-100 hover:text-amber-400 transition-colors inline-flex items-center space-x-2"
              >
                <Instagram size={24} />
                <span>@moto_trilha_barro_preto</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-4 animate-in fade-in duration-200"
          onClick={closeLightbox}
        >
          <div className="relative max-w-4xl max-h-full w-full h-full flex items-center justify-center">
            {/* Close button */}
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 z-60 bg-slate-800/80 hover:bg-slate-700 text-amber-400 rounded-full p-2 transition-all duration-150 hover:scale-110"
              aria-label="Fechar galeria"
            >
              <X size={24} />
            </button>

            {/* Previous button */}
            <button
              onClick={(e) => { e.stopPropagation(); prevImage(); }}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 z-60 bg-slate-800/80 hover:bg-slate-700 text-amber-400 rounded-full p-3 transition-all duration-150 hover:scale-110"
              aria-label="Imagem anterior"
            >
              <ChevronLeft size={32} />
            </button>

            {/* Next button */}
            <button
              onClick={(e) => { e.stopPropagation(); nextImage(); }}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 z-60 bg-slate-800/80 hover:bg-slate-700 text-amber-400 rounded-full p-3 transition-all duration-150 hover:scale-110"
              aria-label="Próxima imagem"
            >
              <ChevronRight size={32} />
            </button>

            {/* Image */}
            <img 
              src={selectedImage} 
              alt={`Imagem ${selectedImageIndex + 1} de ${galleryImages.length}`}
              className="max-w-full max-h-full object-contain rounded-lg animate-in zoom-in duration-200"
              onClick={(e) => e.stopPropagation()}
            />

            {/* Image counter */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-60 bg-slate-800/80 text-amber-400 px-4 py-2 rounded-full">
              {selectedImageIndex + 1} / {galleryImages.length}
            </div>

            {/* Navigation hint */}
            <div className="absolute bottom-4 right-4 z-60 bg-slate-800/80 text-amber-200 text-sm px-3 py-1 rounded">
              Use as setas, Enter ou ESC para navegar
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Events Component
const Events = () => {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await axios.get(`${API}/events`);
        setEvents(response.data);
      } catch (error) {
        console.error('Error fetching events:', error);
      }
    };
    fetchEvents();
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-amber-400 text-center mb-12">Eventos</h1>
        
        {events.length === 0 ? (
          <div className="text-center text-amber-100">
            <p className="text-xl">Nenhum evento disponível no momento.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map((event) => (
              <Card key={event.id} className="bg-slate-800 border-amber-500/20 hover:border-amber-500/40 transition-all duration-300 transform hover:scale-105">
                {event.flyer_url && (
                  <div className="relative h-64 overflow-hidden rounded-t-lg">
                    <img 
                      src={event.flyer_url} 
                      alt={`Flyer - ${event.title}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="text-amber-400">{event.title}</CardTitle>
                  <CardDescription className="text-amber-100">{event.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-2 text-amber-100">
                      <Calendar size={16} />
                      <span>{new Date(event.date).toLocaleDateString('pt-BR')}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-amber-100">
                      <MapPin size={16} />
                      <span>{event.location}</span>
                    </div>
                    <div className="text-2xl font-bold text-amber-400">
                      ₲ {event.price.toLocaleString('es-PY')}
                    </div>
                    <Link to={`/register/${event.id}`}>
                      <Button className="w-full bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold">
                        Fazer Inscrição
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// Registration Component
const Registration = () => {
  const { eventId } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [event, setEvent] = useState(null);
  const [nextValue, setNextValue] = useState(null);
  const [formData, setFormData] = useState({
    full_name: '',
    document: '',
    shirt_size: '',
    motorcycle_model: '',
    city: '',
    group: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [registrationResult, setRegistrationResult] = useState(null);
  const [paymentConfig, setPaymentConfig] = useState(null);

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const response = await axios.get(`${API}/events/${eventId}`);
        setEvent(response.data);
      } catch (error) {
        console.error('Error fetching event:', error);
        toast({
          title: "Erro",
          description: "Evento não encontrado.",
          variant: "destructive",
        });
        navigate('/events');
      }
    };

    const fetchNextValue = async () => {
      try {
        const response = await axios.get(`${API}/events/${eventId}/next-value`);
        setNextValue(response.data.next_value);
      } catch (error) {
        console.error('Error fetching next value:', error);
      }
    };

    const fetchPaymentConfig = async () => {
      try {
        const response = await axios.get(`${API}/payment-config`);
        setPaymentConfig(response.data);
      } catch (error) {
        console.error('Error fetching payment config:', error);
      }
    };

    fetchEvent();
    fetchNextValue();
    fetchPaymentConfig();
  }, [eventId, navigate, toast]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await axios.post(`${API}/registrations`, {
        ...formData,
        event_id: eventId
      });
      
      setRegistrationResult(response.data);
      toast({
        title: "Inscrição realizada!",
        description: `Seu número de inscrição é: ${response.data.registration_number}`,
      });
    } catch (error) {
      toast({
        title: "Erro na inscrição",
        description: error.response?.data?.detail || "Erro interno do servidor",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!event) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="text-amber-400 text-xl">Carregando...</div>
      </div>
    );
  }

  if (registrationResult && paymentConfig) {
    return (
      <div className="min-h-screen bg-slate-950 py-8">
        <div className="container mx-auto px-4 max-w-2xl">
          <Card className="bg-slate-800 border-amber-500/20">
            <CardHeader className="text-center">
              <CardTitle className="text-amber-400 text-2xl">Inscrição Confirmada!</CardTitle>
              <div className="text-4xl font-bold text-amber-400 mt-4">
                #{registrationResult.registration_number}
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <Alert className="border-amber-500/20 bg-amber-500/10">
                <AlertDescription className="text-amber-100">
                  Sua inscrição foi registrada com sucesso! Agora complete o pagamento para garantir sua vaga.
                </AlertDescription>
              </Alert>

              <div className="bg-slate-900 p-6 rounded-lg">
                <h3 className="text-amber-400 font-bold text-lg mb-4">Instruções de Pagamento</h3>
                
                {/* Valor a pagar */}
                <div className="bg-amber-400/20 border border-amber-400/40 rounded p-4 mb-6 text-center">
                  <div className="text-amber-100 text-sm mb-1">Valor exato a pagar:</div>
                  <div className="text-amber-400 font-bold text-3xl">
                    ₲ {registrationResult.registration_number}
                  </div>
                </div>
                
                {/* Mensagem simples */}
                <div className="bg-amber-500/10 border border-amber-500/30 rounded p-4 mb-6">
                  <p className="text-amber-100">
                    🔹 Realize o pagamento no valor exato informado.
                  </p>
                </div>
                
                {/* Dados bancários completos */}
                <div className="bg-slate-800 border border-amber-500/20 rounded p-4">
                  <h4 className="text-amber-400 font-bold text-lg mb-4">Dados Bancários</h4>
                  <div className="space-y-2 text-amber-100">
                    <div><strong>Titular:</strong> {paymentConfig.titular}</div>
                    <div><strong>CI:</strong> {paymentConfig.ci}</div>
                    <div><strong>Entidad:</strong> {paymentConfig.entidad}</div>
                    <div><strong>N° de cuenta:</strong> {paymentConfig.numero_conta}</div>
                    <div><strong>Moneda:</strong> {paymentConfig.moneda}</div>
                    <div><strong>Alias:</strong> {paymentConfig.alias}</div>
                    <div><strong>PIX:</strong> {paymentConfig.pix}</div>
                  </div>
                  
                  <Separator className="bg-amber-500/20 my-4" />
                  
                  <div className="bg-amber-500/10 border border-amber-500/30 rounded p-3">
                    <p className="text-amber-200 text-sm font-semibold">
                      📱 Enviar comprovante WhatsApp: {paymentConfig.whatsapp}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <Button 
                  onClick={() => navigate('/events')}
                  variant="outline"
                  className="flex-1"
                >
                  Voltar aos Eventos
                </Button>
                <Button 
                  onClick={() => navigate('/lookup')}
                  className="flex-1 bg-amber-500 hover:bg-amber-600 text-slate-900"
                >
                  Consultar Inscrição
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 py-8">
      <div className="container mx-auto px-4 max-w-2xl">
        <Card className="bg-slate-800 border-amber-500/20">
          <CardHeader>
            <CardTitle className="text-amber-400 text-2xl">{event.title}</CardTitle>
            <CardDescription className="text-amber-100">
              {event.description} • {new Date(event.date).toLocaleDateString('pt-BR')} • ₲ {nextValue || `${Math.floor(event.price/1000)}.001`}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {event.flyer_url && (
              <div className="mb-6">
                <img 
                  src={event.flyer_url} 
                  alt={`Flyer - ${event.title}`}
                  className="w-full max-w-md mx-auto rounded-lg shadow-lg"
                />
              </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="full_name" className="text-amber-400">Nome Completo *</Label>
                <Input
                  id="full_name"
                  value={formData.full_name}
                  onChange={(e) => setFormData({...formData, full_name: e.target.value})}
                  required
                  className="bg-slate-900 border-amber-500/20 text-amber-100"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="document" className="text-amber-400">Documento (CPF ou C.I.) *</Label>
                <Input
                  id="document"
                  value={formData.document}
                  onChange={(e) => setFormData({...formData, document: e.target.value})}
                  required
                  className="bg-slate-900 border-amber-500/20 text-amber-100"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="shirt_size" className="text-amber-400">Tamanho da Camisa *</Label>
                <Select onValueChange={(value) => setFormData({...formData, shirt_size: value})}>
                  <SelectTrigger className="bg-slate-900 border-amber-500/20 text-amber-100">
                    <SelectValue placeholder="Selecione o tamanho" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="P">P</SelectItem>
                    <SelectItem value="M">M</SelectItem>
                    <SelectItem value="G">G</SelectItem>
                    <SelectItem value="GG">GG</SelectItem>
                    <SelectItem value="XL">XL</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="motorcycle_model" className="text-amber-400">Modelo da Moto</Label>
                <Input
                  id="motorcycle_model"
                  value={formData.motorcycle_model}
                  onChange={(e) => setFormData({...formData, motorcycle_model: e.target.value})}
                  className="bg-slate-900 border-amber-500/20 text-amber-100"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="city" className="text-amber-400">Cidade</Label>
                <Input
                  id="city"
                  value={formData.city}
                  onChange={(e) => setFormData({...formData, city: e.target.value})}
                  className="bg-slate-900 border-amber-500/20 text-amber-100"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="group" className="text-amber-400">Grupo/Equipe</Label>
                <Input
                  id="group"
                  value={formData.group}
                  onChange={(e) => setFormData({...formData, group: e.target.value})}
                  className="bg-slate-900 border-amber-500/20 text-amber-100"
                />
              </div>

              <Button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold py-3"
              >
                {isSubmitting ? 'Processando...' : 'Confirmar Inscrição'}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

// Lookup Component
const Lookup = () => {
  const [document, setDocument] = useState('');
  const [eventId, setEventId] = useState('');
  const [events, setEvents] = useState([]);
  const [registration, setRegistration] = useState(null);
  const [event, setEvent] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({});
  const { toast } = useToast();

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await axios.get(`${API}/events`);
        setEvents(response.data);
      } catch (error) {
        console.error('Error fetching events:', error);
      }
    };
    fetchEvents();
  }, []);

  const handleLookup = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.get(`${API}/registrations/lookup/${document}?event_id=${eventId}`);
      setRegistration(response.data.registration);
      setEvent(response.data.event);
      setEditData({
        full_name: response.data.registration.full_name,
        shirt_size: response.data.registration.shirt_size,
        motorcycle_model: response.data.registration.motorcycle_model,
        city: response.data.registration.city,
        group: response.data.registration.group
      });
    } catch (error) {
      toast({
        title: "Inscrição não encontrada",
        description: "Verifique o documento e evento selecionado.",
        variant: "destructive",
      });
      setRegistration(null);
      setEvent(null);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`${API}/registrations/${document}/${eventId}`, editData);
      toast({
        title: "Dados atualizados",
        description: "Suas informações foram atualizadas com sucesso.",
      });
      setRegistration({...registration, ...editData});
      setIsEditing(false);
    } catch (error) {
      toast({
        title: "Erro ao atualizar",
        description: "Não foi possível atualizar os dados.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 py-8">
      <div className="container mx-auto px-4 max-w-2xl">
        <h1 className="text-4xl font-bold text-amber-400 text-center mb-12">Consultar Inscrição</h1>
        
        <Card className="bg-slate-800 border-amber-500/20 mb-8">
          <CardHeader>
            <CardTitle className="text-amber-400">Buscar Inscrição</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLookup} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="document" className="text-amber-400">Documento (CPF ou C.I.)</Label>
                <Input
                  id="document"
                  value={document}
                  onChange={(e) => setDocument(e.target.value)}
                  required
                  className="bg-slate-900 border-amber-500/20 text-amber-100"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="event" className="text-amber-400">Evento</Label>
                <Select onValueChange={setEventId}>
                  <SelectTrigger className="bg-slate-900 border-amber-500/20 text-amber-100">
                    <SelectValue placeholder="Selecione o evento" />
                  </SelectTrigger>
                  <SelectContent>
                    {events.map((event) => (
                      <SelectItem key={event.id} value={event.id}>
                        {event.title} - {new Date(event.date).toLocaleDateString('pt-BR')}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <Button type="submit" className="w-full bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold">
                Buscar Inscrição
              </Button>
            </form>
          </CardContent>
        </Card>

        {registration && event && (
          <Card className="bg-slate-800 border-amber-500/20">
            <CardHeader>
              <CardTitle className="text-amber-400">Inscrição Encontrada</CardTitle>
              <div className="text-2xl font-bold text-amber-400">
                #{registration.registration_number}
              </div>
            </CardHeader>
            <CardContent>
              {!isEditing ? (
                <div className="space-y-4">
                  <div><strong className="text-amber-400">Evento:</strong> <span className="text-amber-100">{event.title}</span></div>
                  <div><strong className="text-amber-400">Nome:</strong> <span className="text-amber-100">{registration.full_name}</span></div>
                  <div><strong className="text-amber-400">Documento:</strong> <span className="text-amber-100">{registration.document}</span></div>
                  <div><strong className="text-amber-400">Tamanho da Camisa:</strong> <span className="text-amber-100">{registration.shirt_size}</span></div>
                  <div><strong className="text-amber-400">Modelo da Moto:</strong> <span className="text-amber-100">{registration.motorcycle_model}</span></div>
                  <div><strong className="text-amber-400">Cidade:</strong> <span className="text-amber-100">{registration.city}</span></div>
                  <div><strong className="text-amber-400">Grupo:</strong> <span className="text-amber-100">{registration.group}</span></div>
                  <div><strong className="text-amber-400">Valor:</strong> <span className="text-amber-100">₲ {event.price.toLocaleString('es-PY')}</span></div>
                  <div className="flex items-center space-x-2">
                    <strong className="text-amber-400">Status:</strong>
                    {registration.payment_status === 'paid' ? (
                      <Badge className="bg-green-500/20 text-green-400 border-green-500/20">
                        <CheckCircle size={16} className="mr-1" />
                        Pago
                      </Badge>
                    ) : (
                      <Badge className="bg-red-500/20 text-red-400 border-red-500/20">
                        <XCircle size={16} className="mr-1" />
                        Não Pago
                      </Badge>
                    )}
                  </div>
                  
                  <Button 
                    onClick={() => setIsEditing(true)}
                    className="w-full bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold mt-6"
                  >
                    Editar Dados
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleUpdate} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="edit_name" className="text-amber-400">Nome Completo</Label>
                    <Input
                      id="edit_name"
                      value={editData.full_name}
                      onChange={(e) => setEditData({...editData, full_name: e.target.value})}
                      className="bg-slate-900 border-amber-500/20 text-amber-100"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="edit_shirt" className="text-amber-400">Tamanho da Camisa</Label>
                    <Select onValueChange={(value) => setEditData({...editData, shirt_size: value})} defaultValue={editData.shirt_size}>
                      <SelectTrigger className="bg-slate-900 border-amber-500/20 text-amber-100">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="P">P</SelectItem>
                        <SelectItem value="M">M</SelectItem>
                        <SelectItem value="G">G</SelectItem>
                        <SelectItem value="GG">GG</SelectItem>
                        <SelectItem value="XL">XL</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="edit_moto" className="text-amber-400">Modelo da Moto</Label>
                    <Input
                      id="edit_moto"
                      value={editData.motorcycle_model}
                      onChange={(e) => setEditData({...editData, motorcycle_model: e.target.value})}
                      className="bg-slate-900 border-amber-500/20 text-amber-100"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="edit_city" className="text-amber-400">Cidade</Label>
                    <Input
                      id="edit_city"
                      value={editData.city}
                      onChange={(e) => setEditData({...editData, city: e.target.value})}
                      className="bg-slate-900 border-amber-500/20 text-amber-100"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="edit_group" className="text-amber-400">Grupo</Label>
                    <Input
                      id="edit_group"
                      value={editData.group}
                      onChange={(e) => setEditData({...editData, group: e.target.value})}
                      className="bg-slate-900 border-amber-500/20 text-amber-100"
                    />
                  </div>
                  
                  <div className="flex gap-4">
                    <Button 
                      type="button"
                      onClick={() => setIsEditing(false)}
                      variant="outline"
                      className="flex-1"
                    >
                      Cancelar
                    </Button>
                    <Button 
                      type="submit"
                      className="flex-1 bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold"
                    >
                      Salvar
                    </Button>
                  </div>
                </form>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

// Public Registrations Component
const PublicRegistrations = () => {
  const [events, setEvents] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [registrations, setRegistrations] = useState([]);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await axios.get(`${API}/events`);
        setEvents(response.data);
        // Automatically select the first/main event
        if (response.data.length > 0) {
          setSelectedEvent(response.data[0]);
        }
      } catch (error) {
        console.error('Error fetching events:', error);
      }
    };
    fetchEvents();
  }, []);

  useEffect(() => {
    if (selectedEvent) {
      const fetchRegistrations = async () => {
        try {
          const response = await axios.get(`${API}/registrations/public/${selectedEvent.id}`);
          setRegistrations(response.data);
        } catch (error) {
          console.error('Error fetching registrations:', error);
        }
      };
      fetchRegistrations();
    }
  }, [selectedEvent]);

  return (
    <div className="min-h-screen bg-slate-950 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-amber-400 text-center mb-12">Lista de Inscritos</h1>
        
        <div className="max-w-4xl mx-auto">
          {selectedEvent ? (
            <Card className="bg-slate-800 border-amber-500/20">
              <CardHeader>
                <CardTitle className="text-amber-400">{selectedEvent.title}</CardTitle>
                <CardDescription className="text-amber-100">
                  {new Date(selectedEvent.date).toLocaleDateString('pt-BR')} • {selectedEvent.location} • Total de inscritos: {registrations.length}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {registrations.length === 0 ? (
                  <p className="text-amber-100 text-center py-8">Nenhuma inscrição encontrada para este evento.</p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-amber-500/20">
                          <th className="text-left text-amber-400 pb-2">Nome</th>
                          <th className="text-left text-amber-400 pb-2">Cidade</th>
                          <th className="text-left text-amber-400 pb-2">Grupo</th>
                          <th className="text-left text-amber-400 pb-2">Data</th>
                          <th className="text-left text-amber-400 pb-2">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {registrations.map((reg, index) => (
                          <tr key={index} className="border-b border-amber-500/10">
                            <td className="text-amber-100 py-3">{reg.full_name}</td>
                            <td className="text-amber-100 py-3">{reg.city}</td>
                            <td className="text-amber-100 py-3">{reg.group}</td>
                            <td className="text-amber-100 py-3">{reg.created_at}</td>
                            <td className="py-3">
                              {reg.payment_status === 'paid' ? (
                                <CheckCircle className="text-green-400" size={20} />
                              ) : (
                                <XCircle className="text-red-400" size={20} />
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </CardContent>
            </Card>
          ) : (
            <div className="text-center text-amber-100">
              <p className="text-xl">Nenhum evento disponível no momento.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Admin Component
const Admin = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [events, setEvents] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [registrations, setRegistrations] = useState([]);
  const [isCreatingEvent, setIsCreatingEvent] = useState(false);
  const [isEditingEvent, setIsEditingEvent] = useState(false);
  const [eventForm, setEventForm] = useState({
    title: '',
    description: '',
    date: '',
    location: '',
    price: '',
    prefix: '250',
    status: 'published',
    flyer_url: ''
  });
  const { toast } = useToast();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(`${API}/admin/login`, loginData);
      localStorage.setItem('admin_token', response.data.access_token);
      axios.defaults.headers.common['Authorization'] = `Bearer ${response.data.access_token}`;
      setIsLoggedIn(true);
      toast({
        title: "Login realizado",
        description: "Bem-vindo ao painel administrativo.",
      });
    } catch (error) {
      toast({
        title: "Erro no login",
        description: "Credenciais inválidas.",
        variant: "destructive",
      });
    }
  };

  const fetchEvents = async () => {
    try {
      const response = await axios.get(`${API}/admin/events`);
      setEvents(response.data);
    } catch (error) {
      console.error('Error fetching events:', error);
    }
  };

  const fetchRegistrations = async (eventId) => {
    try {
      const response = await axios.get(`${API}/admin/registrations/${eventId}`);
      setRegistrations(response.data);
    } catch (error) {
      console.error('Error fetching registrations:', error);
    }
  };

  const handleCreateEvent = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API}/admin/events`, {
        ...eventForm,
        price: parseFloat(eventForm.price)
      });
      toast({
        title: "Evento criado",
        description: "Evento criado com sucesso.",
      });
      setIsCreatingEvent(false);
      setEventForm({
        title: '',
        description: '',
        date: '',
        location: '',
        price: '',
        prefix: '250',
        status: 'published',
        flyer_url: ''
      });
      fetchEvents();
    } catch (error) {
      toast({
        title: "Erro",
        description: "Não foi possível criar o evento.",
        variant: "destructive",
      });
    }
  };

  const handleEditEvent = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`${API}/admin/events/${selectedEvent.id}`, {
        ...eventForm,
        price: parseFloat(eventForm.price)
      });
      toast({
        title: "Evento atualizado",
        description: "Evento atualizado com sucesso.",
      });
      setIsEditingEvent(false);
      setSelectedEvent(null);
      fetchEvents();
    } catch (error) {
      toast({
        title: "Erro",
        description: "Não foi possível atualizar o evento.",
        variant: "destructive",
      });
    }
  };

  const handleDeleteEvent = async (eventId) => {
    if (window.confirm('Tem certeza que deseja excluir este evento?')) {
      try {
        const token = localStorage.getItem('admin_token');
        if (!token) {
          toast({
            title: "Erro de autenticação",
            description: "Token de acesso não encontrado. Faça login novamente.",
            variant: "destructive",
          });
          return;
        }
        
        await axios.delete(`${API}/admin/events/${eventId}`, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        
        toast({
          title: "Evento excluído",
          description: "Evento excluído com sucesso.",
        });
        fetchEvents();
      } catch (error) {
        console.error('Delete error:', error.response);
        const errorMessage = error.response?.data?.detail || error.message || "Não foi possível excluir o evento.";
        toast({
          title: "Erro na exclusão",
          description: errorMessage,
          variant: "destructive",
        });
      }
    }
  };

  const startEditEvent = (event) => {
    setEventForm({
      title: event.title,
      description: event.description,
      date: event.date,
      location: event.location,
      price: event.price.toString(),
      prefix: event.prefix,
      status: event.status,
      flyer_url: event.flyer_url || ''
    });
    setSelectedEvent(event);
    setIsEditingEvent(true);
  };

  const togglePaymentStatus = async (registrationId, currentStatus) => {
    const newStatus = currentStatus === 'paid' ? 'not_paid' : 'paid';
    try {
      await axios.put(`${API}/admin/registrations/${registrationId}/payment?status=${newStatus}`);
      toast({
        title: "Status atualizado",
        description: `Pagamento marcado como ${newStatus === 'paid' ? 'pago' : 'não pago'}.`,
      });
      if (selectedEvent) {
        fetchRegistrations(selectedEvent.id);
      }
    } catch (error) {
      toast({
        title: "Erro",
        description: "Não foi possível atualizar o status.",
        variant: "destructive",
      });
    }
  };

  const handleDeleteRegistration = async (registrationId, participantName) => {
    // Primeira confirmação
    const firstConfirm = window.confirm(
      `Tem certeza que deseja excluir a inscrição de "${participantName}"?\n\nEsta ação removerá todos os dados do participante.`
    );
    
    if (!firstConfirm) return;
    
    // Segunda confirmação (mais enfática)
    const secondConfirm = window.confirm(
      `⚠️ ATENÇÃO: AÇÃO IRREVERSÍVEL! ⚠️\n\nConfirma a exclusão DEFINITIVA da inscrição de "${participantName}"?\n\nTodos os dados serão perdidos permanentemente!\n\nClique "OK" apenas se tem ABSOLUTA CERTEZA.`
    );
    
    if (!secondConfirm) return;
    
    try {
      await axios.delete(`${API}/admin/registrations/${registrationId}`);
      toast({
        title: "Inscrição excluída",
        description: `A inscrição de "${participantName}" foi excluída com sucesso.`,
      });
      if (selectedEvent) {
        fetchRegistrations(selectedEvent.id);
      }
    } catch (error) {
      const errorMessage = error.response?.data?.detail || "Não foi possível excluir a inscrição.";
      toast({
        title: "Erro na exclusão",
        description: errorMessage,
        variant: "destructive",
      });
    }
  };

  useEffect(() => {
    const token = localStorage.getItem('admin_token');
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      setIsLoggedIn(true);
    }
    if (isLoggedIn) {
      fetchEvents();
    }
  }, [isLoggedIn]);

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <Card className="w-full max-w-md bg-slate-800 border-amber-500/20">
          <CardHeader>
            <CardTitle className="text-amber-400 text-center">Login Administrativo</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-amber-400">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={loginData.email}
                  onChange={(e) => setLoginData({...loginData, email: e.target.value})}
                  required
                  className="bg-slate-900 border-amber-500/20 text-amber-100"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="password" className="text-amber-400">Senha</Label>
                <Input
                  id="password"
                  type="password"
                  value={loginData.password}
                  onChange={(e) => setLoginData({...loginData, password: e.target.value})}
                  required
                  className="bg-slate-900 border-amber-500/20 text-amber-100"
                />
              </div>
              
              <Button type="submit" className="w-full bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold">
                Entrar
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 py-8">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-amber-400">Painel Administrativo</h1>
          <Button 
            onClick={() => {
              localStorage.removeItem('admin_token');
              delete axios.defaults.headers.common['Authorization'];
              setIsLoggedIn(false);
            }}
            variant="outline"
          >
            Sair
          </Button>
        </div>

        <Tabs defaultValue="events" className="space-y-8">
          <TabsList className="bg-slate-800 border-amber-500/20">
            <TabsTrigger value="events" className="data-[state=active]:bg-amber-500 data-[state=active]:text-slate-900">Eventos</TabsTrigger>
            <TabsTrigger value="registrations" className="data-[state=active]:bg-amber-500 data-[state=active]:text-slate-900">Inscrições</TabsTrigger>
          </TabsList>

          <TabsContent value="events">
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-amber-400">Gerenciar Eventos</h2>
                <Button 
                  onClick={() => setIsCreatingEvent(true)}
                  className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold"
                >
                  Criar Novo Evento
                </Button>
              </div>

              {/* Create/Edit Event Form */}
              {(isCreatingEvent || isEditingEvent) && (
                <Card className="bg-slate-800 border-amber-500/20">
                  <CardHeader>
                    <CardTitle className="text-amber-400">
                      {isCreatingEvent ? 'Criar Novo Evento' : 'Editar Evento'}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={isCreatingEvent ? handleCreateEvent : handleEditEvent} className="space-y-4">
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="title" className="text-amber-400">Título</Label>
                          <Input
                            id="title"
                            value={eventForm.title}
                            onChange={(e) => setEventForm({...eventForm, title: e.target.value})}
                            required
                            className="bg-slate-900 border-amber-500/20 text-amber-100"
                          />
                        </div>
                        
                        <div className="space-y-2">
                          <Label htmlFor="date" className="text-amber-400">Data</Label>
                          <Input
                            id="date"
                            type="date"
                            value={eventForm.date}
                            onChange={(e) => setEventForm({...eventForm, date: e.target.value})}
                            required
                            className="bg-slate-900 border-amber-500/20 text-amber-100"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="description" className="text-amber-400">Descrição</Label>
                        <Textarea
                          id="description"
                          value={eventForm.description}
                          onChange={(e) => setEventForm({...eventForm, description: e.target.value})}
                          required
                          className="bg-slate-900 border-amber-500/20 text-amber-100"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="flyer_url" className="text-amber-400">URL do Flyer</Label>
                        <Input
                          id="flyer_url"
                          type="url"
                          value={eventForm.flyer_url}
                          onChange={(e) => setEventForm({...eventForm, flyer_url: e.target.value})}
                          placeholder="https://exemplo.com/flyer.jpg"
                          className="bg-slate-900 border-amber-500/20 text-amber-100"
                        />
                        <p className="text-amber-200 text-sm">Cole a URL da imagem do flyer do evento</p>
                      </div>

                      <div className="grid md:grid-cols-3 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="location" className="text-amber-400">Local</Label>
                          <Input
                            id="location"
                            value={eventForm.location}
                            onChange={(e) => setEventForm({...eventForm, location: e.target.value})}
                            required
                            className="bg-slate-900 border-amber-500/20 text-amber-100"
                          />
                        </div>
                        
                        <div className="space-y-2">
                          <Label htmlFor="price" className="text-amber-400">Preço (₲)</Label>
                          <Input
                            id="price"
                            type="number"
                            value={eventForm.price}
                            onChange={(e) => setEventForm({...eventForm, price: e.target.value})}
                            required
                            className="bg-slate-900 border-amber-500/20 text-amber-100"
                          />
                        </div>
                        
                        <div className="space-y-2">
                          <Label htmlFor="prefix" className="text-amber-400">Prefixo Numeração</Label>
                          <Input
                            id="prefix"
                            value={eventForm.prefix}
                            onChange={(e) => setEventForm({...eventForm, prefix: e.target.value})}
                            required
                            className="bg-slate-900 border-amber-500/20 text-amber-100"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="status" className="text-amber-400">Status</Label>
                        <Select onValueChange={(value) => setEventForm({...eventForm, status: value})} defaultValue={eventForm.status}>
                          <SelectTrigger className="bg-slate-900 border-amber-500/20 text-amber-100">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="published">Publicado</SelectItem>
                            <SelectItem value="draft">Rascunho</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="flex gap-4">
                        <Button type="submit" className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold">
                          {isCreatingEvent ? 'Criar Evento' : 'Atualizar Evento'}
                        </Button>
                        <Button 
                          type="button"
                          onClick={() => {
                            setIsCreatingEvent(false);
                            setIsEditingEvent(false);
                            setSelectedEvent(null);
                          }}
                          variant="outline"
                        >
                          Cancelar
                        </Button>
                      </div>
                    </form>
                  </CardContent>
                </Card>
              )}

              {/* Events List */}
              <Card className="bg-slate-800 border-amber-500/20">
                <CardHeader>
                  <CardTitle className="text-amber-400">Eventos Cadastrados</CardTitle>
                </CardHeader>
                <CardContent>
                  {events.length === 0 ? (
                    <p className="text-amber-100">Nenhum evento cadastrado.</p>
                  ) : (
                    <div className="space-y-4">
                      {events.map((event) => (
                        <div key={event.id} className="bg-slate-900 p-4 rounded-lg border border-amber-500/20">
                          <div className="flex justify-between items-start">
                            <div className="flex-1 mr-4">
                              <h3 className="text-amber-400 font-bold text-lg">{event.title}</h3>
                              <p className="text-amber-100 text-sm mb-2">{event.description}</p>
                              <div className="text-amber-200 text-sm">
                                <span>Data: {new Date(event.date).toLocaleDateString('pt-BR')}</span> • 
                                <span> Local: {event.location}</span> • 
                                <span> Valor: ₲ {event.price.toLocaleString('es-PY')}</span>
                              </div>
                              {event.flyer_url && (
                                <div className="mt-2">
                                  <span className="text-amber-300 text-xs">Flyer: </span>
                                  <a href={event.flyer_url} target="_blank" rel="noopener noreferrer" className="text-amber-400 text-xs hover:underline">
                                    Ver imagem
                                  </a>
                                </div>
                              )}
                            </div>
                            {event.flyer_url && (
                              <div className="w-20 h-20 mr-2">
                                <img 
                                  src={event.flyer_url} 
                                  alt={`Flyer - ${event.title}`}
                                  className="w-full h-full object-cover rounded"
                                />
                              </div>
                            )}
                            <div className="flex items-center space-x-2">
                              <Badge className={event.status === 'published' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}>
                                {event.status === 'published' ? 'Publicado' : 'Rascunho'}
                              </Badge>
                              <Button
                                size="sm"
                                onClick={() => startEditEvent(event)}
                                className="bg-blue-500 hover:bg-blue-600 text-white"
                              >
                                Editar
                              </Button>
                              <Button
                                size="sm"
                                onClick={() => handleDeleteEvent(event.id)}
                                className="bg-red-500 hover:bg-red-600 text-white"
                              >
                                Excluir
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="registrations">
            <div className="space-y-6">
              <Card className="bg-slate-800 border-amber-500/20">
                <CardHeader>
                  <CardTitle className="text-amber-400">Selecionar Evento</CardTitle>
                </CardHeader>
                <CardContent>
                  <Select onValueChange={(eventId) => {
                    const event = events.find(e => e.id === eventId);
                    setSelectedEvent(event);
                    fetchRegistrations(eventId);
                  }}>
                    <SelectTrigger className="bg-slate-900 border-amber-500/20 text-amber-100">
                      <SelectValue placeholder="Selecione o evento" />
                    </SelectTrigger>
                    <SelectContent>
                      {events.map((event) => (
                        <SelectItem key={event.id} value={event.id}>
                          {event.title} - {new Date(event.date).toLocaleDateString('pt-BR')}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </CardContent>
              </Card>

              {selectedEvent && (
                <Card className="bg-slate-800 border-amber-500/20">
                  <CardHeader>
                    <CardTitle className="text-amber-400">Inscrições - {selectedEvent.title}</CardTitle>
                    <CardDescription className="text-amber-100">
                      Total: {registrations.length} inscrições
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    {registrations.length === 0 ? (
                      <p className="text-amber-100">Nenhuma inscrição encontrada.</p>
                    ) : (
                      <div className="overflow-x-auto">
                        <table className="w-full">
                          <thead>
                            <tr className="border-b border-amber-500/20">
                              <th className="text-left text-amber-400 pb-2">Nº</th>
                              <th className="text-left text-amber-400 pb-2">Nome</th>
                              <th className="text-left text-amber-400 pb-2">Cidade</th>
                              <th className="text-left text-amber-400 pb-2">Camisa</th>
                              <th className="text-left text-amber-400 pb-2">Moto</th>
                              <th className="text-left text-amber-400 pb-2">Status</th>
                              <th className="text-left text-amber-400 pb-2">Pagamento</th>
                              <th className="text-left text-amber-400 pb-2">Excluir</th>
                            </tr>
                          </thead>
                          <tbody>
                            {registrations.map((reg) => (
                              <tr key={reg.id} className="border-b border-amber-500/10">
                                <td className="text-amber-100 py-3">{reg.registration_number}</td>
                                <td className="text-amber-100 py-3">{reg.full_name}</td>
                                <td className="text-amber-100 py-3">{reg.city}</td>
                                <td className="text-amber-100 py-3">
                                  <Badge variant="outline" className="border-amber-500/30 text-amber-200">
                                    {reg.shirt_size}
                                  </Badge>
                                </td>
                                <td className="text-amber-100 py-3">{reg.motorcycle_model}</td>
                                <td className="py-3">
                                  {reg.payment_status === 'paid' ? (
                                    <Badge className="bg-green-500/20 text-green-400">Pago</Badge>
                                  ) : (
                                    <Badge className="bg-red-500/20 text-red-400">Não Pago</Badge>
                                  )}
                                </td>
                                <td className="py-3">
                                  <Button
                                    size="sm"
                                    onClick={() => togglePaymentStatus(reg.id, reg.payment_status)}
                                    className={reg.payment_status === 'paid' 
                                      ? 'bg-red-500 hover:bg-red-600' 
                                      : 'bg-green-500 hover:bg-green-600'
                                    }
                                  >
                                    {reg.payment_status === 'paid' ? 'Marcar como Não Pago' : 'Marcar como Pago'}
                                  </Button>
                                </td>
                                <td className="py-3">
                                  <Button
                                    size="sm"
                                    onClick={() => handleDeleteRegistration(reg.id, reg.full_name)}
                                    className="bg-red-600 hover:bg-red-700 text-white font-bold"
                                  >
                                    🗑️ Excluir
                                  </Button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

// Main App Component
function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="App">
      <BrowserRouter>
        <Header isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/events" element={<Events />} />
          <Route path="/register/:eventId" element={<Registration />} />
          <Route path="/lookup" element={<Lookup />} />
          <Route path="/registrations" element={<PublicRegistrations />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
        <Footer />
        <Toaster />
      </BrowserRouter>
    </div>
  );
}

export default App;