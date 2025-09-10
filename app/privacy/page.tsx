import { Navbar } from "@/components/ui/navbar"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function PoliticaPrivacidad() {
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
            <h1 className="text-4xl font-bold text-white mb-4">Política de Privacidad</h1>
            <p className="text-gray-400">Última actualización: septiembre 2025</p>
          </div>

          <div className="prose prose-invert max-w-none">
            <div className="space-y-8 text-gray-300">
              <section>
                <h2 className="text-2xl font-bold text-white mb-4">Información que recopilamos</h2>
                <p className="mb-4">
                  Recopilamos la información que nos proporcionas directamente, como cuando solicitas un desarrollo de
                  software, contratas nuestros servicios de soporte tecnológico o nos contactas para atención al cliente.
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Datos de contacto (nombre, correo electrónico, número de teléfono)</li>
                  <li>Requisitos y especificaciones de proyectos</li>
                  <li>Preferencias de comunicación</li>
                  <li>Datos de uso relacionados con nuestros productos o servicios</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">Cómo usamos tu información</h2>
                <p className="mb-4">La información recopilada se utiliza para:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Brindar, personalizar y mejorar nuestros servicios de software y soporte</li>
                  <li>Comunicarnos contigo sobre avances de proyectos y novedades</li>
                  <li>Analizar el uso de nuestras soluciones y optimizar su rendimiento</li>
                  <li>Cumplir con requisitos legales y contractuales</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">Seguridad de los datos</h2>
                <p>
                  Aplicamos medidas técnicas y organizativas para proteger tu información personal frente a accesos no
                  autorizados, pérdidas, alteraciones o divulgaciones indebidas. No obstante, ningún sistema es 100%
                  seguro y no podemos garantizar protección absoluta.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">Compartición de información</h2>
                <p>
                  No compartimos tu información personal con terceros, salvo que sea necesario para el cumplimiento del
                  servicio contratado (por ejemplo, proveedores tecnológicos) o por obligación legal.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">Contáctanos</h2>
                <p>
                  Si tienes alguna consulta sobre esta Política de Privacidad o sobre el manejo de tus datos, puedes
                  escribirnos a{" "}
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
