"use client"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Spotlight } from "@/components/ui/spotlight"
import { SplineScene } from "@/components/ui/spline-scene"
import AnimatedGradientBackground from "@/components/ui/animated-gradient-background"
import { SparklesCore } from "@/components/ui/sparkles"
import { BentoGrid, BentoCard } from "@/components/ui/bento-grid"
import { Navbar } from "@/components/ui/navbar"
import { Pricing } from "@/components/ui/pricing"
import {
  CheckCircle,
  ArrowRight,
  Bot,
  Workflow,
  Brain,
  MessageSquare,
  Cog,
  Mail,
  Phone,
  MapPin,
} from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-black">
      {/* Navigation Component */}
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
        <div className="container mx-auto px-4">
          <Card className="w-full h-[500px] bg-black/[0.96] relative overflow-hidden border-none">
            <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" />

            <div className="flex h-full">
              {/* Left content */}
              <div className="flex-1 p-8 relative z-10 flex flex-col justify-center">
                <h1 className="text-4xl md:text-5xl font-bold text-white bg-gradient-to-b from-neutral-50 to-neutral-400 bg-clip-text">
                  Sistemas de Software que Impulsan tu Negocio
                </h1>
                <p className="mt-4 text-neutral-300 max-w-lg">
                  Desarrollamos software personalizado, sistemas de gestión empresarial y soluciones tecnológicas que
                  automatizan procesos y aumentan la productividad de tu empresa.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 mt-8">
                  <Button
                    size="lg"
                    className="bg-white text-black hover:bg-gray-100"
                    onClick={() => window.open('https://wa.me/51913882945?text=Hola,%20quiero%20una%20consulta%20gratuita%20sobre%20software', '_blank')}
                  >
                    Consulta Gratuita
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-neutral-600 text-neutral-300 hover:bg-neutral-800 bg-transparent"
                    onClick={() => {
                      const section = document.getElementById('projects');
                      if (section) section.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    Ver Proyectos
                  </Button>
                </div>

                <div className="flex items-center gap-8 text-sm text-neutral-400 mt-6">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-400" />
                    <span>Sin Costos Ocultos</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-400" />
                    <span>Garantía de 30 Días</span>
                  </div>
                </div>
              </div>

              {/* Right content */}
              <div className="flex-1 relative">
                <SplineScene
                  scene="https://prod.spline.design/UbM7F-HZcyTbZ4y3/scene.splinecode"
                  className="w-full h-full"
                />
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Problem & Solution Section */}
      <section className="py-24 bg-black">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-white">¿Aún Gestionas Todo Manualmente?</h2>
              <div className="space-y-4 text-gray-300">
                <p className="flex items-start gap-3">
                  <span className="text-red-500 mt-1">✗</span>
                  Procesos lentos que podrían automatizarse con software personalizado
                </p>
                <p className="flex items-start gap-3">
                  <span className="text-red-500 mt-1">✗</span>
                  Sistemas obsoletos que limitan el crecimiento de tu empresa
                </p>
                <p className="flex items-start gap-3">
                  <span className="text-red-500 mt-1">✗</span>
                  Falta de integración entre diferentes herramientas y plataformas
                </p>
                <p className="flex items-start gap-3">
                  <span className="text-red-500 mt-1">✗</span>
                  Competidores con ventaja tecnológica por mejores sistemas
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-white">Desarrollamos Software que Funciona</h3>
              <div className="space-y-4 text-gray-300">
                <p className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  Sistemas de gestión empresarial completamente personalizados
                </p>
                <p className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  Aplicaciones web y móviles que impulsan tu negocio
                </p>
                <p className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  Integración perfecta con tus herramientas existentes
                </p>
                <p className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  ROI comprobado dentro de los primeros 60 días
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-black">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white">Nuestros Servicios de Desarrollo</h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Soluciones de software completas diseñadas para transformar tu negocio
            </p>
          </div>

          <BentoGrid className="lg:grid-rows-3">
            <BentoCard
              name="Sistemas de Gestión Empresarial"
              className="lg:row-start-1 lg:row-end-4 lg:col-start-2 lg:col-end-3"
              background={
                <div className="absolute inset-0">
                  <img 
                    src="/modern-erp-dashboard-interface-with-charts-and-dat.jpg" 
                    alt="Sistema ERP"
                    className="w-full h-full object-cover opacity-40"
                  />
                  <div className="absolute inset-0 bg-black/60 backdrop-blur-sm border border-white/10" />
                </div>
              }
              Icon={Bot}
              description="ERP, CRM y sistemas administrativos personalizados que centralizan toda la información de tu empresa en una sola plataforma."
              href="/proyectos"
              cta="Ver más"
            />
            <BentoCard
              name="Desarrollo Web & E-commerce"
              className="lg:col-start-1 lg:col-end-2 lg:row-start-1 lg:row-end-3"
              background={
                <div className="absolute inset-0">
                  <img 
                    src="/modern-e-commerce-website-with-shopping-cart-and-p.jpg" 
                    alt="E-commerce"
                    className="w-full h-full object-cover opacity-40"
                  />
                  <div className="absolute inset-0 bg-black/60 backdrop-blur-sm border border-white/10" />
                </div>
              }
              Icon={Workflow}
              description="Sitios web corporativos, tiendas online y plataformas de comercio electrónico que convierten visitantes en clientes."
              href="/proyectos"
              cta="Ver más"
            />
            <BentoCard
              name="Aplicaciones Móviles"
              className="lg:col-start-1 lg:col-end-2 lg:row-start-3 lg:row-end-4"
              background={
                <div className="absolute inset-0">
                  <img 
                    src="/mobile-app-interface-for-business-management-with-.jpg" 
                    alt="App Móvil"
                    className="w-full h-full object-cover opacity-40"
                  />
                  <div className="absolute inset-0 bg-black/60 backdrop-blur-sm border border-white/10" />
                </div>
              }
              Icon={Cog}
              description="Apps nativas para iOS y Android que conectan tu negocio con tus clientes de manera directa y eficiente."
              href="/proyectos"
              cta="Ver más"
            />
            <BentoCard
              name="Automatización de Procesos"
              className="lg:col-start-3 lg:col-end-3 lg:row-start-1 lg:row-end-2"
              background={
                <div className="absolute inset-0">
                  <img 
                    src="/automation-dashboard-with-workflow-diagrams-and-pr.jpg" 
                    alt="Automatización"
                    className="w-full h-full object-cover opacity-40"
                  />
                  <div className="absolute inset-0 bg-black/60 backdrop-blur-sm border border-white/10" />
                </div>
              }
              Icon={Brain}
              description="Software que automatiza tareas repetitivas y optimiza flujos de trabajo para mayor eficiencia operativa."
              href="/proyectos"
              cta="Ver más"
            />
            <BentoCard
              name="Integración de Sistemas"
              className="lg:col-start-3 lg:col-end-3 lg:row-start-2 lg:row-end-4"
              background={
                <div className="absolute inset-0">
                  <img 
                    src="/integration-platform-connecting-multiple-business-.jpg" 
                    alt="Integración"
                    className="w-full h-full object-cover opacity-40"
                  />
                  <div className="absolute inset-0 bg-black/60 backdrop-blur-sm border border-white/10" />
                </div>
              }
              Icon={MessageSquare}
              description="Conectamos todos tus sistemas existentes para que trabajen como uno solo, eliminando duplicación de datos."
              href="/proyectos"
              cta="Ver más"
            />
          </BentoGrid>
        </div>
      </section>
      {/* Technologies Marquee Section */}
      <section className="py-12 bg-black">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-white text-center mb-8">
            Tecnologías que Dominamos
          </h2>
          <div className="overflow-hidden relative">
            <div className="animate-marquee whitespace-nowrap flex items-center gap-12">
              {[
                { name: "Java", logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8HA74bZAbN6-29MWfzEDunTc8nHguD7V_bQ&s" },
                { name: "JavaScript", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/99/Unofficial_JavaScript_logo_2.svg/500px-Unofficial_JavaScript_logo_2.svg.png" },
                { name: "Laravel", logo: "https://picperf.io/https://laravelnews.s3.amazonaws.com/images/laravel-featured.png" },
                { name: "MySQL", logo: "https://d1.awsstatic.com/onedam/marketing-channels/website/aws/en_US/product-categories/databases/relational/approved/images/45329abe-a8cf-4c45-8536-095f89bb38f1.35d34371b7e33232bb7e9f493536b8823c93c832.png" },
                { name: "Supabase", logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvJjliwQrCqIfD9jhALDqo5Q84DsEV3Oy4-w&s" },
                { name: "Firebase", logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSW6eyjw-sncwZxtTnaQj66DdHF2PJ0uL6PGQ&s" },
                { name: "Google Gmail", logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTH4gzTMWt-bDnVIBhyVTp14PlQipbwDzuhpg&s" },
                { name: "React", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/React.svg/1200px-React.svg.png" },
                { name: "Tailwind", logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVgHWDyjwN9qZsPChFzc5PRfOOOqbfgXqR3w&s" },
                { name: "Astro", logo: "https://raw.githubusercontent.com/github/explore/5cc0a03a302ec862c4aeac2a22a513ae31c35432/topics/astro/astro.png" },
                { name: "Angular", logo: "https://raw.githubusercontent.com/Klerith/mas-talento/refs/heads/main/angular/angular-logo.png" },
                { name: "NestJS", logo: "https://www.drupal.org/files/project-images/nextjs-icon-dark-background.png" },
              ].map((tech) => (
                <div key={tech.name} className="flex flex-col items-center justify-center min-w-[120px]">
                  <img
                    src={tech.logo}
                    alt={tech.name}
                    className="h-12 w-12 object-contain mb-2"
                    loading="lazy"
                  />
                  <span className="text-gray-300 text-sm">{tech.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <style jsx>{`
          .animate-marquee {
            animation: marquee 22s linear infinite;
          }
          @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
        `}</style>
      </section>




      {/* Pricing Section */}
      <section className="py-24 bg-black">
        <Pricing
          title="Elige tu Plan de Desarrollo"
          description="Precios flexibles diseñados para escalar con el crecimiento de tu negocio\nTodos los planes incluyen configuración, capacitación y garantía de 30 días"
          plans={[
            {
              name: "Básico",
              price: "S/ 35",
              yearlyPrice: "S/ 300",
              period: "mes",
              features: [
                "Sitio web corporativo responsive",
                "Sistema básico de gestión (3 módulos)",
                "Integración con email marketing",
                "Panel de administración estándar",
                "Soporte por email",
                "Garantía de 30 días",
              ],
              description: "Perfecto para pequeñas empresas que inician su transformación digital",
              buttonText: "Comenzar Proyecto",
              href: "#contact",
              isPopular: false,
         
            },
            {
              name: "Profesional",
              price: "S/ 200",
              yearlyPrice: "S/ 2500",
              period: "mes",
              features: [
                "Sistema de gestión completo (ERP/CRM)",
                "Aplicación móvil nativa",
                "E-commerce con pasarela de pagos",
                "Automatización de procesos avanzada",
                "Soporte telefónico prioritario",
                "Integraciones personalizadas",
                "Reportes y analytics avanzados",
                "Capacitación del equipo incluida",
              ],
              description: "Ideal para empresas en crecimiento que buscan automatización completa",
              buttonText: "Solicitar Demo",
              href: "#contact",
              isPopular: true,
            
            },
            {
              name: "Empresarial",
              price: "S/ 1000",
              yearlyPrice: "S/ 10,000",
              period: "mes",
              features: [
                "Desarrollo de software completamente personalizado",
                "Arquitectura escalable en la nube",
                "Integraciones ilimitadas",
                "Consultor tecnológico dedicado",
                "Soporte 24/7 prioritario",
                "Seguridad y cumplimiento avanzado",
                "Soluciones white-label",
                "Revisiones trimestrales de negocio",
                "Capacitación y workshops personalizados",
              ],
              description: "Transformación digital completa para grandes organizaciones",
              buttonText: "Contactar Ventas",
              href: "#contact",
              isPopular: false,
             
            },
          ]}
        />
      </section>

      {/* Process Section */}
      <section className="py-24 bg-black">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white">Proceso Simple de 3 Pasos</h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Desde la consulta hasta la implementación, hacemos que el desarrollo sea sencillo
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center space-y-6">
              <div className="h-20 w-20 bg-white text-black rounded-full flex items-center justify-center mx-auto text-2xl font-bold">
                1
              </div>
              <h3 className="text-xl font-bold text-white">Análisis de Necesidades</h3>
              <p className="text-gray-300">
                Programamos una consulta gratuita para entender tus procesos actuales y identificar oportunidades de
                mejora
              </p>
            </div>

            <div className="text-center space-y-6">
              <div className="h-20 w-20 bg-white text-black rounded-full flex items-center justify-center mx-auto text-2xl font-bold">
                2
              </div>
              <h3 className="text-xl font-bold text-white">Diseño de Solución</h3>
              <p className="text-gray-300">
                Creamos una propuesta técnica detallada con arquitectura, funcionalidades y cronograma de desarrollo
              </p>
            </div>

            <div className="text-center space-y-6">
              <div className="h-20 w-20 bg-white text-black rounded-full flex items-center justify-center mx-auto text-2xl font-bold">
                3
              </div>
              <h3 className="text-xl font-bold text-white">Desarrollo e Implementación</h3>
              <p className="text-gray-300">
                Nuestro equipo desarrolla, prueba e implementa tu software con soporte continuo y capacitación incluida
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 overflow-hidden">
        <AnimatedGradientBackground
          Breathing={true}
          gradientColors={["#0A0A0A", "#2979FF", "#FF80AB", "#FF6D00", "#FFD600", "#00E676", "#3D5AFE"]}
          gradientStops={[35, 50, 60, 70, 80, 90, 100]}
        />
        <div className="relative z-10 container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto space-y-8">
            <div className="relative h-32 w-full flex flex-col items-center justify-center">
              <div className="w-full absolute inset-0">
                <SparklesCore
                  maxSize={1.4}
                  particleDensity={100}
                  className="w-full h-full"
                  particleColor="#FFFFFF"
                  speed={0.8}
                />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-center relative z-20 text-balance bg-gradient-to-r from-white via-gray-100 to-white bg-clip-text text-transparent">
                ¿Listo para transformar tu negocio con software personalizado?
              </h2>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button 
                    size="lg" 
                    variant="outline" 
                    className="border-white text-white hover:bg-white/10 bg-transparent"
                    onClick={() => window.location.href = '/proyectos'}
                  >
                    Ver Proyectos
                  </Button>
                  <Button 
                    size="lg" 
                    className="bg-white text-black hover:bg-gray-100"
                    onClick={() => window.open('https://wa.me/51913882945?text=Hola,%20quiero%20información%20sobre%20sus%20servicios', '_blank')}
                  >
                    Consulta Gratuita
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="relative py-20 bg-black border-t border-white/10 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/95 to-black/90" />

        <div className="relative z-10 container mx-auto px-4">
          <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-12">
            {/* Company Info */}
            <div className="lg:col-span-1 space-y-6">
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-white">WiñayTech</h3>
                <p className="text-gray-300 leading-relaxed">
                  Transformamos ideas en soluciones tecnológicas innovadoras.
                </p>
              </div>

              <div className="flex space-x-4">

                <a
                  href="https://www.facebook.com/profile.php?id=61579644281751"
                  className="p-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-all duration-300"
                >
                  <FacebookIcon className="h-5 w-5" />
                </a>
              </div>
            </div>

            {/* Services */}
            <div className="space-y-6">
              <h4 className="text-lg font-semibold text-white">Servicios</h4>
              <ul className="space-y-3">
                {[
                  "Sistemas de Gestión Empresarial",
                  "Desarrollo Web & E-commerce",
                  "Aplicaciones Móviles",
                  "Automatización de Procesos",
                  "Integración de Sistemas",
                ].map((service) => (
                  <li key={service}>
                    <a
                      href="#services"
                      className="text-gray-400 hover:text-white transition-colors duration-300 flex items-center group"
                    >
                      <ArrowRight className="h-3 w-3 mr-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      {service}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div className="space-y-6">
              <h4 className="text-lg font-semibold text-white">Empresa</h4>
              <ul className="space-y-3">
                {[
                  { name: "Nosotros", href: "#" },
                  { name: "Proyectos", href: "#projects" },
                  { name: "Blog", href: "#" },
                  { name: "Carreras", href: "#" },
                  { name: "Contacto", href: "#contact" },
                ].map((item) => (
                  <li key={item.name}>
                    <a
                      href={item.href}
                      className="text-gray-400 hover:text-white transition-colors duration-300 flex items-center group"
                    >
                      <ArrowRight className="h-3 w-3 mr-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              <h4 className="text-lg font-semibold text-white">Contacto</h4>
              <div className="space-y-4">
                <div className="flex items-center space-x-3 text-gray-300">
                  <div className="p-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg">
                    <Mail className="h-4 w-4" />
                  </div>
                  <a href="mailto:info@devsoft.com" className="hover:text-white transition-colors duration-300">
                    wiñaytech@gmail.com
                  </a>
                </div>

                <div className="flex items-center space-x-3 text-gray-300">
                  <div className="p-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg">
                    <Phone className="h-4 w-4" />
                  </div>
                  <a href="tel:+51 913882945" className="hover:text-white transition-colors duration-300">
                    (+51) 9138852945
                  </a>
                </div>

                <div className="flex items-center space-x-3 text-gray-300">
                  <div className="p-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <span>Ayacucho-Huamanga </span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="border-t border-white/10 mt-16 pt-8">
            <div className="flex flex-col lg:flex-row justify-between items-center space-y-4 lg:space-y-0">
              <p className="text-gray-400 text-center lg:text-left">
                © 2025 WiñayTech. Todos los derechos reservados.
              </p>

              <div className="flex flex-wrap justify-center lg:justify-end space-x-8">
                <a href="/privacy" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm">
                  Política de Privacidad
                </a>
                <a href="/terms" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm">
                  Términos de Servicio
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}


const FacebookIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...props} viewBox="0 0 24 24" fill="currentColor"><path d="M22.675 0h-21.35c-.733 0-1.325.592-1.325 1.325v21.351c0 .732.592 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.797.143v3.24l-1.918.001c-1.504 0-1.797.715-1.797 1.763v2.312h3.587l-.467 3.622h-3.12v9.294h6.116c.732 0 1.324-.592 1.324-1.324v-21.35c0-.733-.592-1.325-1.324-1.325z"/></svg>
);
