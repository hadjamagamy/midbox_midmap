import { Mail, Phone, MapPin, Package } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                <Package className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <span className="font-bold text-lg">Mid</span>
                <span className="text-primary font-bold">Box</span>
              </div>
            </div>
            <p className="text-background/70 text-sm mb-3">
              Votre partenaire pour la mise en conformité postale en Côte d'Ivoire.
              Boîtes postales géolocalisées, installation professionnelle.
            </p>
            <div className="flex items-center gap-2 text-secondary text-sm font-medium">
              <MapPin className="w-4 h-4" />
              <span>MidMap - Carte des boîtes postales</span>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold mb-4">Contact</h4>
            <div className="space-y-3 text-background/70 text-sm">
              <a href="tel:+2250787029650" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Phone className="w-4 h-4" />
                +225 07 87 02 96 50
              </a>
              <a href="mailto:contact@midbox.ci" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Mail className="w-4 h-4" />
                contact@midbox.ci
              </a>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5" />
                <span>Abidjan, Côte d'Ivoire</span>
              </div>
            </div>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-bold mb-4">Informations</h4>
            <div className="space-y-2 text-background/70 text-sm">
              <a href="#" className="block hover:text-primary transition-colors">Conditions générales de vente</a>
              <a href="#" className="block hover:text-primary transition-colors">Politique de confidentialité</a>
              <a href="#" className="block hover:text-primary transition-colors">Mentions légales</a>
              <a href="#" className="block hover:text-primary transition-colors">FAQ</a>
            </div>
          </div>
        </div>

        <div className="border-t border-background/10 pt-8 text-center text-background/50 text-sm">
          <p>© {new Date().getFullYear()} MidBox & MidMap - Tous droits réservés</p>
          <p className="mt-1">Infrastructure d'adressage privé et géolocalisé pour la Côte d'Ivoire</p>
        </div>
      </div>
    </footer>
  );
}