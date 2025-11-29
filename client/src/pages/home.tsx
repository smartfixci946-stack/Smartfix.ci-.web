import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { 
  Smartphone, 
  Home as HomeIcon, // Renamed to avoid conflict
  Cpu, 
  Activity, 
  MessageCircle, 
  Phone, 
  Mail, 
  Facebook, 
  Music, 
  MapPin,
  Wrench,
  CheckCircle2,
  Clock,
  ShieldCheck
} from "lucide-react";
import { motion } from "framer-motion";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";

// Assets
import logoImage from "@assets/smartfix-logo.jpg";
import founderImage from "@assets/founder-photo.jpg";

import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const brands = ["iPhone", "Samsung", "Tecno", "Infinix", "Xiaomi", "Huawei", "Oppo", "Itel"];

const iphoneModels = [
  "iPhone 6 / 6 Plus",
  "iPhone 7 / 7 Plus",
  "iPhone 8 / 8 Plus",
  "iPhone X / XR / XS / XS Max",
  "iPhone 11 / 11 Pro / 11 Pro Max",
  "iPhone 12 / 12 Pro / 12 Pro Max",
  "iPhone 13 / 13 Pro / 13 Pro Max",
  "iPhone 14 / 14 Pro / 14 Pro Max",
  "iPhone 15 / 15 Pro / 15 Pro Max"
];

const formSchema = z.object({
  name: z.string().min(2, { message: "Le nom est requis" }),
  phone: z.string().min(10, { message: "Numéro de téléphone valide requis" }),
  address: z.string().optional(),
  quartier: z.string().min(2, { message: "Le quartier est requis" }),
  brand: z.string({ required_error: "Veuillez choisir une marque" }),
  model: z.string().optional(), // Made optional initially, but we can enforce it based on brand in UI or validation refinement
  repairType: z.enum(["screen", "battery", "audio", "microsoldering", "other"], {
    required_error: "Veuillez sélectionner un type de réparation",
  }),
  description: z.string().optional(),
  date: z.string().min(1, { message: "Date requise" }),
  time: z.string().min(1, { message: "Heure requise" }),
  payment: z.enum(["cash", "mobile_money"], {
    required_error: "Veuillez choisir un mode de paiement",
  }),
});

