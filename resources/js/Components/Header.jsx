import { motion } from "framer-motion";
import { MapPin, Phone, Package, Truck } from "lucide-react";
import { Link, usePage } from "@inertiajs/react";

export default function Header() {
  const { url } = usePage();
  const navigation = [
    { name: "Accueil", href: "/", icon: null },
    { name: "MidMap", href: "/midmap", icon: MapPin },
    // { name: "Devenir livreur", href: "/devenir-livreur", icon: Truck },
  ];
  const isActive = (path) => {
    if (path === "/") return url === "/";
    return url.startsWith(path);
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="sticky top-0 z-50 bg-card/80 backdrop-blur-lg border-b border-border"
    >
      <div className="container px-4">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[var(--gradient-hero)] flex items-center justify-center">
              <Package className="w-5 h-5 text-white" />
            </div>
            <Link to="/" className="flex items-center gap-1">
              <span className="font-bold text-lg text-foreground">Mid</span>
              <span className="text-primary-1 font-bold text-lg">Box</span>
            </Link>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {navigation.map((item, index) => {
              const Icon = item.icon;
              const active = isActive(item.href);       // vrai si le lien est actif
              const isMidMap = item.href === "/midmap"; // règle spéciale pour MidMap

              // Détermine la couleur du texte et de l'icône
              const textColor = active
                ? "text-primary-1"
                : isMidMap
                  ? "text-primary-2"
                  : "text-muted-foreground hover:text-primary";

              return (
                <Link
                  key={index}
                  to={item.href}
                  className={`flex items-center gap-1 text-sm font-medium transition-colors ${textColor}`}
                >
                  {Icon && <Icon className={`w-4 h-4 ${textColor}`} />}
                  {item.name}

                  {/* Soulignement animé uniquement pour le menu actif */}
                  {active && (
                    <motion.div
                      layoutId="underline"
                      className="h-0.5 w-full bg-primary-1 rounded"
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>


          {/* Contact & CTA */}
          <div className="flex items-center gap-3">
            <Link
              to="/midmap"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-button-2 text-white text-sm font-semibold hover:bg-primary-2/90 transition-colors"
            >
              <Truck className="w-4 h-4" />
              <span className="hidden sm:inline">Devenir livreur</span>
              <span className="sm:hidden">Livreur</span>
            </Link>
            <a
              href="tel:+2250787029650"
              className="flex items-center gap-2 text-muted-foreground hover:text-primary-1 transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span className="hidden sm:inline font-medium">+225 07 87 02 96 50</span>
            </a>
          </div>

        </div>
      </div>
    </motion.header>
  );
}
