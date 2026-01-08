import { Card, CardContent } from '@/components/ui/card';
import { Shield, Zap, Award, Clock } from 'lucide-react';

export default function About() {
  const values = [
    {
      icon: Shield,
      title: 'Fiabilité',
      description: 'Un service de confiance sur lequel vous pouvez compter à tout moment'
    },
    {
      icon: Zap,
      title: 'Efficacité',
      description: 'Des interventions rapides et des résultats qui dépassent vos attentes'
    },
    {
      icon: Award,
      title: 'Qualité',
      description: 'Un travail soigné avec des standards professionnels élevés'
    },
    {
      icon: Clock,
      title: 'Réactivité',
      description: 'Disponibles 7j/7 pour répondre à vos urgences et besoins'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-accent text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-extrabold mb-6 animate-fade-in">
            À Propos de MultiClean Expert
          </h1>
          <p className="text-xl max-w-3xl mx-auto animate-fade-in">
            Votre partenaire de confiance pour tous vos besoins en maintenance résidentielle à Maurice
          </p>
        </div>
      </section>

      {/* Qui sommes-nous */}
      <section className="py-20 bg-[#F4EFDC]">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Qui sommes-nous ?
              </h2>
              <div className="space-y-4 text-lg text-gray-700 leading-relaxed">
                <p>
                  <strong className="text-primary">MultiClean Expert</strong> est une entreprise mauricienne 
                  fiable et professionnelle, dédiée à l'entretien et à la maintenance de vos espaces de vie.
                </p>
                <p>
                  Notre mission est d'offrir un service de qualité, rapide et écologique à tous les foyers 
                  de l'île, en simplifiant le quotidien de nos clients grâce à des solutions efficaces et durables.
                </p>
                <p>
                  Avec une équipe qualifiée et expérimentée, nous intervenons partout à Maurice pour répondre 
                  à tous vos besoins en maintenance résidentielle, que ce soit pour un entretien régulier ou 
                  des travaux ponctuels.
                </p>
                <p className="font-semibold text-primary">
                  Chez MultiClean Expert, votre satisfaction est notre priorité absolue.
                </p>
              </div>
            </div>
            <div className="animate-fade-in">
              <img 
                src="https://mgx-backend-cdn.metadl.com/generate/images/433140/2026-01-08/4056e30c-3497-4314-bb4b-195721eac20a.png"
                alt="Équipe MultiClean Expert"
                className="rounded-lg shadow-2xl w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Nos valeurs */}
      <section className="py-20 bg-[#F4EFDC]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Nos Valeurs
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Les principes qui guident notre travail au quotidien
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card key={index} className="text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-fade-in bg-white" style={{ animationDelay: `${index * 0.1}s` }}>
                  <CardContent className="pt-8 pb-8">
                    <div className="inline-flex p-4 bg-primary/10 rounded-full mb-4">
                      <Icon className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      {value.title}
                    </h3>
                    <p className="text-gray-600">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pourquoi nous choisir */}
      <section className="py-20 bg-[#F4EFDC]">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center animate-fade-in">
              Pourquoi choisir MultiClean Expert ?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                'Équipe professionnelle et qualifiée',
                'Intervention rapide 7j/7',
                'Devis gratuit et transparent',
                'Approche écologique et responsable',
                'Matériel professionnel de qualité',
                'Service client à l\'écoute',
                'Tarifs compétitifs',
                'Satisfaction garantie'
              ].map((item, index) => (
                <div key={index} className="flex items-center space-x-3 p-4 bg-white rounded-lg hover:bg-primary/5 transition-colors animate-fade-in" style={{ animationDelay: `${index * 0.05}s` }}>
                  <div className="flex-shrink-0">
                    <div className="h-3 w-3 rounded-full bg-primary" />
                  </div>
                  <span className="text-gray-700 font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}