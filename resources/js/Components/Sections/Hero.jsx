import { motion } from "framer-motion";
import { AlertTriangle, ArrowDown, Shield, Truck, BadgeCheck, MapPin } from "lucide-react";
import { Button } from "../ui/button";


export default function Hero({ onScrollToProducts }) {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background image - visible */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(/images/hero-african.jpg)` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-background/60 to-transparent" />

      {/* Decorative elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />

      <div className="container relative z-10 px-4 py-16 md:py-24">
        <div className="max-w-2xl">
          {/* Alert badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-primary-1/10 border border-primary-1/20 rounded-full px-4 py-2 mb-8"
          >
            <AlertTriangle className="w-4 h-4 text-primary-1" />
            <span className="text-sm font-medium text-primary-1">
              Nouvelle réglementation : Adresse postale obligatoire
            </span>
          </motion.div>

          {/* Main heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight"
          >
            <span className="text-primary-1">Mid</span><span className="text-primary">Box</span>{" "}
            <span className="text-muted-foreground font-normal">&</span>{" "}
            <span className="text-primary-2">Mid</span>Map
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-xl md:text-2xl text-foreground mb-4"
          >
            Boîtes postales{" "}
            <span className="text-primary-1 font-semibold">géolocalisées</span>{" "}
            livrées et installées
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-muted-foreground mb-10 max-w-xl"
          >
            Résolvez les difficultés d'adressage et de livraison en Côte d'Ivoire grâce à notre réseau
            privé de boîtes postales sécurisées, associées à une carte intelligente pour les livreurs.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 mb-12"
          >
            <Button
              onClick={onScrollToProducts}
              size="lg"
              className="h-14 px-8 text-lg font-semibold bg-button-1 hover:bg-primary/90 text-primary-foreground shadow-[var(--shadow-button)] transition-all hover:scale-105"
            >
              Commander MidBox
              <ArrowDown className="w-5 h-5 ml-2 animate-bounce" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="h-14 px-8 text-lg font-semibold border-2 text-primary-2 hover:bg-button-2 hover:text-white transition-all"
              onClick={() => document.getElementById('midmap')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <MapPin className="w-5 h-5 mr-2" />
              Explorer MidMap
            </Button>
          </motion.div>

          {/* Trust badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap gap-6 md:gap-10"
          >
            {[
              { icon: Truck, text: "Installation incluse" },
              { icon: Shield, text: "Garantie 2 ans" },
              { icon: BadgeCheck, text: "Conforme réglementation" },
              { icon: MapPin, text: "GPS intégré" },
            ].map((item, index) => (
              <div key={index} className="flex items-center gap-2 text-muted-foreground">
                <div className="w-10 h-10 rounded-full bg-primary-2/10 flex items-center justify-center">
                  <item.icon className="w-5 h-5 text-primary-2" />
                </div>
                <span className="font-medium">{item.text}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Wave decoration */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 100" fill="none" className="w-full">
          <path
            d="M0 50L48 45C96 40 192 30 288 35C384 40 480 60 576 65C672 70 768 60 864 50C960 40 1056 30 1152 35C1248 40 1344 60 1392 70L1440 80V100H1392C1344 100 1248 100 1152 100C1056 100 960 100 864 100C768 100 672 100 576 100C480 100 384 100 288 100C192 100 96 100 48 100H0V50Z"
            fill="#faf9f5"
          />
        </svg>
      </div>
    </section>
  );
}