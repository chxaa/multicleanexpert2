import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import ServiceCard from '@/components/ServiceCard';
import { Sparkles, Trees, Paintbrush, Zap, Droplet, Waves, ArrowRight, CheckCircle } from 'lucide-react';

export default function Index() {
  const services = [
    {
      icon: Sparkles,
      title: 'Nettoyage',
      description: 'Nettoyage professionnel de cours, terrasses, vitres et haute pression.',
      image: 'https://mgx-backend-cdn.metadl.com/generate/images/433140/2026-01-08/f993e167-699d-4ad6-bab0-7595cc74175a.png'
    },
    {
      icon: Trees,
      title: 'Jardinage',
      description: 'Entretien de jardin, taille des plantes et haies, désherbage complet.',
      image: 'https://mgx-backend-cdn.metadl.com/generate/images/433140/2026-01-08/f315f91b-d86d-4c4b-8e0e-e121b4f21ea9.png'
    },
    {
      icon: Paintbrush,
      title: 'Peinture',
      description: 'Peinture intérieure et extérieure avec finition professionnelle.',
      image: 'https://mgx-backend-cdn.metadl.com/generate/images/433140/2026-01-08/bedb25b9-e7f4-4dca-a451-6cae96cf9e90.png'
    },
    {
      icon: Zap,
      title: 'Électricité',
      description: 'Installation électrique et dépannage rapide et sécurisé.',
      image: 'https://mgx-backend-cdn.metadl.com/generate/images/433140/2026-01-08/63eeffd4-95c8-4a85-b249-d431fceefd9e.png'
    },
    {
      icon: Droplet,
      title: 'Plomberie',
      description: 'Réparations et installations sanitaires de qualité.',
      image: 'https://mgx-backend-cdn.metadl.com/generate/images/433140/2026-01-08/97a8b110-7420-4004-a78c-2b2f05ab2eaa.png'
    },
    {
      icon: Waves,
      title: 'Lavage & nettoyage général',
      description: 'Lavage complet de maisons, terrasses, allées et murs.',
      image: 'https://mgx-backend-cdn.metadl.com/generate/images/433140/2026-01-08/f993e167-699d-4ad6-bab0-7595cc74175a.png'
    },
  ];

  const benefits = [
    'Service rapide et professionnel',
    'Équipe qualifiée et expérimentée',
    'Approche écologique',
    'Devis gratuit sans engagement',
    'Disponible 7j/7',
    'Intervention partout à Maurice'
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('https://mgx-backend-cdn.metadl.com/generate/images/433140/2026-01-08/36ebf495-a4e0-41a5-bac8-d8b78ec6b175.png')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundAttachment: 'fixed'
          }}
        />
        
        <div className="container mx-auto px-4 z-10 text-center text-white animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
            MultiClean Expert – <br />
            <span className="text-accent">Votre maison, notre mission !</span>
          </h1>
          <p className="text-xl md:text-2xl mb-4 max-w-3xl mx-auto">
            Maintenance fiable et écologique pour votre maison ou villa à Maurice
          </p>
          <p className="text-lg md:text-xl mb-8 font-semibold text-white">
            L'expert qui simplifie votre quotidien
          </p>
          <Link to="/contact">
            <Button size="lg" className="bg-primary hover:bg-primary-hover text-lg px-8 py-6 text-white">
              Demander un devis gratuit
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Présentation rapide */}
      <section className="py-20 bg-[#F4EFDC]">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center animate-fade-in">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Votre partenaire de confiance pour l'entretien de votre maison
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              MultiClean Expert est une entreprise de maintenance professionnelle basée à Maurice. 
              Nous offrons des services complets pour entretenir, rénover et embellir vos espaces de vie, 
              avec un engagement fort pour la qualité, la rapidité et le respect de l'environnement.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-primary flex-shrink-0" />
                  <span className="text-gray-700 font-medium">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-[#F4EFDC]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Nos Services Professionnels
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Des solutions complètes pour tous vos besoins en maintenance résidentielle
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {services.map((service, index) => (
              <div key={index} className="animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <ServiceCard {...service} />
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link to="/services">
              <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
                Voir tous nos services
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Prêt à transformer votre maison ?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Contactez-nous dès aujourd'hui pour un devis gratuit et sans engagement
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <Button size="lg" className="bg-white text-primary hover:bg-gray-100">
                Demander un devis
              </Button>
            </Link>
            <a href="tel:+23057971988">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
                Appeler maintenant
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}