import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Sparkles, Trees, Paintbrush, Zap, Droplet, Waves, ArrowRight } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: Sparkles,
      title: 'Nettoyage',
      image: 'https://mgx-backend-cdn.metadl.com/generate/images/433140/2026-01-08/f993e167-699d-4ad6-bab0-7595cc74175a.png',
      items: [
        'Nettoyage de cours et allées',
        'Nettoyage de terrasses',
        'Nettoyage de vitres',
        'Nettoyage haute pression'
      ]
    },
    {
      icon: Trees,
      title: 'Jardinage',
      image: 'https://mgx-backend-cdn.metadl.com/generate/images/433140/2026-01-08/f315f91b-d86d-4c4b-8e0e-e121b4f21ea9.png',
      items: [
        'Entretien de jardin régulier',
        'Taille des plantes et haies',
        'Désherbage complet',
        'Aménagement paysager'
      ]
    },
    {
      icon: Paintbrush,
      title: 'Peinture',
      image: 'https://mgx-backend-cdn.metadl.com/generate/images/433140/2026-01-08/bedb25b9-e7f4-4dca-a451-6cae96cf9e90.png',
      items: [
        'Peinture intérieure',
        'Peinture extérieure',
        'Préparation des surfaces',
        'Finition professionnelle'
      ]
    },
    {
      icon: Zap,
      title: 'Électricité',
      image: 'https://mgx-backend-cdn.metadl.com/generate/images/433140/2026-01-08/63eeffd4-95c8-4a85-b249-d431fceefd9e.png',
      items: [
        'Installation électrique',
        'Dépannage rapide',
        'Mise aux normes',
        'Installation d\'éclairage'
      ]
    },
    {
      icon: Droplet,
      title: 'Plomberie',
      image: 'https://mgx-backend-cdn.metadl.com/generate/images/433140/2026-01-08/97a8b110-7420-4004-a78c-2b2f05ab2eaa.png',
      items: [
        'Réparations de fuites',
        'Installations sanitaires',
        'Débouchage de canalisations',
        'Remplacement de robinetterie'
      ]
    },
    {
      icon: Waves,
      title: 'Lavage & nettoyage général',
      image: 'https://mgx-backend-cdn.metadl.com/generate/images/433140/2026-01-08/f993e167-699d-4ad6-bab0-7595cc74175a.png',
      items: [
        'Lavage complet de maisons',
        'Nettoyage de terrasses',
        'Lavage d\'allées',
        'Nettoyage de murs extérieurs'
      ]
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-accent text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-extrabold mb-6 animate-fade-in">
            Nos Services Professionnels
          </h1>
          <p className="text-xl max-w-3xl mx-auto animate-fade-in">
            Nos services sont conçus pour répondre à tous vos besoins en entretien et rénovation résidentiels, 
            que ce soit pour une intervention ponctuelle ou un suivi régulier.
          </p>
        </div>
      </section>

      {/* Services détaillés */}
      <section className="py-20 bg-[#F4EFDC]">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card key={index} className="overflow-hidden hover:shadow-xl transition-shadow duration-300 animate-fade-in bg-white" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="h-56 overflow-hidden">
                    <img 
                      src={service.image} 
                      alt={service.title}
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-3 text-2xl">
                      <div className="p-3 bg-primary/10 rounded-lg">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                      <span>{service.title}</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {service.items.map((item, idx) => (
                        <li key={idx} className="flex items-start space-x-3">
                          <div className="mt-1">
                            <div className="h-2 w-2 rounded-full bg-primary" />
                          </div>
                          <span className="text-gray-700">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#F4EFDC]">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Besoin d'un service spécifique ?
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Contactez-nous pour discuter de vos besoins et obtenir un devis personnalisé gratuit
          </p>
          <Link to="/contact">
            <Button size="lg" className="bg-primary hover:bg-primary-hover">
              Demander un devis gratuit
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}