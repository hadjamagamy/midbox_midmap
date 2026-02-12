import { motion } from "framer-motion";
import { MapPin, Phone, Package, Truck } from "lucide-react";
import { Link } from "@inertiajs/react";

export default function Header() {
  const navigation = [
    { name: "Accueil", href: "/", icon: null },
    { name: "MidMap", href: "/midmap", icon: MapPin },
    { name: "Devenir livreur", href: "/devenir-livreur", icon: Truck },
  ];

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
            <div className="flex items-center gap-1">
              <span className="font-bold text-lg text-foreground">Mid</span>
              <span className="text-primary font-bold text-lg">Box</span>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {navigation.map((item, index) => {
              const Icon = item.icon;
              return (
                <Link
                  key={index}
                  to={item.href}
                  className="flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
                >
                  {Icon && <Icon className="w-4 h-4" />}
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* Contact & CTA */}
          <div className="flex items-center gap-3">
            <a
              href="tel:+2250787029650"
              className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span className="hidden sm:inline font-medium">
                +225 07 87 02 96 50
              </span>
            </a>
          </div>

        </div>
      </div>
    </motion.header>
  );
}
