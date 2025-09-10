"use client"
import { Navbar } from "@/components/ui/navbar"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { BentoGrid, BentoCard } from "@/components/ui/bento-grid"
import { 
  ArrowRight, 
  ArrowLeft, 
  Facebook, 
  Linkedin, 
  Mail, 
  MapPin, 
  Phone, 
  Twitter,
  Bot,
  Workflow,
  Brain,
  MessageSquare,
  Cog,
  CheckCircle,
  Star,
  Clock,
  Shield,
  Zap
} from "lucide-react"
import Link from "next/link"

export default function ServiciosPage() {
  return (
    <div className="min-h-screen bg-black">
      <Navbar />

      <div className="pt-24">
        <div className="container mx-auto px-4 py-8">


          {/* Services Header Section */}
          <section className="py-24 bg-black">
            <div className="container mx-auto px-4">
              <div className="text-center space-y-4 mb-16">
                <h1 className="text-4xl md:text-5xl font-bold text-white">Nuestros Servicios</h1>
                <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                  Ofrecemos soluciones tecnológicas completas para transformar tu negocio y llevarlo al siguiente nivel
                </p>
              </div>

              {/* Services Grid */}
              <BentoGrid className="lg:grid-rows-3 mb-16">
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
                  description="Desarrollamos ERP, CRM y sistemas administrativos personalizados que centralizan toda la información de tu empresa en una sola plataforma, optimizando procesos y mejorando la toma de decisiones."
                  href="#"
                  cta="Ver más detalles"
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
                  description="Creamos sitios web corporativos, tiendas online y plataformas de comercio electrónico modernas que convierten visitantes en clientes y aumentan tus ventas."
                  href="#"
                  cta="Ver más detalles"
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
                  description="Desarrollamos apps nativas para iOS y Android que conectan tu negocio con tus clientes de manera directa, eficiente y con una experiencia de usuario excepcional."
                  href="#"
                  cta="Ver más detalles"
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
                  description="Automatizamos tareas repetitivas y optimizamos flujos de trabajo para mayor eficiencia operativa, reduciendo costos y errores humanos."
                  href="#"
                  cta="Ver más detalles"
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
                  description="Conectamos todos tus sistemas existentes para que trabajen como uno solo, eliminando duplicación de datos y mejorando la comunicación entre departamentos."
                  href="#"
                  cta="Ver más detalles"
                />
              </BentoGrid>

              {/* Detailed Services Section */}
              <div className="grid lg:grid-cols-2 gap-16 mb-16">
                {/* Service 1 - ERP/CRM */}
                <Card className="bg-black/80 backdrop-blur-sm border-white/10 p-8">
                  <div className="space-y-6">
                    <div className="flex items-center space-x-4">
                      <div className="p-3 bg-blue-500/10 rounded-lg">
                        <Bot className="h-8 w-8 text-blue-400" />
                      </div>
                      <h3 className="text-2xl font-bold text-white">Sistemas ERP & CRM</h3>
                    </div>
                    <p className="text-gray-300">
                      Transformamos la gestión de tu empresa con sistemas integrados que unifican ventas, inventario, 
                      finanzas y recursos humanos en una sola plataforma.
                    </p>
                    <div className="space-y-3">
                      <h4 className="text-lg font-semibold text-white">Incluye:</h4>
                      <ul className="space-y-2">
                        {[
                          "Gestión de inventarios en tiempo real",
                          "Control de ventas y facturación",
                          "Administración de clientes y proveedores",
                          "Reportes financieros automatizados",
                          "Dashboard ejecutivo personalizado",
                          "Integración con sistemas contables"
                        ].map((feature) => (
                          <li key={feature} className="flex items-center space-x-2 text-gray-300">
                            <CheckCircle className="h-4 w-4 text-green-400" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Card>

                {/* Service 2 - Web Development */}
                <Card className="bg-black/80 backdrop-blur-sm border-white/10 p-8">
                  <div className="space-y-6">
                    <div className="flex items-center space-x-4">
                      <div className="p-3 bg-green-500/10 rounded-lg">
                        <Workflow className="h-8 w-8 text-green-400" />
                      </div>
                      <h3 className="text-2xl font-bold text-white">Desarrollo Web</h3>
                    </div>
                    <p className="text-gray-300">
                      Creamos presencia digital impactante con sitios web modernos, rápidos y optimizados para 
                      convertir visitantes en clientes.
                    </p>
                    <div className="space-y-3">
                      <h4 className="text-lg font-semibold text-white">Incluye:</h4>
                      <ul className="space-y-2">
                        {[
                          "Diseño responsive para todos los dispositivos",
                          "Optimización SEO para mayor visibilidad",
                          "E-commerce con pasarelas de pago",
                          "Panel de administración intuitivo",
                          "Integración con redes sociales",
                          "Certificados SSL y seguridad avanzada"
                        ].map((feature) => (
                          <li key={feature} className="flex items-center space-x-2 text-gray-300">
                            <CheckCircle className="h-4 w-4 text-green-400" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Card>

                {/* Service 3 - Mobile Apps */}
                <Card className="bg-black/80 backdrop-blur-sm border-white/10 p-8">
                  <div className="space-y-6">
                    <div className="flex items-center space-x-4">
                      <div className="p-3 bg-purple-500/10 rounded-lg">
                        <Cog className="h-8 w-8 text-purple-400" />
                      </div>
                      <h3 className="text-2xl font-bold text-white">Aplicaciones Móviles</h3>
                    </div>
                    <p className="text-gray-300">
                      Desarrollamos apps nativas que conectan tu negocio con tus clientes, mejorando la experiencia 
                      y fidelización.
                    </p>
                    <div className="space-y-3">
                      <h4 className="text-lg font-semibold text-white">Incluye:</h4>
                      <ul className="space-y-2">
                        {[
                          "Apps nativas para iOS y Android",
                          "Diseño UX/UI moderno y atractivo",
                          "Notificaciones push personalizadas",
                          "Integración con sistemas existentes",
                          "Funcionalidades offline",
                          "Actualizaciones y soporte continuo"
                        ].map((feature) => (
                          <li key={feature} className="flex items-center space-x-2 text-gray-300">
                            <CheckCircle className="h-4 w-4 text-green-400" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Card>

                {/* Service 4 - Automation */}
                <Card className="bg-black/80 backdrop-blur-sm border-white/10 p-8">
                  <div className="space-y-6">
                    <div className="flex items-center space-x-4">
                      <div className="p-3 bg-orange-500/10 rounded-lg">
                        <Brain className="h-8 w-8 text-orange-400" />
                      </div>
                      <h3 className="text-2xl font-bold text-white">Automatización</h3>
                    </div>
                    <p className="text-gray-300">
                      Automatizamos procesos repetitivos para que tu equipo se enfoque en tareas estratégicas que 
                      generen mayor valor.
                    </p>
                    <div className="space-y-3">
                      <h4 className="text-lg font-semibold text-white">Incluye:</h4>
                      <ul className="space-y-2">
                        {[
                          "Automatización de procesos de negocio",
                          "Workflows personalizados",
                          "Integración con herramientas existentes",
                          "Reportes automáticos",
                          "Alertas y notificaciones inteligentes",
                          "Reducción de errores humanos"
                        ].map((feature) => (
                          <li key={feature} className="flex items-center space-x-2 text-gray-300">
                            <CheckCircle className="h-4 w-4 text-green-400" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Card>
              </div>

              {/* Why Choose Us Section */}
              <div className="text-center space-y-8 mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-white">¿Por qué elegir WiñayTech?</h2>
                <div className="grid md:grid-cols-4 gap-8">
                  <div className="text-center space-y-4">
                    <div className="mx-auto w-16 h-16 bg-blue-500/10 rounded-full flex items-center justify-center">
                      <Star className="h-8 w-8 text-blue-400" />
                    </div>
                    <h3 className="text-xl font-bold text-white">Experiencia</h3>
                    <p className="text-gray-300">Más de 5 años desarrollando soluciones tecnológicas exitosas</p>
                  </div>
                  
                  <div className="text-center space-y-4">
                    <div className="mx-auto w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center">
                      <Clock className="h-8 w-8 text-green-400" />
                    </div>
                    <h3 className="text-xl font-bold text-white">Entrega Rápida</h3>
                    <p className="text-gray-300">Proyectos entregados en tiempo record sin comprometer calidad</p>
                  </div>
                  
                  <div className="text-center space-y-4">
                    <div className="mx-auto w-16 h-16 bg-purple-500/10 rounded-full flex items-center justify-center">
                      <Shield className="h-8 w-8 text-purple-400" />
                    </div>
                    <h3 className="text-xl font-bold text-white">Soporte 24/7</h3>
                    <p className="text-gray-300">Atención continua y mantenimiento de todos nuestros sistemas</p>
                  </div>
                  
                  <div className="text-center space-y-4">
                    <div className="mx-auto w-16 h-16 bg-orange-500/10 rounded-full flex items-center justify-center">
                      <Zap className="h-8 w-8 text-orange-400" />
                    </div>
                    <h3 className="text-xl font-bold text-white">Tecnología Avanzada</h3>
                    <p className="text-gray-300">Utilizamos las últimas tecnologías y mejores prácticas</p>
                  </div>
                </div>
              </div>

              {/* Call to Action */}
              <div className="text-center space-y-8">
                <h2 className="text-3xl md:text-4xl font-bold text-white">¿Listo para transformar tu negocio?</h2>
                <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                  Contáctanos hoy y descubre cómo nuestras soluciones pueden impulsar el crecimiento de tu empresa
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button 
                    size="lg" 
                    className="bg-white text-black hover:bg-gray-100"
                    onClick={() => window.open('https://wa.me/51913882945?text=Hola,%20quiero%20información%20sobre%20sus%20servicios', '_blank')}
                  >
                    Consulta Gratuita
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                  <Button 
                    size="lg" 
                    variant="outline" 
                    className="border-white text-white hover:bg-white/10 bg-transparent"
                    onClick={() => window.location.href = '/proyectos'}
                  >
                    Ver Proyectos
                  </Button>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>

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
                  Transformamos empresas a través del desarrollo de software personalizado y soluciones tecnológicas
                  innovadoras.
                </p>
              </div>

              <div className="flex space-x-4">

                <a
                  href="https://www.facebook.com/profile.php?id=61579644281751"
                  className="p-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-all duration-300"
                >
                  <Facebook className="h-5 w-5" />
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
                      href="/servicios"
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
                  { name: "Nosotros", href: "/nosotros" },
                  { name: "Proyectos", href: "/proyectos" },
                  { name: "Servicios", href: "/servicios" },
                  { name: "Blog", href: "#" },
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
                  <a href="mailto:wiñaytech@gmail.com" className="hover:text-white transition-colors duration-300">
                    wiñaytech@gmail.com
                  </a>
                </div>

                <div className="flex items-center space-x-3 text-gray-300">
                  <div className="p-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg">
                    <Phone className="h-4 w-4" />
                  </div>
                  <a href="tel:+51913882945" className="hover:text-white transition-colors duration-300">
                    (+51) 913882945
                  </a>
                </div>

                <div className="flex items-center space-x-3 text-gray-300">
                  <div className="p-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <span>Ayacucho-Huamanga</span>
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
