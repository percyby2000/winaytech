"use client"
import { Navbar } from "@/components/ui/navbar"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, ArrowLeft, Facebook, Linkedin, Mail, MapPin, Phone, Twitter } from "lucide-react"
import Link from "next/link"

export default function ProyectosPage() {
  return (
    <div className="min-h-screen bg-black">
      <Navbar />

      <div className="pt-24">
        <div className="container mx-auto px-4 py-8">


          {/* Projects Gallery Section */}
          <section id="projects" className="py-24 bg-black">
            <div className="container mx-auto px-4">
              <div className="text-center space-y-4 mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-white">Proyectos Realizados</h2>
                <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                  Descubre algunos de nuestros proyectos más exitosos y las soluciones que hemos desarrollado
                </p>
              </div>

              {/* Project Gallery Grid */}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                {/* Project 1 */}
                <Card className="bg-black/80 backdrop-blur-sm border-white/10 overflow-hidden group hover:border-white/20 transition-all duration-300">
                  <div className="aspect-video bg-gradient-to-br from-blue-900/40 to-purple-900/40 relative overflow-hidden">
                    <img
                      src="/hotel.png"
                      alt="Sistema ERP para Hoteles"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-300" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-white font-semibold text-lg">Sistema POS </h3>
                      <p className="text-gray-300 text-sm">Para hoteles, restaurantes, farmacias y más</p>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <div className="flex text-yellow-400">{"★".repeat(5)}</div>
                      <p className="text-gray-300">
                        "Sistema ERP completo que optimiza todas las operaciones empresariales. Aumenta la eficiencia de tu negocio hasta un 300%."
                      </p>
                      <Button 
                        className="w-full bg-black text-white border border-gray-600 hover:bg-gray-800"
                        onClick={() => window.open('https://wa.me/51913882945?text=Hola,%20quiero%20ver%20un%20demo%20del%20Sistema%20ERP', '_blank')}
                      >
                        Ver Demo
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Project 2 */}
                <Card className="bg-black/80 backdrop-blur-sm border-white/10 overflow-hidden group hover:border-white/20 transition-all duration-300">
                  <div className="aspect-video bg-gradient-to-br from-green-900/40 to-teal-900/40 relative overflow-hidden">
                    <img
                      src="/mobile-app-interface-for-business-management-with-.jpg"
                      alt="App Móvil Empresarial"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-300" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-white font-semibold text-lg">App Móvil Empresarial</h3>
                      <p className="text-gray-300 text-sm">Aplicaciones nativas iOS/Android</p>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <div className="flex text-yellow-400">{"★".repeat(5)}</div>
                      <p className="text-gray-300">
                        "Desarrollamos aplicaciones móviles a medida para tu empresa. Lleva tu negocio al bolsillo de tus clientes con tecnología de vanguardia."
                      </p>
                      <Button 
                        className="w-full bg-black text-white border border-gray-600 hover:bg-gray-800"
                        onClick={() => window.open('https://wa.me/51913882945?text=Hola,%20quiero%20ver%20un%20demo%20de%20la%20App%20Móvil', '_blank')}
                      >
                        Ver Demo
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Project 3 */}
                <Card className="bg-black/80 backdrop-blur-sm border-white/10 overflow-hidden group hover:border-white/20 transition-all duration-300">
                  <div className="aspect-video bg-gradient-to-br from-orange-900/40 to-red-900/40 relative overflow-hidden">
                    <img
                      src="/modern-e-commerce-website-with-shopping-cart-and-p.jpg"
                      alt="E-commerce Profesional"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-300" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-white font-semibold text-lg">E-commerce Profesional</h3>
                      <p className="text-gray-300 text-sm">Tiendas online completas</p>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <div className="flex text-yellow-400">{"★".repeat(5)}</div>
                      <p className="text-gray-300">
                        "Plataformas de comercio electrónico robustas y escalables. Vende online con pasarelas de pago integradas y gestión completa."
                      </p>
                      <Button 
                        className="w-full bg-black text-white border border-gray-600 hover:bg-gray-800"
                        onClick={() => window.open('https://ecommerce-demo-winaytech.vercel.app', '_blank')}
                      >
                        Ver Demo Live
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Project 4 */}
                <Card className="bg-black/80 backdrop-blur-sm border-white/10 overflow-hidden group hover:border-white/20 transition-all duration-300">
                  <div className="aspect-video bg-gradient-to-br from-purple-900/40 to-pink-900/40 relative overflow-hidden">
                    <img
                      src="/pweb.png"
                      alt="Páginas Web Profesionales"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-300" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-white font-semibold text-lg">Páginas Web Profesionales</h3>
                      <p className="text-gray-300 text-sm">Sitios web modernos y responsivos</p>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <div className="flex text-yellow-400">{"★".repeat(5)}</div>
                      <p className="text-gray-300">
                        "Diseñamos y desarrollamos sitios web profesionales que impulsan tu presencia online y atraen más clientes a tu negocio."
                      </p>
                      <Button 
                        className="w-full bg-black text-white border border-gray-600 hover:bg-gray-800"
                        onClick={() => window.open('https://portfolio-winaytech.vercel.app', '_blank')}
                      >
                        Ver Demo Live
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Project 5 */}
                <Card className="bg-black/80 backdrop-blur-sm border-white/10 overflow-hidden group hover:border-white/20 transition-all duration-300">
                  <div className="aspect-video bg-gradient-to-br from-cyan-900/40 to-blue-900/40 relative overflow-hidden">
                    <img
                      src="/boda.png"
                      alt="Landing Page para Bodas"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-300" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-white font-semibold text-lg">Landing Page para Bodas</h3>
                      <p className="text-gray-300 text-sm">Invitaciones digitales elegantes</p>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <div className="flex text-yellow-400">{"★".repeat(5)}</div>
                      <p className="text-gray-300">
                        "Invitaciones digitales interactivas para bodas con diseño único, contador regresivo, mapa de ubicación y confirmación de asistencia online."
                      </p>
                      <Button 
                        className="w-full bg-black text-white border border-gray-600 hover:bg-gray-800"
                        onClick={() => window.open('https://boda-demo-winaytech.vercel.app', '_blank')}
                      >
                        Ver Demo Live
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Project 6 */}
                <Card className="bg-black/80 backdrop-blur-sm border-white/10 overflow-hidden group hover:border-white/20 transition-all duration-300">
                  <div className="aspect-video bg-gradient-to-br from-yellow-900/40 to-orange-900/40 relative overflow-hidden">
                    <img
                      src="/marketing.png"
                      alt="Sistema Médico Integral"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-300" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-white font-semibold text-lg">marketing digital</h3>
                      <p className="text-gray-300 text-sm">👉 Consígue más visibilidad, clientes y ventas a través de herramientas digitales</p>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <div className="flex text-yellow-400">{"★".repeat(5)}</div>
                      <p className="text-gray-300">
                        "Ofrecemos estrategias de marketing digital para que tu negocio crezca en internet: gestión de redes sociales, creación de campañas publicitarias, diseño de páginas web y automatización para captar más clientes."
                      </p>
                      <Button 
                        className="w-full bg-black text-white border border-gray-600 hover:bg-gray-800"
                        onClick={() => window.open('https://wa.me/51913882945?text=Hola,%20quiero%20obtener%20mas%20información', '_blank')}
                      >
                        Ver Demo Live
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Call to Action for Projects */}
              <div className="text-center">
                <Button 
                  size="lg" 
                  className="bg-white text-black hover:bg-gray-100"
                  onClick={() => window.open('https://wa.me/51913882945?text=Hola,%20quiero%20más%20información%20sobre%20sus%20proyectos', '_blank')}
                >
                  Solicitar Información
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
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
                      href="/#services"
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