export default function HomePage() {
  const { toast } = useToast();
  const [isChoiceOpen, setIsChoiceOpen] = useState(false);
  const [formData, setFormData] = useState<z.infer<typeof formSchema> | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      phone: "",
      address: "",
      quartier: "",
      description: "",
      date: "",
      time: "",
    },
  });

  const selectedBrand = form.watch("brand");

  function onSubmit(values: z.infer<typeof formSchema>) {
    setFormData(values);
    setIsChoiceOpen(true);
  }

  const handleWhatsApp = () => {
    if (!formData) return;
    
    const message = `*Nouvelle demande de réparation SmartFix.ci*
    
*Nom:* ${formData.name}
*Téléphone:* ${formData.phone}
*Quartier:* ${formData.quartier}
*Adresse:* ${formData.address || "Non précisée"}
*Marque:* ${formData.brand}
*Modèle:* ${formData.model || "Non précisé"}
*Type de réparation:* ${formData.repairType}
*Date:* ${formData.date} à ${formData.time}
*Paiement:* ${formData.payment}
*Description:* ${formData.description || "Aucune description"}

Merci de confirmer ma commande.`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/2250714937484?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
    setIsChoiceOpen(false);
    toast({
      title: "Redirection vers WhatsApp...",
      description: "Veuillez envoyer le message pré-rempli.",
    });
  };

  const handleEmail = () => {
    if (!formData) return;

    const subject = `Nouvelle demande de réparation - ${formData.name}`;
    const body = `Nouvelle demande de réparation SmartFix.ci
    
Nom: ${formData.name}
Téléphone: ${formData.phone}
Quartier: ${formData.quartier}
Adresse: ${formData.address || "Non précisée"}
Marque: ${formData.brand}
Modèle: ${formData.model || "Non précisé"}
Type de réparation: ${formData.repairType}
Date: ${formData.date} à ${formData.time}
Paiement: ${formData.payment}
Description: ${formData.description || "Aucune description"}

Merci de confirmer ma commande.`;

    const mailtoUrl = `mailto:smartfixci946@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    window.open(mailtoUrl, '_blank');
    setIsChoiceOpen(false);
    toast({
      title: "Ouverture de l'email...",
      description: "Veuillez envoyer l'email pré-rempli.",
    });
  };

  const services = [
    {
      icon: <Wrench className="h-8 w-8 text-primary" />,
      title: "Réparation au bureau",
      description: "Déposez votre appareil dans notre atelier pour une réparation experte."
    },
    {
      icon: <HomeIcon className="h-8 w-8 text-primary" />,
      title: "Déplacement à domicile",
      description: "Nos techniciens viennent à vous pour réparer sur place."
    },
    {
      icon: <Cpu className="h-8 w-8 text-primary" />,
      title: "Micro-soudure avancée",
      description: "Réparation complexe de carte mère et composants électroniques."
    },
    {
      icon: <Activity className="h-8 w-8 text-primary" />,
      title: "Diagnostic rapide",
      description: "Identification précise de la panne en quelques minutes."
    },
    {
      icon: <MessageCircle className="h-8 w-8 text-primary" />,
      title: "Support WhatsApp 7j/7",
      description: "Une assistance disponible à tout moment pour vos questions."
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-slate-900 to-slate-800 text-white pt-20 pb-32 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1581092921461-eab6245b0262?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
        <div className="max-w-5xl mx-auto text-center relative z-10 flex flex-col items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-8 bg-white p-4 rounded-full shadow-2xl"
          >
            <img 
              src={logoImage} 
              alt="SmartFix.ci Logo" 
              className="w-32 h-32 object-contain"
            />
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-5xl md:text-7xl font-heading font-bold mb-2 tracking-wide uppercase"
          >
            SmartFix<span className="text-primary">.ci</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="text-sm md:text-base font-bold tracking-[0.2em] text-primary uppercase mb-6"
          >
            Expertise Ivoirienne, Service International
          </motion.p>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-xl md:text-2xl text-slate-300 max-w-2xl mb-8 font-light"
          >
            Réparation mobile & Micro-soudure
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="bg-white/10 backdrop-blur-md p-6 rounded-xl border border-white/20 max-w-3xl w-full"
          >
            <h2 className="text-2xl font-semibold mb-4 text-white">Vous avez un problème avec votre téléphone ?</h2>
            <p className="text-slate-200 mb-6">
              Écran cassé, batterie faible, micro, haut-parleur, caméra…
              <br />
              <span className="font-bold text-primary-foreground">Nous réparons tout, rapidement et professionnellement.</span>
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" className="bg-primary hover:bg-blue-600 text-white font-bold uppercase tracking-wider h-12 px-8" onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })}>
                Prendre Rendez-vous
              </Button>
              <Button size="lg" variant="outline" className="border-white text-primary hover:bg-white hover:text-slate-900 font-bold uppercase tracking-wider h-12 px-8" asChild>
                <a href="https://wa.me/2250714937484" target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-2 h-5 w-5" />
                  WhatsApp
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-6 max-w-6xl mx-auto -mt-20 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full hover:shadow-lg transition-shadow duration-300 border-t-4 border-t-primary">
                <CardHeader>
                  <div className="mb-4 bg-slate-100 w-16 h-16 rounded-full flex items-center justify-center">
                    {service.icon}
                  </div>
                  <CardTitle className="font-heading text-xl uppercase">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">{service.description}</CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Booking & Contact Container */}
      <div className="max-w-6xl mx-auto px-6 pb-24 grid grid-cols-1 lg:grid-cols-2 gap-12">
        
        {/* Booking Form */}
        <div id="booking">
          <div className="mb-8">
            <h2 className="text-4xl font-heading font-bold text-slate-900 mb-2 uppercase">Commander une réparation</h2>
            <p className="text-slate-600">Remplissez le formulaire ci-dessous pour prendre rendez-vous.</p>
          </div>
          
          <Card className="shadow-xl border-slate-200">
            <CardContent className="p-6 md:p-8">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Nom complet</FormLabel>
                        <FormControl>
                          <Input placeholder="Votre nom" {...field} className="bg-slate-50" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Téléphone / WhatsApp</FormLabel>
                          <FormControl>
                            <Input placeholder="+225..." {...field} className="bg-slate-50" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="quartier"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Quartier</FormLabel>
                          <FormControl>
                            <Input placeholder="Ex: Cocody" {...field} className="bg-slate-50" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="address"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Adresse (si domicile)</FormLabel>
                        <FormControl>
                          <Input placeholder="Précisez votre localisation" {...field} className="bg-slate-50" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Separator className="my-4" />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="brand"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Marque</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="bg-slate-50">
                                <SelectValue placeholder="Choisissez votre marque" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {brands.map((brand) => (
                                <SelectItem key={brand} value={brand}>{brand}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="model"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Modèle / Série</FormLabel>
                          {selectedBrand === "iPhone" ? (
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger className="bg-slate-50">
                                  <SelectValue placeholder="Choisissez la série" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {iphoneModels.map((model) => (
                                  <SelectItem key={model} value={model}>{model}</SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          ) : (
                             <FormControl>
                              <Input placeholder="Ex: Galaxy S21, Note 10..." {...field} className="bg-slate-50" />
                            </FormControl>
                          )}
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="repairType"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Type de réparation</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="bg-slate-50">
                              <SelectValue placeholder="Sélectionnez le problème" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="screen">Écran cassé</SelectItem>
                            <SelectItem value="battery">Batterie faible</SelectItem>
                            <SelectItem value="audio">Micro / Haut-parleur</SelectItem>
                            <SelectItem value="microsoldering">Micro-soudure</SelectItem>
                            <SelectItem value="other">Autre</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Description du problème</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Détaillez le problème rencontré..." 
                            className="bg-slate-50 min-h-[100px]" 
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="date"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Date souhaitée</FormLabel>
                          <FormControl>
                            <Input type="date" {...field} className="bg-slate-50" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="time"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Heure</FormLabel>
                          <FormControl>
                            <Input type="time" {...field} className="bg-slate-50" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="payment"
                    render={({ field }) => (
                      <FormItem className="space-y-3">
                        <FormLabel>Mode de paiement</FormLabel>
                        <FormControl>
                          <RadioGroup
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                            className="flex flex-col space-y-1"
                          >
                            <FormItem className="flex items-center space-x-3 space-y-0">
                              <FormControl>
                                <RadioGroupItem value="cash" />
                              </FormControl>
                              <FormLabel className="font-normal">
                                Cash (Espèces)
                              </FormLabel>
                            </FormItem>
                            <FormItem className="flex items-center space-x-3 space-y-0">
                              <FormControl>
                                <RadioGroupItem value="mobile_money" />
                              </FormControl>
                              <FormLabel className="font-normal">
                                Mobile Money (Orange, MTN, Wave)
                              </FormLabel>
                            </FormItem>
                          </RadioGroup>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button type="submit" className="w-full h-12 text-lg font-bold uppercase tracking-wide bg-primary hover:bg-blue-700">
                    Confirmer le rendez-vous
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>

          {/* Security Section */}
          <div className="mt-12 p-6 bg-white rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center mb-4">
              <ShieldCheck className="h-8 w-8 text-primary mr-3" />
              <h3 className="text-2xl font-heading font-bold text-slate-900 uppercase">Sécurité & Confiance</h3>
            </div>
            <p className="text-slate-600 mb-4 font-medium">Chez SmartFix.ci, la sécurité de vos appareils est notre priorité.</p>
            <ul className="space-y-3">
              <li className="flex items-start text-slate-700">
                <CheckCircle2 className="h-5 w-5 text-green-500 mr-2 mt-0.5 shrink-0" />
                Toutes les réparations sont réalisées par des techniciens qualifiés
              </li>
              <li className="flex items-start text-slate-700">
                <CheckCircle2 className="h-5 w-5 text-green-500 mr-2 mt-0.5 shrink-0" />
                Aucun fichier, photo ou donnée personnelle n’est consulté
              </li>
              <li className="flex items-start text-slate-700">
                <CheckCircle2 className="h-5 w-5 text-green-500 mr-2 mt-0.5 shrink-0" />
                Votre téléphone reste sous votre contrôle du début à la fin
              </li>
              <li className="flex items-start text-slate-700">
                <CheckCircle2 className="h-5 w-5 text-green-500 mr-2 mt-0.5 shrink-0" />
                Nous utilisons des pièces de qualité testées
              </li>
              <li className="flex items-start text-slate-700">
                <CheckCircle2 className="h-5 w-5 text-green-500 mr-2 mt-0.5 shrink-0" />
                Transparence totale du diagnostic à la réparation
              </li>
            </ul>
            <p className="mt-4 text-sm text-slate-500 italic border-t pt-4">Votre confiance est notre engagement.</p>
          </div>
        </div>

        {/* Right Column: Contact & Founder */}
        <div className="space-y-12">
          
          {/* Contact Info */}
          <div>
            <h2 className="text-3xl font-heading font-bold text-slate-900 mb-6 uppercase border-l-4 border-primary pl-4">Contact Direct</h2>
            <Card className="bg-slate-900 text-white border-none shadow-xl overflow-hidden relative">
              <div className="absolute top-0 right-0 p-12 opacity-10">
                <Phone className="w-64 h-64" />
              </div>
              <CardContent className="p-8 relative z-10 space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="bg-primary p-3 rounded-full">
                    <Phone className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-400 uppercase tracking-wider">Appel</p>
                    <p className="text-xl font-bold">+2250714937484</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="bg-[#25D366] p-3 rounded-full">
                    <MessageCircle className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-400 uppercase tracking-wider">WhatsApp</p>
                    <p className="text-xl font-bold">+2250714937484</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="bg-slate-700 p-3 rounded-full">
                    <Mail className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-400 uppercase tracking-wider">Email</p>
                    <p className="text-xl font-bold">smartfixci946@gmail.com</p>
                  </div>
                </div>

                <Separator className="bg-slate-700 my-6" />

                <div className="flex space-x-4 pt-2">
                  <Button variant="outline" size="icon" className="rounded-full border-slate-600 hover:bg-blue-600 hover:border-blue-600 hover:text-white" asChild>
                    <a href="https://facebook.com/share/1FnmAoEqME/" target="_blank" rel="noopener noreferrer">
                      <Facebook className="h-5 w-5" />
                    </a>
                  </Button>
                  <Button variant="outline" size="icon" className="rounded-full border-slate-600 hover:bg-black hover:border-black hover:text-white" asChild>
                    <a href="https://tiktok.com/@smartfix.ci28" target="_blank" rel="noopener noreferrer">
                      <Music className="h-5 w-5" />
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Founder Section */}
          <div>
            <h2 className="text-3xl font-heading font-bold text-slate-900 mb-6 uppercase border-l-4 border-primary pl-4">À propos du Fondateur</h2>
            <div className="bg-white rounded-2xl shadow-md overflow-hidden border border-slate-100">
              <div className="h-64 overflow-hidden relative">
                <img 
                  src={founderImage} 
                  alt="Anon Lago Djaka Mathieu" 
                  className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                  <h3 className="text-white font-bold text-2xl">Anon Lago Djaka Mathieu</h3>
                  <p className="text-slate-300 text-sm">Technicien en électronique & spécialiste en micro-soudure</p>
                </div>
              </div>
              <div className="p-6 space-y-4">
                <p className="text-slate-600 leading-relaxed">
                  Passionné par la technologie et la réparation mobile,
                  Anon Lago Djaka Mathieu a fondé SmartFix.ci avec une vision simple :
                  <br /><br />
                  <span className="font-semibold text-slate-900">👉 Aider les Ivoiriens en offrant un service de réparation fiable, rapide et accessible à tous.</span>
                  <br /><br />
                  Après plusieurs années d’apprentissage, d’expérience et de pratique,
                  il a décidé de mettre ses compétences au service du pays,
                  pour permettre à chacun d’avoir un téléphone qui fonctionne parfaitement.
                </p>
                
                <div className="space-y-3 mt-4">
                  <h4 className="font-heading font-bold text-lg text-primary uppercase flex items-center">
                    <CheckCircle2 className="h-5 w-5 mr-2" />
                    Sa Vision
                  </h4>
                  <ul className="space-y-2 pl-2">
                    <li className="flex items-start text-slate-700 text-sm">
                      <span className="bg-slate-200 rounded-full p-1 mr-3 mt-0.5 shrink-0"></span>
                      Faciliter la vie des Ivoiriens
                    </li>
                    <li className="flex items-start text-slate-700 text-sm">
                      <span className="bg-slate-200 rounded-full p-1 mr-3 mt-0.5 shrink-0"></span>
                      Dépanner rapidement les appareils
                    </li>
                    <li className="flex items-start text-slate-700 text-sm">
                      <span className="bg-slate-200 rounded-full p-1 mr-3 mt-0.5 shrink-0"></span>
                      Apporter un service professionnel, même à domicile
                    </li>
                    <li className="flex items-start text-slate-700 text-sm">
                      <span className="bg-slate-200 rounded-full p-1 mr-3 mt-0.5 shrink-0"></span>
                      Permettre à tous d’avoir accès à la micro-soudure avancée
                    </li>
                  </ul>
                </div>

                <div className="mt-6 bg-slate-50 p-4 rounded-lg border-l-4 border-accent italic text-slate-600">
                  “Je suis venu pour aider les Ivoiriens pour la réparation.
                  Je travaille avec honnêteté, précision et respect du client.”
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 px-6 border-t border-slate-800">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0 flex items-center">
            <img src={logoImage} alt="Logo Small" className="h-8 w-8 mr-3 opacity-80 grayscale" />
            <span className="font-heading text-white font-bold uppercase tracking-wider">SmartFix.ci</span>
          </div>
          <div className="text-sm">
            &copy; {new Date().getFullYear()} SmartFix.ci. Tous droits réservés.
          </div>
        </div>
      </footer>

      <Dialog open={isChoiceOpen} onOpenChange={setIsChoiceOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Choisir le mode d'envoi</DialogTitle>
            <DialogDescription>
              Comment souhaitez-vous envoyer votre demande de rendez-vous ?
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col gap-4 py-4">
            <Button onClick={handleWhatsApp} className="w-full bg-[#25D366] hover:bg-[#20ba5a] text-white h-12 text-lg">
              <MessageCircle className="mr-2 h-5 w-5" />
              Envoyer par WhatsApp
            </Button>
            <Button onClick={handleEmail} variant="outline" className="w-full h-12 text-lg border-slate-300">
              <Mail className="mr-2 h-5 w-5" />
              Envoyer par Email
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}