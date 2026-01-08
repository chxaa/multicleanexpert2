import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Send } from 'lucide-react';

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        toast({
          title: 'Message envoyé !',
          description: 'Nous vous contacterons dans les plus brefs délais.',
        });
        form.reset();
      } else {
        throw new Error('Erreur lors de l\'envoi');
      }
    } catch (error) {
      toast({
        title: 'Erreur',
        description: 'Une erreur est survenue. Veuillez réessayer.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <input 
        type="hidden" 
        name="access_key" 
        value="7858d2de-4bf3-48a2-8bad-dafd0b592c2c" 
      />
      
      <div>
        <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
          Nom complet *
        </label>
        <Input
          type="text"
          id="name"
          name="name"
          placeholder="Votre nom"
          required
          className="w-full"
        />
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
          Adresse e-mail *
        </label>
        <Input
          type="email"
          id="email"
          name="email"
          placeholder="votre.email@exemple.com"
          required
          className="w-full"
        />
      </div>

      <div>
        <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
          Téléphone
        </label>
        <Input
          type="tel"
          id="phone"
          name="phone"
          placeholder="+230 XXX XXXX"
          className="w-full"
        />
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
          Message *
        </label>
        <Textarea
          id="message"
          name="message"
          placeholder="Décrivez vos besoins en détail..."
          required
          rows={6}
          className="w-full"
        />
      </div>

      <Button 
        type="submit" 
        disabled={isSubmitting}
        className="w-full bg-primary hover:bg-primary-hover text-lg py-6"
      >
        {isSubmitting ? (
          'Envoi en cours...'
        ) : (
          <>
            <Send className="mr-2 h-5 w-5" />
            Envoyer le message
          </>
        )}
      </Button>
    </form>
  );
}