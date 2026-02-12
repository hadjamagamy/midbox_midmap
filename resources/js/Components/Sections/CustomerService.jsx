import { useState } from "react";
import { motion } from "framer-motion";
import { Key, Phone, HelpCircle, Wrench, MessageCircle, ChevronRight, X } from "lucide-react";
import { Button } from "../ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { toast } from "sonner";

const services = [
  {
    id: "new-key",
    icon: Key,
    title: "Commander une nouvelle clé",
    description: "Clé perdue ou supplémentaire",
    color: "bg-primary-1/10 text-primary-1",
  },
  {
    id: "repair",
    icon: Wrench,
    title: "Signaler un problème",
    description: "Boîte endommagée ou défaillante",
    color: "bg-destructive/10 text-destructive",
  },
  {
    id: "call",
    icon: Phone,
    title: "Appeler le service client",
    description: "+225 07 87 02 96 50",
    color: "bg-primary-2/10 text-primary-2",
  },
  {
    id: "whatsapp",
    icon: MessageCircle,
    title: "Nous écrire sur WhatsApp",
    description: "Réponse sous 1h en moyenne",
    color: "bg-primary-2/10 text-primary-2",
  },
];

export default function CustomerService() {
  const [selectedService, setSelectedService] = useState(null);
  const [formData, setFormData] = useState({ nom: "", telephone: "", midbox_id: "", message: "" });

  const handleAction = (id) => {
    if (id === "call") {
      window.open("tel:+2250787029650");
      return;
    }
    if (id === "whatsapp") {
      window.open("https://wa.me/2250787029650?text=Bonjour%2C%20j%27ai%20besoin%20d%27aide%20avec%20ma%20MidBox.", "_blank");
      return;
    }
    setSelectedService(id);
  };

  const handleSubmit = () => {
    if (!formData.nom || !formData.telephone) {
      toast.error("Veuillez remplir votre nom et téléphone");
      return;
    }
    const service = selectedService === "new-key" ? "Commande nouvelle clé" : "Signalement problème";
    const message = `${service}\nNom: ${formData.nom}\nTéléphone: ${formData.telephone}\nID MidBox: ${formData.midbox_id || "Non renseigné"}\nMessage: ${formData.message || "Aucun"}`;
    const phone = "2250787029650";
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, "_blank");
    toast.success("Votre demande sera traitée rapidement !");
    setSelectedService(null);
    setFormData({ nom: "", telephone: "", midbox_id: "", message: "" });
  };

  return (
    <>
      <section className="py-12 bg-muted/30 border-b border-border">
        <div className="container px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-8"
          >
            <div className="inline-flex items-center gap-2 bg-primary-1/10 border border-primary-1/20 rounded-full px-4 py-2 mb-4">
              <HelpCircle className="w-4 h-4 text-primary-1" />
              <span className="text-sm font-medium text-primary-1">Service Client</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">
              Besoin d'aide ?
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {services.map((service, i) => (
              <motion.button
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                onClick={() => handleAction(service.id)}
                className="bg-card rounded-xl p-4 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)] transition-all text-left group border border-border hover:border-primary-1/30"
              >
                <div className={`w-12 h-12 rounded-xl ${service.color} flex items-center justify-center mb-3`}>
                  <service.icon className="w-6 h-6" />
                </div>
                <h3 className="font-semibold text-card-foreground text-sm mb-1">{service.title}</h3>
                <p className="text-xs text-muted-foreground">{service.description}</p>
                <ChevronRight className="w-4 h-4 text-muted-foreground mt-2 group-hover:text-primary-1 transition-colors" />
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      <Dialog open={!!selectedService} onOpenChange={(open) => !open && setSelectedService(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>
              {selectedService === "new-key" ? "Commander une nouvelle clé" : "Signaler un problème"}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 pt-2">
            <div className="space-y-2">
              <Label className="text-card-foreground">Nom complet *</Label>
              <Input
                placeholder="Votre nom"
                value={formData.nom}
                onChange={(e) => setFormData(p => ({ ...p, nom: e.target.value }))}
                className="h-11 bg-background border-border"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-card-foreground">Téléphone *</Label>
              <Input
                placeholder="07 XX XX XX XX"
                value={formData.telephone}
                onChange={(e) => setFormData(p => ({ ...p, telephone: e.target.value }))}
                className="h-11 bg-background border-border"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-card-foreground">ID MidBox (sur votre QR code)</Label>
              <Input
                placeholder="Ex: MB-2601-XXXX"
                value={formData.midbox_id}
                onChange={(e) => setFormData(p => ({ ...p, midbox_id: e.target.value }))}
                className="h-11 bg-background border-border"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-card-foreground">
                {selectedService === "new-key" ? "Raison de la demande" : "Décrivez le problème"}
              </Label>
              <Textarea
                placeholder={selectedService === "new-key" ? "Clé perdue, besoin d'une copie supplémentaire..." : "Décrivez le problème rencontré..."}
                value={formData.message}
                onChange={(e) => setFormData(p => ({ ...p, message: e.target.value }))}
                className="bg-background border-border min-h-[80px]"
              />
            </div>
            <Button
              onClick={handleSubmit}
              className="w-full h-11 bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              Envoyer via WhatsApp
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
