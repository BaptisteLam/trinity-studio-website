import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ArticleCtaProps {
  title: string;
  text: string;
  /** Page d'offre ou de prix à mettre en avant à côté du contact. */
  offerHref?: string;
  offerLabel?: string;
}

/**
 * Encart de conversion inséré dans le corps d'un article : un bouton vers le
 * formulaire de contact (devis gratuit) et, en option, un lien vers l'offre au
 * forfait correspondante. Placé après une section à forte intention (prix,
 * comparatif), il capte le lecteur au moment où il a la réponse à sa question.
 */
export function ArticleCta({ title, text, offerHref, offerLabel }: ArticleCtaProps) {
  return (
    <aside className="not-prose my-10 p-6 sm:p-8 rounded-2xl border border-primary/20 bg-primary/5">
      <p className="text-xl font-bold text-foreground mb-2">{title}</p>
      <p className="text-base text-muted-foreground mb-5">{text}</p>
      <div className="flex flex-col sm:flex-row gap-3">
        <Button asChild size="lg" className="btn-trinity-hero">
          <Link to="/contact">Demander un devis gratuit</Link>
        </Button>
        {offerHref && (
          <Button asChild size="lg" variant="outline">
            <Link to={offerHref}>
              {offerLabel ?? 'Voir l’offre'} <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </Button>
        )}
      </div>
    </aside>
  );
}
