import { ExternalLink, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface CasinoCardProps {
  title: string;
  description: string;
  features: string[];
  ctaText: string;
  href: string;
  featured?: boolean;
}

const CasinoCard = ({ title, description, features, ctaText, href, featured }: CasinoCardProps) => {
  return (
    <Card className={`relative overflow-hidden transition-all hover:shadow-premium ${featured ? 'border-accent border-2' : ''}`}>
      {featured && (
        <div className="absolute top-4 right-4">
          <Badge className="bg-gradient-gold text-accent-foreground">
            <Star className="h-3 w-3 mr-1 fill-current" />
            Destacado
          </Badge>
        </div>
      )}
      
      <div className="p-6 space-y-4">
        <div className="space-y-2">
          <h3 className="text-2xl font-bold text-primary">{title}</h3>
          <p className="text-muted-foreground leading-relaxed">{description}</p>
        </div>

        <div className="space-y-2">
          <h4 className="font-semibold text-sm text-foreground/80">Características principales:</h4>
          <ul className="space-y-2">
            {features.map((feature, index) => (
              <li key={index} className="flex items-start text-sm">
                <span className="text-accent mr-2 flex-shrink-0">✓</span>
                <span className="text-foreground/90">{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <Button
          asChild
          className="w-full bg-gradient-gold hover:opacity-90 text-accent-foreground font-semibold shadow-premium"
          size="lg"
        >
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center"
          >
            {ctaText}
            <ExternalLink className="ml-2 h-4 w-4" />
          </a>
        </Button>

        <p className="text-xs text-center text-muted-foreground">
          Solo para mayores de 18 años. Juegue con responsabilidad.
        </p>
      </div>
    </Card>
  );
};

export default CasinoCard;
