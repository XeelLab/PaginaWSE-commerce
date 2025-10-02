import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Brain, Calendar, Clock, Video, CheckCircle, ChevronDown, ChevronUp, Users, Rocket, Plug, Lightbulb, Calculator, BarChart3, Eye, FlaskConical, Headphones, ShoppingCart, Play, HelpCircle, Laptop, Mail, Phone, MapPin, Info, Settings, Factory, Building2 } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import icarexLogo from "@assets/1690789815458_1754474083410.jpg";
import systematicatecLogo from "@assets/SYSTEMATICATEC_positivo_1754390116769.png";
import xeelLogo from "@assets/image_1756133569639.png";

const registrationSchema = z.object({
  firstName: z.string().min(1, "Nome è obbligatorio"),
  lastName: z.string().min(1, "Cognome è obbligatorio"),
  email: z.string().email("Email aziendale non valida"),
  phone: z.string().min(1, "Cellulare aziendale è obbligatorio"),
  company: z.string().min(1, "Azienda è obbligatoria"),
  role: z.string().min(1, "Ruolo aziendale è obbligatorio"),
  industry: z.string().min(1, "Settore aziendale è obbligatorio"),
  interests: z.array(z.string()).optional(),
  privacyAccepted: z.boolean().refine(val => val === true, "Devi accettare la privacy policy"),
  marketingConsent: z.boolean().optional(),
});

type RegistrationForm = z.infer<typeof registrationSchema>;

const agendaItems = [
  {
    id: 1,
    title: "Kick-off & Why now",
    description: "Perché serve un cervello IA sopra ERP + MES adesso"
  },
  {
    id: 2,
    title: "Dal ML alla Gen IA fino ai \"Plant Agents\"",
    description: "Timeline rapida → come gli agenti LLM trasformano MRP, APS e qualità in linea"
  },
  {
    id: 3,
    title: "IA Connector 2025: la presa USB della fabbrica",
    description: "Un protocollo universale che fa parlare ChatGPT/Claude con ERP, MES, SCADA, PLM e dati sensori"
  },
  {
    id: 4,
    title: "Blueprint di progetto – dall'Ordine al Lotto",
    description: "4 fasi (Assessment → Design → Pilot → Scale) per attivare il Connector e governare change-management"
  },
  {
    id: 5,
    title: "Privacy & Sicurezza OT",
    description: "Segmentazione rete, RBAC \"least privilege\", data-minimization, runtime on-prem/cloud ibrido, audit"
  },
  {
    id: 6,
    title: "Panorama Use-Case (7)",
    description: "Casi d'uso concreti per la produzione manifatturiera",
    useCases: [
      { icon: Calculator, text: "Preventivazione dinamica" },
      { icon: BarChart3, text: "Advanced production planning (APS+AI)" },
      { icon: Clock, text: "Sequenziamento linee & setup time↓" },
      { icon: Eye, text: "Monitoraggio consumi & KPI energia" },
      { icon: FlaskConical, text: "Digital-Twin + What-if (ottimizz. ricetta/parametri)" },
      { icon: Brain, text: "Predictive maintenance & spare-parts" },
      { icon: Users, text: "Collaborazione supply-chain in chat (RFQ ⇄ fornitori)" },
    ]
  },
  {
    id: 7,
    title: "Live Demo ×3",
    description: "• Preventivo su ordine custom • Piano produzione adattivo • \"Chat with the Plant\": KPI OEE",
    isDemo: true
  },
  {
    id: 8,
    title: "Q&A & Next steps",
    description: "Domande e scelta PoC",
    isQA: true
  },
];

