import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Helmet } from "react-helmet-async";

const Terms = () => {
  return (
    <>
      <Helmet>
        <html lang="es-AR" />
        <title>Términos y Condiciones - León Dorado Casino Buenos Aires</title>
        <meta name="description" content="Términos y condiciones de uso del sitio León Dorado Casino para la Provincia de Buenos Aires, Argentina." />
        <link rel="canonical" href="https://leonoradocasino.com/terminos-y-condiciones" />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        
        <main className="flex-grow bg-background py-16">
          <div className="container mx-auto px-4 max-w-4xl">
            <h1 className="text-4xl md:text-5xl font-bold text-primary mb-8">
              Términos y Condiciones
            </h1>
            
            <div className="prose prose-lg max-w-none space-y-8 text-foreground/80">
              <section>
                <p className="text-sm text-muted-foreground mb-6">
                  Última actualización: {new Date().getFullYear()}
                </p>
                
                <p className="leading-relaxed mb-6">
                  Bienvenido a León Dorado Casino, su portal de información sobre casinos online en la Provincia de Buenos Aires, Argentina. 
                  Al acceder y utilizar este sitio web, usted acepta cumplir con los siguientes términos y condiciones de uso. 
                  Le recomendamos leer detenidamente este documento antes de utilizar nuestros servicios.
                </p>
              </section>

              <section className="bg-card p-6 rounded-lg shadow-card">
                <h2 className="text-2xl font-bold text-primary mb-4">1. Aceptación de los Términos</h2>
                <p className="leading-relaxed">
                  Al acceder a León Dorado Casino y utilizar cualquiera de sus funciones, usted confirma que ha leído, 
                  comprendido y aceptado estos Términos y Condiciones en su totalidad. Si no está de acuerdo con alguna 
                  parte de estos términos, le solicitamos que no utilice este sitio web. Nos reservamos el derecho de 
                  modificar estos términos en cualquier momento, y dichas modificaciones entrarán en vigor inmediatamente 
                  después de su publicación en el sitio. Es responsabilidad del usuario revisar periódicamente estos 
                  términos para estar al tanto de cualquier cambio.
                </p>
              </section>

              <section className="bg-card p-6 rounded-lg shadow-card">
                <h2 className="text-2xl font-bold text-primary mb-4">2. Restricción de Edad</h2>
                <p className="leading-relaxed mb-4">
                  Este sitio web está dirigido exclusivamente a mayores de 18 años residentes en la Provincia de Buenos Aires, Argentina. 
                  Al utilizar León Dorado Casino, usted declara y garantiza que:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Tiene al menos 18 años de edad</li>
                  <li>Tiene la capacidad legal para celebrar contratos vinculantes</li>
                  <li>No está autoexcluido de participar en actividades de juego en Argentina</li>
                  <li>El acceso y uso de servicios de juego online es legal en su jurisdicción</li>
                  <li>Reside actualmente en la Provincia de Buenos Aires, Argentina</li>
                </ul>
                <p className="leading-relaxed mt-4">
                  Nos reservamos el derecho de solicitar prueba de edad en cualquier momento. El acceso a menores de 
                  edad está estrictamente prohibido y puede resultar en acciones legales tanto contra el menor como 
                  contra los responsables que hayan facilitado el acceso.
                </p>
              </section>

              <section className="bg-card p-6 rounded-lg shadow-card">
                <h2 className="text-2xl font-bold text-primary mb-4">3. Naturaleza Informativa del Sitio</h2>
                <p className="leading-relaxed">
                  León Dorado Casino es un sitio web informativo que proporciona reseñas, información y enlaces a 
                  plataformas de casinos online autorizados en la Provincia de Buenos Aires, Argentina. No operamos 
                  como un casino online ni procesamos apuestas directamente. Actuamos como intermediarios informativos 
                  entre usuarios y operadores de casinos legalmente autorizados. Cuando hace clic en enlaces a casinos 
                  externos desde nuestro sitio, será redirigido a sitios web de terceros que operan bajo sus propios 
                  términos y condiciones. No somos responsables del contenido, políticas de privacidad, prácticas o 
                  servicios de estos sitios de terceros.
                </p>
              </section>

              <section className="bg-card p-6 rounded-lg shadow-card">
                <h2 className="text-2xl font-bold text-primary mb-4">4. Enlaces de Afiliados</h2>
                <p className="leading-relaxed">
                  León Dorado Casino participa en programas de afiliados con operadores de casinos online. Esto significa 
                  que podemos recibir una comisión cuando los usuarios hacen clic en nuestros enlaces y se registran o 
                  realizan depósitos en los casinos recomendados. Estas relaciones de afiliación nunca influyen en 
                  nuestras reseñas u opiniones, que se basan únicamente en criterios objetivos de calidad, seguridad y 
                  cumplimiento regulatorio en la Provincia de Buenos Aires, Argentina. Cualquier compensación que recibamos 
                  se utiliza para mantener y mejorar este sitio web, proporcionándole información actualizada y precisa 
                  sobre las mejores opciones de juego online disponibles en su región.
                </p>
              </section>

              <section className="bg-card p-6 rounded-lg shadow-card">
                <h2 className="text-2xl font-bold text-primary mb-4">5. Exactitud de la Información</h2>
                <p className="leading-relaxed">
                  Nos esforzamos por proporcionar información precisa, actualizada y completa sobre casinos online en 
                  la Provincia de Buenos Aires, Argentina. Sin embargo, la industria del juego online es dinámica y está 
                  en constante evolución. Aunque hacemos todo lo posible para mantener nuestro contenido actualizado, 
                  no podemos garantizar que toda la información en el sitio sea siempre completamente precisa o actual. 
                  Los términos, bonificaciones, métodos de pago y otras características de los casinos pueden cambiar 
                  sin previo aviso. Le recomendamos encarecidamente que verifique todos los detalles importantes 
                  directamente con el casino antes de tomar cualquier decisión financiera. León Dorado Casino no asume 
                  responsabilidad alguna por decisiones tomadas basándose únicamente en la información proporcionada 
                  en este sitio.
                </p>
              </section>

              <section className="bg-card p-6 rounded-lg shadow-card">
                <h2 className="text-2xl font-bold text-primary mb-4">6. Juego Responsable</h2>
                <p className="leading-relaxed mb-4">
                  León Dorado Casino está comprometido con la promoción del juego responsable en la Provincia de Buenos Aires, Argentina. 
                  Reconocemos que el juego debe ser una forma de entretenimiento y nunca una solución a problemas 
                  financieros. Instamos a todos nuestros usuarios a:
                </p>
                <ul className="list-disc pl-6 space-y-2 mb-4">
                  <li>Establecer límites claros de tiempo y dinero antes de jugar</li>
                  <li>Nunca apostar dinero que no puedan permitirse perder</li>
                  <li>No intentar recuperar pérdidas mediante apuestas mayores</li>
                  <li>Tomar descansos regulares durante las sesiones de juego</li>
                  <li>No jugar bajo la influencia de sustancias que afecten el juicio</li>
                  <li>Buscar ayuda profesional si sienten que el juego está afectando negativamente su vida</li>
                </ul>
                <p className="leading-relaxed">
                  Proporcionamos información sobre recursos de ayuda para ludopatía disponibles en Argentina y 
                  específicamente en la Provincia de Buenos Aires. Si usted o alguien que conoce tiene problemas con 
                  el juego, no dude en contactar a organizaciones especializadas como la Lotería de la Provincia de 
                  Buenos Aires o Jugadores Anónimos Argentina.
                </p>
              </section>

              <section className="bg-card p-6 rounded-lg shadow-card">
                <h2 className="text-2xl font-bold text-primary mb-4">7. Limitación de Responsabilidad</h2>
                <p className="leading-relaxed">
                  León Dorado Casino y sus operadores, empleados, afiliados y socios no serán responsables por ningún 
                  daño directo, indirecto, incidental, consecuencial o punitivo que surja de o esté relacionado con el 
                  uso de este sitio web o de los casinos a los que proporcionamos enlaces. Esto incluye, pero no se 
                  limita a, pérdidas financieras, pérdida de datos, pérdida de ganancias o cualquier otro daño intangible. 
                  Al utilizar los enlaces a casinos de terceros, usted asume toda la responsabilidad por cualquier 
                  resultado derivado de su interacción con esas plataformas. No garantizamos los resultados del juego, 
                  la disponibilidad continua de los servicios de terceros, ni la precisión de la información proporcionada 
                  por operadores externos en la Provincia de Buenos Aires, Argentina.
                </p>
              </section>

              <section className="bg-card p-6 rounded-lg shadow-card">
                <h2 className="text-2xl font-bold text-primary mb-4">8. Propiedad Intelectual</h2>
                <p className="leading-relaxed">
                  Todo el contenido de León Dorado Casino, incluyendo pero no limitado a textos, gráficos, logotipos, 
                  iconos, imágenes, clips de audio, descargas digitales y compilaciones de datos, es propiedad de León 
                  Dorado Casino o de sus proveedores de contenido y está protegido por las leyes de derechos de autor 
                  de Argentina e internacionales. El uso no autorizado de cualquier material de este sitio puede violar 
                  leyes de derechos de autor, marcas registradas y otras leyes aplicables. Usted puede ver y descargar 
                  material de este sitio solo para uso personal y no comercial, siempre que mantenga intactos todos los 
                  avisos de derechos de autor y propiedad.
                </p>
              </section>

              <section className="bg-card p-6 rounded-lg shadow-card">
                <h2 className="text-2xl font-bold text-primary mb-4">9. Conducta del Usuario</h2>
                <p className="leading-relaxed mb-4">
                  Al utilizar León Dorado Casino, usted se compromete a no:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Utilizar el sitio para cualquier propósito ilegal o no autorizado en la Provincia de Buenos Aires, Argentina</li>
                  <li>Intentar obtener acceso no autorizado a cualquier parte del sitio</li>
                  <li>Interferir con el funcionamiento adecuado del sitio</li>
                  <li>Transmitir virus, malware o código malicioso</li>
                  <li>Realizar ingeniería inversa, descompilar o desensamblar cualquier parte del sitio</li>
                  <li>Recopilar información de otros usuarios sin su consentimiento</li>
                  <li>Suplantar a otras personas o entidades</li>
                  <li>Participar en actividades fraudulentas o engañosas</li>
                </ul>
              </section>

              <section className="bg-card p-6 rounded-lg shadow-card">
                <h2 className="text-2xl font-bold text-primary mb-4">10. Modificaciones del Servicio</h2>
                <p className="leading-relaxed">
                  Nos reservamos el derecho de modificar, suspender o discontinuar cualquier aspecto de León Dorado Casino 
                  en cualquier momento, con o sin previo aviso. Esto incluye la disponibilidad de características, 
                  funcionalidades o contenido específico. No seremos responsables ante usted ni ante terceros por 
                  cualquier modificación, suspensión o discontinuación del servicio. Haremos esfuerzos razonables para 
                  notificar a los usuarios sobre cambios significativos cuando sea posible.
                </p>
              </section>

              <section className="bg-card p-6 rounded-lg shadow-card">
                <h2 className="text-2xl font-bold text-primary mb-4">11. Jurisdicción y Ley Aplicable</h2>
                <p className="leading-relaxed">
                  Estos Términos y Condiciones se regirán e interpretarán de acuerdo con las leyes de la República 
                  Argentina y específicamente las regulaciones aplicables en la Provincia de Buenos Aires. Cualquier 
                  disputa relacionada con estos términos o con el uso de León Dorado Casino se someterá a la jurisdicción 
                  exclusiva de los tribunales competentes de la Provincia de Buenos Aires, Argentina. Al utilizar este 
                  sitio, usted acepta someterse a la jurisdicción personal de dichos tribunales.
                </p>
              </section>

              <section className="bg-card p-6 rounded-lg shadow-card">
                <h2 className="text-2xl font-bold text-primary mb-4">12. Divisibilidad</h2>
                <p className="leading-relaxed">
                  Si cualquier disposición de estos Términos y Condiciones se considera inválida, ilegal o inaplicable 
                  por un tribunal de jurisdicción competente en la Provincia de Buenos Aires, Argentina, dicha disposición 
                  se modificará e interpretará para lograr los objetivos de dicha disposición en la mayor medida posible 
                  bajo la ley aplicable, y las disposiciones restantes continuarán en pleno vigor y efecto.
                </p>
              </section>

              <section className="bg-card p-6 rounded-lg shadow-card">
                <h2 className="text-2xl font-bold text-primary mb-4">13. Contacto</h2>
                <p className="leading-relaxed">
                  Si tiene preguntas, comentarios o inquietudes sobre estos Términos y Condiciones, o sobre cualquier 
                  aspecto de León Dorado Casino, por favor no dude en ponerse en contacto con nosotros a través de 
                  nuestra página de <a href="/contacto" className="text-accent hover:underline">contacto</a>. 
                  Nos esforzamos por responder a todas las consultas en un plazo razonable y proporcionar la asistencia 
                  necesaria a nuestros usuarios en la Provincia de Buenos Aires, Argentina.
                </p>
              </section>

              <div className="bg-accent/10 border-l-4 border-accent p-6 rounded mt-8">
                <p className="font-semibold text-accent mb-2">Recordatorio Importante:</p>
                <p className="text-foreground/80 leading-relaxed">
                  Al continuar utilizando León Dorado Casino, usted reconoce que ha leído, comprendido y aceptado 
                  estos Términos y Condiciones en su totalidad. Si no está de acuerdo con estos términos, debe 
                  cesar inmediatamente el uso de este sitio web.
                </p>
              </div>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default Terms;
