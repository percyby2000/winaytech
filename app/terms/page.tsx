import { Navbar } from "@/components/ui/navbar"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function TerminosServicio() {
  return (
    <div className="min-h-screen bg-black">
      <Navbar />

      <div className="container mx-auto px-4 py-24">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <Link href="/">
              <Button variant="ghost" className="text-white hover:bg-white/10 mb-4">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Volver al inicio
              </Button>
            </Link>
            <h1 className="text-4xl font-bold text-white mb-4">Términos de Servicio</h1>
            <p className="text-gray-400">Última actualización: septiembre 2025</p>
          </div>

          <div className="prose prose-invert max-w-none">
            <div className="space-y-8 text-gray-300">
              <section>
                <h2 className="text-2xl font-bold text-white mb-4">Aceptación de los Términos</h2>
                <p>
                  Al contratar o utilizar nuestros servicios de desarrollo de software, aplicaciones, páginas web y
                  soporte tecnológico, aceptas y te comprometes a cumplir con los términos y condiciones aquí
                  establecidos.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">Descripción del Servicio</h2>
                <p className="mb-4">
                  WiñayTech ofrece soluciones tecnológicas que incluyen, entre otros:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Desarrollo de software a medida</li>
                  <li>Creación y mantenimiento de aplicaciones móviles</li>
                  <li>Diseño y desarrollo de páginas web</li>
                  <li>Implementación de sistemas de gestión y automatización</li>
                  <li>Soporte técnico en redes y computadoras</li>
                  <li>Consultoría en tecnología y transformación digital</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">Responsabilidades del Usuario</h2>
                <p className="mb-4">Al utilizar nuestros servicios, te comprometes a:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Brindar información veraz, actualizada y completa para el desarrollo del servicio</li>
                  <li>Cumplir con las obligaciones de pago acordadas</li>
                  <li>No utilizar nuestros productos o servicios para fines ilícitos</li>
                  <li>Respetar los plazos y condiciones establecidos en los contratos o acuerdos</li>
                  <li>Mantener la confidencialidad de tus credenciales y accesos entregados</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">Limitación de Responsabilidad</h2>
                <p>
                  WiñayTech no será responsable por daños directos, indirectos o incidentales derivados del mal uso de
                  los servicios entregados. Nuestra responsabilidad en cualquier reclamo no excederá el monto pagado por
                  el servicio específico relacionado con dicho reclamo.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">Información de Contacto</h2>
                <p>
                  Para consultas sobre estos Términos de Servicio, puedes contactarnos en{" "}
                  <a href="mailto:wiñaytech@gmail.com" className="text-blue-400 hover:text-blue-300">
                    wiñaytech@gmail.com
                  </a>
                </p>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