export default function Home() {
  const [expandedItem, setExpandedItem] = useState<number | null>(null);
  const { toast } = useToast();

  const form = useForm<RegistrationForm>({
    resolver: zodResolver(registrationSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      company: "",
      role: "",
      industry: "",
      interests: [],
      privacyAccepted: false,
      marketingConsent: false,
    },
  });

  const registrationMutation = useMutation({
    mutationFn: async (data: RegistrationForm) => {
      const response = await apiRequest("POST", "/api/registrations", data);
      return response.json();
    },
    onSuccess: (data) => {
      toast({
        title: "Registrazione completata!",
        description: "Ti abbiamo inviato un'email di conferma con tutti i dettagli del workshop!",
      });
      form.reset();
    },
    onError: (error: any) => {
      toast({
        title: "Errore nella registrazione",
        description: error.message || "Si è verificato un errore. Riprova più tardi.",
        variant: "destructive",
      });
    },
  });

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const onSubmit = (data: RegistrationForm) => {
    registrationMutation.mutate(data);
  };

  const handleInterestChange = (interest: string, checked: boolean) => {
    const currentInterests = form.getValues("interests") || [];
    if (checked) {
      form.setValue("interests", [...currentInterests, interest]);
    } else {
      form.setValue("interests", currentInterests.filter(i => i !== interest));
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-700 overflow-x-hidden">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-brand-cyan rounded-lg flex items-center justify-center">
                  <Factory className="text-white" size={20} />
                </div>
              </div>
              <div className="ml-3">
                <h1 className="text-lg font-semibold text-slate-900">IA Agentica Per La Produzione, Novità Settembre 2025</h1>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Button 
                onClick={() => scrollToSection('registration')}
                className="bg-brand-cyan hover:bg-brand-blue text-white px-4 py-2 rounded-lg font-medium transition-colors"
              >
                Registrati Ora
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-brand-dark-blue to-brand-cyan py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
            <div>
              <div className="mb-6">
                <img 
                  src={xeelLogo} 
                  alt="XEEL Logo" 
                  className="max-h-24 lg:max-h-32 max-w-full object-contain mb-4"
                />
                <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white text-3xl lg:text-4xl font-bold tracking-wide px-6 py-2 rounded-lg inline-block">
                  PRESENTA
                </div>
              </div>
              <div className="inline-flex items-center bg-white/90 text-brand-dark-blue px-3 py-1 rounded-full text-sm font-medium mb-6">
                <Calendar className="mr-2" size={16} />
                24 Settembre 2025 • 15:30-16:30
              </div>
              <h1 className="text-4xl lg:text-5xl font-bold mb-6 leading-tight">
                <span className="bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent font-extrabold">COLLEGA L'IA</span> <span className="text-slate-900">ai tuoi dati di</span> <span className="bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent font-extrabold">PRODUZIONE</span>
              </h1>
              <div className="bg-black/50 rounded-lg p-4 mb-8">
                <p className="text-xl text-white mb-0 leading-relaxed font-medium">
                  Il protocollo 2025 che collega ChatGPT, Claude & le tue IA ai sistemi di fabbrica – Focus pianificazione e preventivazione
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Button 
                  onClick={() => scrollToSection('registration')}
                  className="bg-white text-brand-dark-blue hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold text-lg transition-colors"
                >
                  <Users className="mr-2" size={20} />
                  Registrati Gratuitamente
                </Button>
                <Button 
                  variant="outline"
                  onClick={() => scrollToSection('agenda')}
                  className="border-2 border-white text-white hover:bg-white hover:text-brand-dark-blue px-8 py-3 rounded-lg font-semibold text-lg transition-colors"
                >
                  <Calendar className="mr-2" size={20} />
                  Vedi Programma
                </Button>
              </div>
              <div className="bg-black/50 rounded-lg p-3 inline-flex items-center">
                <Users className="mr-2 text-white" size={16} />
                <span className="text-base text-white font-semibold">Pronto per portare la tua produzione nella nuova era <span className="bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent font-bold">"IA-first"</span>?</span>
              </div>
            </div>
            <div className="mt-12 lg:mt-0">
              <div className="relative">
                {/* Background network pattern */}
                <svg className="absolute inset-0 w-full h-full opacity-10" viewBox="0 0 400 300">
                  <defs>
                    <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                      <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#00bfff" strokeWidth="1"/>
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#grid)" />
                </svg>
                
                {/* Main illustration */}
                <Card className="relative bg-white shadow-xl border border-slate-200 p-8">
                  <CardContent className="p-0">
                    <div className="grid grid-cols-3 gap-4 items-center">
                      {/* Business Systems */}
                      <div className="text-center">
                        <div className="bg-blue-50 rounded-lg p-4 mb-3 border-2 border-blue-200">
                          <div className="w-8 h-8 mx-auto bg-blue-600 rounded text-white flex items-center justify-center text-sm font-bold">
                            ERP
                          </div>
                        </div>
                        <p className="text-xs text-slate-600 font-medium">Sistema ERP</p>
                      </div>
                      <div className="text-center">
                        <div className="bg-purple-50 rounded-lg p-4 mb-3 border-2 border-purple-200">
                          <div className="w-8 h-8 mx-auto bg-purple-600 rounded text-white flex items-center justify-center text-xs font-bold">
                            MES
                          </div>
                        </div>
                        <p className="text-xs text-slate-600 font-medium">SISTEMA MES</p>
                      </div>
                      <div className="text-center">
                        <div className="bg-teal-50 rounded-lg p-4 mb-3 border-2 border-teal-200">
                          <div className="w-8 h-8 mx-auto bg-teal-600 rounded text-white flex items-center justify-center text-xs font-bold">
                            APS
                          </div>
                        </div>
                        <p className="text-xs text-slate-600 font-medium">Planning</p>
                      </div>
                      
                      {/* Connector */}
                      <div className="col-span-3 text-center my-6">
                        <div className="bg-brand-cyan rounded-full w-20 h-20 flex items-center justify-center mx-auto shadow-lg">
                          <Plug className="text-white" size={28} />
                        </div>
                        <p className="text-base font-bold text-brand-cyan mt-3">IA Connector 2025</p>
                        <p className="text-xs text-slate-500">La presa USB della fabbrica</p>
                      </div>
                      
                      {/* AI Services */}
                      <div className="text-center">
                        <div className="bg-emerald-50 rounded-lg p-4 mb-3 border-2 border-emerald-200">
                          <div className="w-8 h-8 mx-auto bg-emerald-600 rounded-full text-white flex items-center justify-center text-sm font-bold">
                            GPT
                          </div>
                        </div>
                        <p className="text-xs text-slate-600 font-medium">ChatGPT</p>
                      </div>
                      <div className="text-center">
                        <div className="bg-orange-50 rounded-lg p-4 mb-3 border-2 border-orange-200">
                          <div className="w-8 h-8 mx-auto bg-orange-600 rounded-full text-white flex items-center justify-center text-sm font-bold">
                            C
                          </div>
                        </div>
                        <p className="text-xs text-slate-600 font-medium">Claude</p>
                      </div>
                      <div className="text-center">
                        <div className="bg-indigo-50 rounded-lg p-4 mb-3 border-2 border-indigo-200">
                          <Settings className="text-indigo-600 mx-auto" size={32} />
                        </div>
                        <p className="text-xs text-slate-600 font-medium">Plant Agents</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Benefits */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Perché partecipare a questo Workshop?</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              L'IA integrata ai dati ERP/MES sta ridisegnando la competitività industriale
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-brand-cyan/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Rocket className="text-brand-cyan" size={24} />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Game-Changer 2025</h3>
              <p className="text-slate-600">L'IA integrata ai dati MES/ERP/APS sta ridisegnando la competitività industriale</p>
            </div>
            <div className="text-center">
              <div className="bg-brand-blue/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Plug className="text-brand-blue" size={24} />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Connettore Universale</h3>
              <p className="text-slate-600">Una sola "presa" per collegare tutti i tuoi sistemi di fabbrica ai modelli AI più potenti</p>
            </div>
            <div className="text-center">
              <div className="bg-brand-success/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Lightbulb className="text-brand-success" size={24} />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Casi d'Uso Concreti</h3>
              <p className="text-slate-600">Preventivazione e pianificazione: vedrai demo live e KPI misurabili</p>
            </div>
          </div>
        </div>
      </section>

      {/* Target Audience */}
      <section className="py-16 bg-gradient-to-br from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">A chi è rivolto?</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Professionisti del settore manifatturiero pronti a innovare con l'IA
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center group">
              <div className="bg-white rounded-xl p-6 shadow-lg border border-slate-200 hover:shadow-xl transition-all duration-300 hover:border-brand-cyan h-full flex flex-col">
                <div className="bg-brand-cyan/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 group-hover:bg-brand-cyan/20 transition-colors">
                  <Users className="text-brand-cyan" size={28} />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">Responsabile di Produzione</h3>
                <p className="text-sm text-slate-600 flex-grow">Plant Manager, Production Manager che vogliono ottimizzare i processi produttivi</p>
              </div>
            </div>
            
            <div className="text-center group">
              <div className="bg-white rounded-xl p-6 shadow-lg border border-slate-200 hover:shadow-xl transition-all duration-300 hover:border-brand-cyan h-full flex flex-col">
                <div className="bg-brand-cyan/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 group-hover:bg-brand-cyan/20 transition-colors">
                  <BarChart3 className="text-brand-cyan" size={28} />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">Responsabile Pianificazione</h3>
                <p className="text-sm text-slate-600 flex-grow">Planning Manager, Demand Planner che gestiscono programmazione e scheduling</p>
              </div>
            </div>
            
            <div className="text-center group">
              <div className="bg-white rounded-xl p-6 shadow-lg border border-slate-200 hover:shadow-xl transition-all duration-300 hover:border-brand-cyan h-full flex flex-col">
                <div className="bg-brand-cyan/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 group-hover:bg-brand-cyan/20 transition-colors">
                  <Brain className="text-brand-cyan" size={28} />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">CTO / Innovation Manager</h3>
                <p className="text-sm text-slate-600 flex-grow">Decisori tecnologici che guidano la trasformazione digitale aziendale</p>
              </div>
            </div>
            
            <div className="text-center group">
              <div className="bg-white rounded-xl p-6 shadow-lg border border-slate-200 hover:shadow-xl transition-all duration-300 hover:border-brand-cyan h-full flex flex-col">
                <div className="bg-brand-cyan/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 group-hover:bg-brand-cyan/20 transition-colors">
                  <Settings className="text-brand-cyan" size={28} />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">Operations Manager</h3>
                <p className="text-sm text-slate-600 flex-grow">Responsabili operativi che supervisionano efficienza e KPI di fabbrica</p>
              </div>
            </div>
          </div>
          
          <div className="text-center mt-12">
            <div className="inline-flex items-center bg-brand-cyan/5 border border-brand-cyan/20 rounded-lg px-6 py-4">
              <Info className="text-brand-cyan mr-3" size={20} />
              <span className="text-slate-700 font-medium">
                Ideale per aziende manifatturiere con <span className="text-brand-cyan font-semibold">50+ dipendenti</span> che utilizzano già sistemi ERP/MES
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Agenda */}
      <section id="agenda" className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Programma del Workshop</h2>
            <p className="text-xl text-slate-600">60 minuti · manufacturing-centric</p>
          </div>
          
          <div className="space-y-4">
            {agendaItems.map((item) => (
              <Card key={item.id} className="bg-white shadow-sm border border-slate-200 overflow-hidden">
                <Collapsible open={expandedItem === item.id} onOpenChange={(open) => setExpandedItem(open ? item.id : null)}>
                  <CollapsibleTrigger asChild>
                    <div className="p-6 cursor-pointer hover:bg-slate-50 transition-colors">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="rounded-full w-8 h-8 flex items-center justify-center font-semibold text-white bg-brand-cyan">
                            {item.id}
                          </div>
                          <div>
                            <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
                            <p className="text-slate-600">{item.description}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                        </div>
                      </div>
                    </div>
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    {item.useCases && (
                      <div className="px-6 pb-6">
                        <div className="pl-12 border-l-2 border-slate-200">
                          <div className="grid md:grid-cols-2 gap-4">
                            {item.useCases.map((useCase, index) => (
                              <div key={index} className="flex items-center space-x-2">
                                <useCase.icon className="text-brand-cyan" size={16} />
                                <span className="text-sm text-slate-600">{useCase.text}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </CollapsibleContent>
                </Collapsible>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Registration Form */}
      <section id="registration" className="py-16 bg-gradient-to-br from-brand-cyan to-brand-dark-blue">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Registrati al Workshop IA per la Produzione</h2>
            <p className="text-xl text-white/90">Pronto per portare la tua produzione nella nuova era "IA-first"?</p>
          </div>
          
          <Card className="bg-white shadow-xl p-8">
            <CardContent className="p-0">
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">Nome *</Label>
                    <Input
                      id="firstName"
                      {...form.register("firstName")}
                      className="w-full"
                    />
                    {form.formState.errors.firstName && (
                      <p className="text-sm text-red-600">{form.formState.errors.firstName.message}</p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Cognome *</Label>
                    <Input
                      id="lastName"
                      {...form.register("lastName")}
                      className="w-full"
                    />
                    {form.formState.errors.lastName && (
                      <p className="text-sm text-red-600">{form.formState.errors.lastName.message}</p>
                    )}
                  </div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email aziendale *</Label>
                    <Input
                      id="email"
                      type="email"
                      {...form.register("email")}
                      className="w-full"
                    />
                    {form.formState.errors.email && (
                      <p className="text-sm text-red-600">{form.formState.errors.email.message}</p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Cellulare aziendale *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      {...form.register("phone")}
                      className="w-full"
                      placeholder="+39 xxx xxx xxxx"
                    />
                    {form.formState.errors.phone && (
                      <p className="text-sm text-red-600">{form.formState.errors.phone.message}</p>
                    )}
                  </div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="company">Azienda *</Label>
                    <Input
                      id="company"
                      {...form.register("company")}
                      className="w-full"
                    />
                    {form.formState.errors.company && (
                      <p className="text-sm text-red-600">{form.formState.errors.company.message}</p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="role">Ruolo aziendale *</Label>
                    <Select onValueChange={(value) => form.setValue("role", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Seleziona il tuo ruolo" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ceo">CEO/Titolare/General Director</SelectItem>
                        <SelectItem value="cto">CTO/CIO/IT Manager</SelectItem>
                        <SelectItem value="data-analyst">Data Analyst/Data Scientist/Business Analyst/Machine Learning Engineer</SelectItem>
                        <SelectItem value="coo">COO/Responsabile Produzione</SelectItem>
                        <SelectItem value="procurement">Responsabile Acquisti/Supply Chain Manager</SelectItem>
                        <SelectItem value="cco">CCO/Responsabile Commerciale/BD Manager</SelectItem>
                        <SelectItem value="marketing">Responsabile Marketing/Digital Marketing Manager</SelectItem>
                        <SelectItem value="other">Altro</SelectItem>
                      </SelectContent>
                    </Select>
                    {form.formState.errors.role && (
                      <p className="text-sm text-red-600">{form.formState.errors.role.message}</p>
                    )}
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="industry">Settore aziendale *</Label>
                  <Select onValueChange={(value) => form.setValue("industry", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Seleziona il settore" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="manufacturing">Manifatturiero Generico</SelectItem>
                      <SelectItem value="chemical">Chimico/Petrolchimico</SelectItem>
                      <SelectItem value="food">Alimentare & Beverage</SelectItem>
                      <SelectItem value="automotive">Automotive & Componentistica</SelectItem>
                      <SelectItem value="pharma">Farmaceutico & Life Sciences</SelectItem>
                      <SelectItem value="mechanical">Meccanico & Precision Engineering</SelectItem>
                      <SelectItem value="textile">Tessile & Moda</SelectItem>
                      <SelectItem value="electronics">Elettronica & Semiconduttori</SelectItem>
                      <SelectItem value="energy">Energia & Utilities</SelectItem>
                      <SelectItem value="aerospace">Aerospaziale & Difesa</SelectItem>
                      <SelectItem value="other">Altro</SelectItem>
                    </SelectContent>
                  </Select>
                  {form.formState.errors.industry && (
                    <p className="text-sm text-red-600">{form.formState.errors.industry.message}</p>
                  )}
                </div>
                
                <div className="space-y-3">
                  <Label>Principali interessi (opzionale)</Label>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { value: "preventivazione", label: "Preventivazione dinamica" },
                      { value: "pianificazione", label: "Production planning AI" },
                      { value: "digital-twin", label: "Digital Twin produzione" },
                      { value: "maintenance", label: "Predictive maintenance" },
                      { value: "energy", label: "Ottimizzazione energy" },
                      { value: "supply-chain", label: "Supply chain IA" },
                    ].map((interest) => (
                      <div key={interest.value} className="flex items-center space-x-2">
                        <Checkbox
                          id={interest.value}
                          onCheckedChange={(checked) => handleInterestChange(interest.value, checked as boolean)}
                        />
                        <Label htmlFor={interest.value} className="text-sm">{interest.label}</Label>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="flex items-start space-x-2">
                  <Checkbox
                    id="privacy"
                    onCheckedChange={(checked) => form.setValue("privacyAccepted", checked as boolean)}
                  />
                  <Label htmlFor="privacy" className="text-sm leading-relaxed">
                    Accetto il trattamento dei dati personali secondo la Privacy Policy e acconsento a ricevere comunicazioni relative al workshop *
                  </Label>
                </div>
                {form.formState.errors.privacyAccepted && (
                  <p className="text-sm text-red-600">{form.formState.errors.privacyAccepted.message}</p>
                )}
                
                <div className="flex items-start space-x-2">
                  <Checkbox
                    id="marketing"
                    onCheckedChange={(checked) => form.setValue("marketingConsent", checked as boolean)}
                  />
                  <Label htmlFor="marketing" className="text-sm leading-relaxed">
                    Desidero ricevere aggiornamenti su futuri workshop e soluzioni AI (opzionale)
                  </Label>
                </div>
                
                <Button 
                  type="submit" 
                  disabled={registrationMutation.isPending}
                  className="w-full bg-white text-brand-dark-blue hover:bg-gray-100 font-semibold py-4 px-6 rounded-lg transition-colors"
                >
                  {registrationMutation.isPending ? (
                    "Registrazione in corso..."
                  ) : (
                    <>
                      <CheckCircle className="mr-2" size={20} />
                      Registrati al Workshop IA Produzione
                    </>
                  )}
                </Button>
              </form>
              
              <div className="mt-8 pt-8 border-t border-slate-200">
                <div className="grid md:grid-cols-3 gap-6 text-center">
                  <div className="flex items-center justify-center space-x-2 text-slate-600">
                    <Calendar className="text-brand-cyan" size={16} />
                    <span className="text-sm">24 Settembre 2025</span>
                  </div>
                  <div className="flex items-center justify-center space-x-2 text-slate-600">
                    <Clock className="text-brand-cyan" size={16} />
                    <span className="text-sm">15:30 - 16:30</span>
                  </div>
                  <div className="flex items-center justify-center space-x-2 text-slate-600">
                    <Video className="text-brand-cyan" size={16} />
                    <span className="text-sm">Online • Link via email</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>



      {/* Chi siamo */}
      <section className="py-16 bg-gradient-to-br from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-6">Chi siamo</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              XEEL - Beyond Technology. Leader nell'innovazione strategica per il settore manifatturiero
            </p>
          </div>
          
          <div className="flex justify-center">
            <Card className="bg-white p-12 shadow-xl border border-slate-200 max-w-4xl">
              <CardContent className="p-0">
                <div className="text-center mb-8">
                  <img 
                    src={xeelLogo} 
                    alt="XEEL Logo" 
                    className="mx-auto mb-8 max-h-40 object-contain"
                  />
                  <h3 className="text-4xl font-bold text-brand-cyan mb-6">XEEL</h3>
                  <p className="text-2xl text-brand-dark-blue font-medium mb-8">beyond technology.</p>
                </div>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="bg-brand-cyan/10 rounded-full p-3 mt-1">
                      <Rocket className="text-brand-cyan" size={24} />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-slate-900 mb-2">Strategia & Innovazione</h4>
                      <p className="text-slate-700 leading-relaxed text-lg">
                        Pionieri nell'integrazione dell'Intelligenza Artificiale con i sistemi di produzione manifatturiera. 
                        Trasformiamo i dati di fabbrica in vantaggio strategico competitivo.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="bg-brand-blue/10 rounded-full p-3 mt-1">
                      <Brain className="text-brand-blue" size={24} />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-slate-900 mb-2">AI Manufacturing Platform</h4>
                      <p className="text-slate-700 leading-relaxed text-lg">
                        Soluzioni IA innovative che connettono ERP, MES, APS ai più avanzati modelli di AI generativa 
                        per ottimizzare pianificazione, preventivazione e controllo di processo.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="bg-brand-dark-blue/10 rounded-full p-3 mt-1">
                      <Plug className="text-brand-dark-blue" size={24} />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-slate-900 mb-2">Connettività Universale</h4>
                      <p className="text-slate-700 leading-relaxed text-lg">
                        Il nostro IA Connector 2025 è la "presa USB della fabbrica" che permette 
                        l'integrazione seamless tra sistemi industriali e intelligenze artificiali.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-500 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <div className="w-8 h-8 bg-brand-cyan rounded-lg flex items-center justify-center mr-3">
                  <Factory className="text-white" size={16} />
                </div>
                <span className="text-lg font-semibold">IA Workshop 2025</span>
              </div>
              <p className="text-slate-400 text-sm">
                Il futuro dell'IA aziendale inizia qui. Connetti i tuoi dati alle intelligenze artificiali più avanzate.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Contatti</h4>
              <div className="space-y-2 text-slate-400 text-sm">
                <div className="flex items-center">
                  <Mail className="mr-2" size={16} />
                  <span>info@xeel.tech</span>
                </div>
                <div className="flex items-center">
                  <Phone className="mr-2" size={16} />
                  <span>030 35 30 943</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="mr-2" size={16} />
                  <span>Brescia, Italia</span>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Workshop</h4>
              <div className="space-y-2 text-slate-400 text-sm">
                <div>Data: 24 Settembre 2025</div>
                <div>Orario: 15:30 - 16:30</div>
                <div>Modalità: Online</div>
                <div>Costo: Gratuito</div>
              </div>
            </div>
            

          </div>
          
          <div className="mt-8 pt-8 border-t border-slate-800 text-center text-slate-400 text-sm">
            <p>&copy; 2025 XEEL Workshop. Tutti i diritti riservati.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
