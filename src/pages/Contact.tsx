import ContactForm from '@/components/ContactForm';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Phone, Mail, MapPin, Clock, MessageCircle, Facebook } from 'lucide-react';

export default function Contact() {
  const contactInfo = [
    {
      icon: Phone,
      title: 'Téléphone',
      content: '+230 579 719 88',
      link: 'tel:+23057971988'
    },
    {
      icon: Mail,
      title: 'E-mail',
      content: 'niven.narrainen08@gmail.com',
      link: 'mailto:niven.narrainen08@gmail.com'
    },
    {
      icon: MapPin,
      title: 'Zone d\'intervention',
      content: 'Partout à Maurice',
      link: null
    },
    {
      icon: Clock,
      title: 'Horaires',
      content: '7j/7 - Intervention rapide',
      link: null
    }
  ];

  const whatsappNumber = '23057971988';
  const whatsappMessage = encodeURIComponent('Bonjour, je souhaite obtenir plus d\'informations sur vos services.');
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  return (
    <div className="min-h-screen bg-[#f4efdc]">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-accent text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-extrabold mb-6 animate-fade-in">
            Contactez-nous
          </h1>
          <p className="text-xl max-w-3xl mx-auto animate-fade-in">
            Notre équipe est à votre disposition pour répondre à toutes vos questions et vous fournir un devis gratuit
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info, index) => {
              const Icon = info.icon;
              return (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                  <CardHeader>
                    <div className="inline-flex p-3 bg-primary/10 rounded-full mx-auto mb-2">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-lg">{info.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {info.link ? (
                      <a 
                        href={info.link} 
                        className="text-gray-700 hover:text-primary transition-colors font-medium break-all"
                      >
                        {info.content}
                      </a>
                    ) : (
                      <p className="text-gray-700 font-medium">{info.content}</p>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Facebook Section */}
          <div className="mt-12 text-center">
            <Card className="inline-block">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Facebook className="h-6 w-6 text-[#1877F2]" />
                  <span>Suivez-nous sur Facebook</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <a
                  href="https://www.facebook.com/share/1GURtRbTKh/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#1877F2] text-white px-6 py-3 rounded-lg hover:bg-[#166FE5] transition-colors"
                >
                  <Facebook className="h-5 w-5" />
                  <span>Visitez notre page</span>
                </a>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Form and Image Section */}
      <section className="py-20 bg-[#f4efdc]">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Contact Form */}
            <div className="animate-fade-in">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Envoyez-nous un message
              </h2>
              <p className="text-gray-600 mb-8">
                Remplissez le formulaire ci-dessous et nous vous répondrons dans les plus brefs délais.
              </p>
              <ContactForm />
            </div>

            {/* Image and WhatsApp */}
            <div className="space-y-8 animate-fade-in">
              <div className="rounded-lg overflow-hidden shadow-xl">
                <img 
                  src="https://mgx-backend-cdn.metadl.com/generate/images/433140/2026-01-08/4251811a-c873-49ef-9348-5b64f304dd9b.png"
                  alt="Service client MultiClean Expert"
                  className="w-full h-auto"
                />
              </div>

              <Card className="bg-gradient-to-br from-[#25D366] to-[#20BA5A] text-white">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-3 text-white">
                    <MessageCircle className="h-6 w-6" />
                    <span>Contactez-nous sur WhatsApp</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="mb-4">
                    Besoin d'une réponse rapide ? Contactez-nous directement sur WhatsApp pour une assistance immédiate.
                  </p>
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                    <Button className="w-full bg-white text-[#25D366] hover:bg-gray-100">
                      <MessageCircle className="mr-2 h-5 w-5" />
                      Nous contacter sur WhatsApp
                    </Button>
                  </a>
                </CardContent>
              </Card>

              <Card className="bg-primary text-white">
                <CardHeader>
                  <CardTitle className="text-white">Besoin d'une intervention urgente ?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="mb-4">
                    Pour les urgences, appelez-nous directement. Notre équipe est disponible 7j/7.
                  </p>
                  <a href="tel:+23057971988">
                    <Button className="w-full bg-white text-primary hover:bg-gray-100">
                      <Phone className="mr-2 h-5 w-5" />
                      Appeler maintenant
                    </Button>
                  </a>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}