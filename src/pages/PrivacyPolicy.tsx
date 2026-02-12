import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Helmet } from "react-helmet-async";

const PrivacyPolicy = () => {
  return (
    <>
      <Helmet>
        <html lang="es-AR" />
        <title>Política de Privacidad - León Dorado Casino Buenos Aires</title>
        <meta name="description" content="Política de privacidad y protección de datos personales de León Dorado Casino para la Provincia de Buenos Aires, Argentina." />
        <link rel="canonical" href="https://leonoradocasino.com/politica-de-privacidad" />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        
        <main className="flex-grow bg-background py-16">
          <div className="container mx-auto px-4 max-w-4xl">
            <h1 className="text-4xl md:text-5xl font-bold text-primary mb-8">
              Política de Privacidad
            </h1>
            
            <div className="prose prose-lg max-w-none space-y-8 text-foreground/80">
              <section>
                <p className="text-sm text-muted-foreground mb-6">
                  Última actualización: {new Date().getFullYear()}
                </p>
                
                <p className="leading-relaxed mb-6">
                  En León Dorado Casino, la protección de sus datos personales es una prioridad fundamental. 
                  Esta Política de Privacidad explica cómo recopilamos, utilizamos, almacenamos y protegemos 
                  la información personal de nuestros usuarios en la Provincia de Buenos Aires, Argentina, 
                  en cumplimiento con la Ley N° 25.326 de Protección de Datos Personales de la República Argentina 
                  y las normativas vigentes aplicables.
                </p>
              </section>

              <section className="bg-card p-6 rounded-lg shadow-card">
                <h2 className="text-2xl font-bold text-primary mb-4">1. Responsable del Tratamiento de Datos</h2>
                <p className="leading-relaxed mb-4">
                  El responsable del tratamiento de sus datos personales es:
                </p>
                <div className="bg-muted/30 p-4 rounded-lg">
                  <p className="font-semibold text-foreground">León Dorado Casino</p>
                  <p className="text-sm text-foreground/80">Buenos Aires, Provincia de Buenos Aires, Argentina</p>
                  <p className="text-sm text-foreground/80">Correo electrónico: privacidad@leonoradocasino.com</p>
                </div>
                <p className="leading-relaxed mt-4">
                  Como titular de sus datos personales, usted tiene el derecho de conocer quién es responsable 
                  de su información y cómo ejercer sus derechos según lo establecido en la legislación argentina 
                  de protección de datos personales.
                </p>
              </section>

              <section className="bg-card p-6 rounded-lg shadow-card">
                <h2 className="text-2xl font-bold text-primary mb-4">2. Información que Recopilamos</h2>
                <p className="leading-relaxed mb-4">
                  León Dorado Casino es un sitio web informativo que actúa como intermediario entre usuarios 
                  y operadores de casinos online autorizados en la Provincia de Buenos Aires. La información 
                  que podemos recopilar incluye:
                </p>

                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold text-primary mb-2">2.1 Información Recopilada Automáticamente</h3>
                    <ul className="list-disc pl-6 space-y-2">
                      <li>
                        <strong>Datos de navegación:</strong> Dirección IP, tipo de navegador, sistema operativo, 
                        páginas visitadas, tiempo de permanencia, y enlaces en los que hace clic.
                      </li>
                      <li>
                        <strong>Cookies y tecnologías similares:</strong> Como se describe en nuestra Política de Cookies, 
                        utilizamos cookies para mejorar la experiencia del usuario y realizar análisis estadísticos.
                      </li>
                      <li>
                        <strong>Datos de geolocalización:</strong> Información general sobre su ubicación basada en su 
                        dirección IP para verificar que accede desde la Provincia de Buenos Aires, Argentina.
                      </li>
                      <li>
                        <strong>Identificadores de dispositivos:</strong> Información sobre el dispositivo que utiliza 
                        para acceder a nuestro sitio, incluyendo tipo de dispositivo, modelo, y configuración.
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-primary mb-2">2.2 Información Proporcionada Voluntariamente</h3>
                    <ul className="list-disc pl-6 space-y-2">
                      <li>
                        <strong>Formulario de contacto:</strong> Si utiliza nuestro formulario de contacto, recopilamos 
                        su nombre, dirección de correo electrónico, asunto del mensaje y contenido de su consulta.
                      </li>
                      <li>
                        <strong>Suscripciones (si aplicable):</strong> Si se suscribe a newsletters o actualizaciones, 
                        recopilamos su dirección de correo electrónico y preferencias de comunicación.
                      </li>
                      <li>
                        <strong>Comentarios y feedback:</strong> Cualquier información que nos proporcione a través 
                        de encuestas, formularios de retroalimentación o comunicaciones directas.
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-primary mb-2">2.3 Información de Terceros</h3>
                    <p className="leading-relaxed">
                      Cuando hace clic en enlaces a casinos asociados desde nuestro sitio, puede ser redirigido a 
                      plataformas de terceros que tienen sus propias políticas de privacidad. León Dorado Casino 
                      no es responsable de la recopilación o el uso de datos por parte de estos terceros. 
                      Le recomendamos revisar las políticas de privacidad de cada plataforma a la que acceda 
                      desde nuestro sitio.
                    </p>
                  </div>
                </div>
              </section>

              <section className="bg-card p-6 rounded-lg shadow-card">
                <h2 className="text-2xl font-bold text-primary mb-4">3. Finalidad del Tratamiento de Datos</h2>
                <p className="leading-relaxed mb-4">
                  Utilizamos la información recopilada para los siguientes propósitos legítimos:
                </p>
                <ul className="list-disc pl-6 space-y-3">
                  <li>
                    <strong>Operación del sitio web:</strong> Garantizar el funcionamiento adecuado de León Dorado Casino, 
                    incluyendo la carga de contenido, seguridad del sitio y prevención de fraudes.
                  </li>
                  <li>
                    <strong>Mejora de la experiencia del usuario:</strong> Analizar cómo los visitantes utilizan nuestro 
                    sitio para optimizar el contenido, diseño y funcionalidades según las necesidades de los usuarios 
                    de la Provincia de Buenos Aires.
                  </li>
                  <li>
                    <strong>Comunicaciones:</strong> Responder a sus consultas, preguntas o solicitudes enviadas a través 
                    del formulario de contacto o correo electrónico.
                  </li>
                  <li>
                    <strong>Análisis estadístico:</strong> Generar informes agregados y anónimos sobre el tráfico del sitio, 
                    comportamiento de los usuarios y eficacia de nuestras recomendaciones de casinos online en Argentina.
                  </li>
                  <li>
                    <strong>Marketing y afiliación:</strong> Rastrear clics en enlaces de afiliados para atribuir 
                    correctamente las referencias a casinos asociados y recibir comisiones apropiadas, lo que nos 
                    permite mantener este servicio informativo gratuito.
                  </li>
                  <li>
                    <strong>Cumplimiento legal:</strong> Cumplir con obligaciones legales y regulatorias aplicables en 
                    la República Argentina, incluyendo requisitos de edad mínima y prevención de actividades ilícitas.
                  </li>
                  <li>
                    <strong>Seguridad y prevención:</strong> Detectar, prevenir y abordar problemas técnicos, fraudes, 
                    actividades ilegales o violaciones de nuestros Términos y Condiciones.
                  </li>
                </ul>
              </section>

              <section className="bg-card p-6 rounded-lg shadow-card">
                <h2 className="text-2xl font-bold text-primary mb-4">4. Base Legal para el Tratamiento</h2>
                <p className="leading-relaxed mb-4">
                  Conforme a la Ley N° 25.326 de Protección de Datos Personales de Argentina, procesamos sus 
                  datos personales sobre las siguientes bases legales:
                </p>
                <ul className="list-disc pl-6 space-y-3">
                  <li>
                    <strong>Consentimiento:</strong> Al utilizar nuestro sitio web y aceptar esta Política de Privacidad, 
                    usted nos otorga su consentimiento informado y libre para el tratamiento de sus datos personales 
                    según lo descrito en este documento.
                  </li>
                  <li>
                    <strong>Interés legítimo:</strong> El procesamiento de datos para fines analíticos, de seguridad 
                    y optimización del sitio se basa en nuestro interés legítimo de proporcionar un servicio de 
                    calidad a los usuarios de la Provincia de Buenos Aires, Argentina.
                  </li>
                  <li>
                    <strong>Cumplimiento de obligaciones legales:</strong> Cuando sea necesario para cumplir con 
                    requerimientos legales o regulatorios impuestos por autoridades argentinas competentes.
                  </li>
                  <li>
                    <strong>Ejecución de un contrato:</strong> Cuando el tratamiento sea necesario para responder 
                    a sus solicitudes o proporcionar los servicios informativos que ha solicitado.
                  </li>
                </ul>
              </section>

              <section className="bg-card p-6 rounded-lg shadow-card">
                <h2 className="text-2xl font-bold text-primary mb-4">5. Compartir y Divulgación de Información</h2>
                <p className="leading-relaxed mb-4">
                  León Dorado Casino no vende, alquila ni comercializa sus datos personales a terceros. 
                  Sin embargo, podemos compartir información en las siguientes circunstancias limitadas:
                </p>

                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold text-primary mb-2">5.1 Proveedores de Servicios</h3>
                    <p className="leading-relaxed">
                      Podemos compartir datos con proveedores de servicios de confianza que nos ayudan a operar 
                      nuestro sitio web, realizar análisis o prestar otros servicios en nuestro nombre. Estos 
                      proveedores incluyen servicios de hosting, análisis web (como Google Analytics), plataformas 
                      de email marketing y procesadores de pagos. Todos estos proveedores están obligados 
                      contractualmente a proteger su información y solo pueden utilizarla según nuestras instrucciones.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-primary mb-2">5.2 Socios de Afiliación</h3>
                    <p className="leading-relaxed">
                      Cuando hace clic en enlaces de afiliados, podemos compartir información limitada (como 
                      identificadores de cookies) con casinos asociados para rastrear referencias. Esta información 
                      se utiliza exclusivamente para fines de seguimiento de afiliados y atribución de comisiones. 
                      Los casinos asociados tienen sus propias políticas de privacidad que rigen el uso de cualquier 
                      dato que recopilen directamente de usted una vez que acceda a sus plataformas.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-primary mb-2">5.3 Requerimientos Legales</h3>
                    <p className="leading-relaxed">
                      Podemos divulgar su información personal si estamos obligados a hacerlo por ley, orden judicial, 
                      citación o proceso legal similar, o cuando creemos de buena fe que la divulgación es necesaria 
                      para proteger nuestros derechos, su seguridad o la seguridad de otros, investigar fraudes o 
                      responder a solicitudes gubernamentales de autoridades argentinas competentes.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-primary mb-2">5.4 Transferencias Corporativas</h3>
                    <p className="leading-relaxed">
                      En caso de fusión, adquisición, reorganización o venta de activos, su información personal 
                      puede transferirse como parte de esa transacción. Notificaremos cualquier cambio de este tipo 
                      y las opciones que pueda tener con respecto a sus datos personales.
                    </p>
                  </div>
                </div>
              </section>

              <section className="bg-card p-6 rounded-lg shadow-card">
                <h2 className="text-2xl font-bold text-primary mb-4">6. Transferencias Internacionales de Datos</h2>
                <p className="leading-relaxed mb-4">
                  Algunos de los proveedores de servicios que utilizamos pueden estar ubicados fuera de la 
                  República Argentina. En tales casos, nos aseguramos de que existan garantías adecuadas para 
                  proteger sus datos personales conforme a los estándares establecidos por la Ley N° 25.326 y 
                  la Disposición 60/2016 de la Dirección Nacional de Protección de Datos Personales.
                </p>
                <p className="leading-relaxed">
                  Estas garantías pueden incluir cláusulas contractuales estándar aprobadas, certificaciones de 
                  privacidad reconocidas internacionalmente, o la verificación de que el país de destino ofrece 
                  un nivel adecuado de protección de datos según las autoridades argentinas. Cualquier transferencia 
                  internacional de datos se realiza únicamente cuando es necesario para los servicios que utilizamos 
                  y con su consentimiento implícito al utilizar nuestro sitio web.
                </p>
              </section>

              <section className="bg-card p-6 rounded-lg shadow-card">
                <h2 className="text-2xl font-bold text-primary mb-4">7. Seguridad de los Datos</h2>
                <p className="leading-relaxed mb-4">
                  La seguridad de su información personal es extremadamente importante para nosotros. Implementamos 
                  medidas técnicas y organizativas apropiadas para proteger sus datos contra acceso no autorizado, 
                  alteración, divulgación o destrucción. Estas medidas incluyen:
                </p>
                <ul className="list-disc pl-6 space-y-2 mb-4">
                  <li>Encriptación SSL/TLS para todas las transmisiones de datos entre su navegador y nuestro sitio</li>
                  <li>Almacenamiento seguro de datos en servidores protegidos con firewalls y sistemas de detección de intrusiones</li>
                  <li>Acceso restringido a datos personales solo para personal autorizado que necesita la información para realizar sus funciones</li>
                  <li>Revisiones periódicas de nuestras prácticas de seguridad y actualización de protocolos según las mejores prácticas de la industria</li>
                  <li>Contraseñas seguras y autenticación de múltiples factores cuando sea aplicable</li>
                  <li>Monitoreo continuo de actividades sospechosas y amenazas de seguridad</li>
                  <li>Copias de seguridad regulares para prevenir pérdida de datos</li>
                </ul>
                <p className="leading-relaxed">
                  Sin embargo, tenga en cuenta que ningún método de transmisión por Internet o método de almacenamiento 
                  electrónico es 100% seguro. Si bien nos esforzamos por utilizar medios comercialmente aceptables para 
                  proteger su información personal, no podemos garantizar su seguridad absoluta. Le recomendamos que 
                  también tome medidas para proteger su información, como utilizar contraseñas seguras y no compartir 
                  sus credenciales de acceso con terceros.
                </p>
              </section>

              <section className="bg-card p-6 rounded-lg shadow-card">
                <h2 className="text-2xl font-bold text-primary mb-4">8. Retención de Datos</h2>
                <p className="leading-relaxed mb-4">
                  Conservamos su información personal solo durante el tiempo necesario para cumplir con los propósitos 
                  para los que fue recopilada, incluyendo para satisfacer cualquier requisito legal, contable o de 
                  informes. Los períodos de retención varían según el tipo de información:
                </p>
                <ul className="list-disc pl-6 space-y-3">
                  <li>
                    <strong>Datos de navegación y cookies:</strong> La mayoría de las cookies se eliminan automáticamente 
                    después de cerrar su navegador (cookies de sesión) o después de un período predeterminado (generalmente 
                    entre 30 días y 2 años para cookies persistentes).
                  </li>
                  <li>
                    <strong>Información de contacto:</strong> Los datos proporcionados a través de formularios de contacto 
                    se conservan mientras sea necesario para responder a su consulta y durante un período adicional 
                    razonable para fines de registro y cumplimiento (generalmente hasta 5 años desde la última comunicación).
                  </li>
                  <li>
                    <strong>Datos analíticos:</strong> Los datos agregados y anónimos utilizados para análisis estadísticos 
                    pueden conservarse indefinidamente ya que no pueden vincularse a individuos específicos.
                  </li>
                  <li>
                    <strong>Datos de afiliados:</strong> Información relacionada con clics y conversiones se conserva 
                    durante el período necesario para verificar y procesar comisiones (generalmente entre 6 meses y 3 años).
                  </li>
                </ul>
                <p className="leading-relaxed mt-4">
                  Una vez que ya no necesitemos conservar sus datos personales, los eliminaremos de forma segura o los 
                  anonimizaremos para que no puedan asociarse con usted. Sin embargo, podemos conservar cierta información 
                  cuando tengamos una obligación legal de hacerlo o cuando sea necesario para establecer, ejercer o 
                  defender reclamaciones legales conforme a las leyes de la República Argentina.
                </p>
              </section>

              <section className="bg-card p-6 rounded-lg shadow-card">
                <h2 className="text-2xl font-bold text-primary mb-4">9. Sus Derechos como Titular de Datos</h2>
                <p className="leading-relaxed mb-4">
                  Conforme a la Ley N° 25.326 de Protección de Datos Personales de Argentina, usted tiene los 
                  siguientes derechos con respecto a sus datos personales:
                </p>

                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold text-primary mb-2">9.1 Derecho de Acceso</h3>
                    <p className="leading-relaxed">
                      Tiene derecho a solicitar confirmación sobre si estamos tratando sus datos personales y, 
                      en caso afirmativo, acceder a dichos datos y obtener información sobre cómo los estamos utilizando.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-primary mb-2">9.2 Derecho de Rectificación</h3>
                    <p className="leading-relaxed">
                      Puede solicitar la corrección de datos personales inexactos o incompletos que tengamos sobre usted. 
                      Nos esforzaremos por actualizar o corregir la información de manera oportuna.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-primary mb-2">9.3 Derecho de Supresión o Cancelación</h3>
                    <p className="leading-relaxed">
                      Puede solicitar la eliminación de sus datos personales cuando ya no sean necesarios para los 
                      fines para los que fueron recopilados, cuando retire su consentimiento, o cuando el tratamiento 
                      sea ilícito. Tenga en cuenta que podemos estar obligados a conservar cierta información para 
                      cumplir con obligaciones legales.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-primary mb-2">9.4 Derecho de Oposición</h3>
                    <p className="leading-relaxed">
                      Tiene derecho a oponerse al tratamiento de sus datos personales en ciertas circunstancias, 
                      incluyendo el procesamiento para fines de marketing directo o cuando el tratamiento se base 
                      en nuestro interés legítimo.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-primary mb-2">9.5 Derecho a la Portabilidad</h3>
                    <p className="leading-relaxed">
                      Puede solicitar recibir los datos personales que nos haya proporcionado en un formato 
                      estructurado, de uso común y lectura mecánica, y tiene derecho a transmitir esos datos 
                      a otro responsable del tratamiento cuando sea técnicamente posible.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-primary mb-2">9.6 Derecho a Retirar el Consentimiento</h3>
                    <p className="leading-relaxed">
                      Cuando el tratamiento se base en su consentimiento, tiene derecho a retirarlo en cualquier momento. 
                      La retirada del consentimiento no afectará la licitud del tratamiento basado en el consentimiento 
                      previo a su retirada.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-primary mb-2">9.7 Derecho a Presentar una Reclamación</h3>
                    <p className="leading-relaxed">
                      Si considera que el tratamiento de sus datos personales infringe la legislación vigente, 
                      tiene derecho a presentar una reclamación ante la Agencia de Acceso a la Información Pública 
                      (AAIP) de Argentina, que es la autoridad de control competente en materia de protección de 
                      datos personales.
                    </p>
                  </div>
                </div>

                <div className="bg-accent/10 border-l-4 border-accent p-4 rounded mt-6">
                  <h3 className="font-semibold text-accent mb-2">Cómo Ejercer Sus Derechos:</h3>
                  <p className="text-sm text-foreground/80 leading-relaxed">
                    Para ejercer cualquiera de estos derechos, puede contactarnos a través de:
                  </p>
                  <ul className="text-sm text-foreground/80 space-y-1 mt-2">
                    <li>• Correo electrónico: privacidad@leonoradocasino.com</li>
                    <li>• Formulario de contacto: <a href="/contacto" className="text-accent hover:underline">www.leonoradocasino.com/contacto</a></li>
                  </ul>
                  <p className="text-sm text-foreground/80 leading-relaxed mt-2">
                    Responderemos a su solicitud dentro del plazo establecido por la legislación argentina 
                    (generalmente 10 días hábiles). Es posible que le solicitemos información adicional para 
                    verificar su identidad antes de procesar su solicitud.
                  </p>
                </div>
              </section>

              <section className="bg-card p-6 rounded-lg shadow-card">
                <h2 className="text-2xl font-bold text-primary mb-4">10. Privacidad de Menores</h2>
                <p className="leading-relaxed mb-4">
                  León Dorado Casino no está dirigido a menores de 18 años. No recopilamos conscientemente 
                  información personal de menores de edad. El juego online está estrictamente prohibido para 
                  menores de 18 años en la Provincia de Buenos Aires, Argentina, conforme a la legislación vigente.
                </p>
                <p className="leading-relaxed mb-4">
                  Si usted es padre, madre o tutor legal y cree que su hijo menor de edad nos ha proporcionado 
                  información personal, contáctenos inmediatamente a privacidad@leonoradocasino.com. Tomaremos 
                  medidas razonables para eliminar dicha información de nuestros registros de manera oportuna.
                </p>
                <p className="leading-relaxed">
                  Implementamos medidas para verificar la edad de nuestros usuarios y prevenir el acceso de menores 
                  a contenido relacionado con juegos de azar. Sin embargo, reconocemos que los controles de edad 
                  en Internet no son infalibles, por lo que instamos a los padres y tutores a supervisar el uso 
                  de Internet de sus hijos y a utilizar herramientas de control parental cuando sea apropiado.
                </p>
              </section>

              <section className="bg-card p-6 rounded-lg shadow-card">
                <h2 className="text-2xl font-bold text-primary mb-4">11. Enlaces a Sitios de Terceros</h2>
                <p className="leading-relaxed mb-4">
                  León Dorado Casino contiene enlaces a sitios web de casinos online y otros terceros. Esta 
                  Política de Privacidad se aplica únicamente a nuestro sitio web. No tenemos control sobre, 
                  ni asumimos responsabilidad por, el contenido, las políticas de privacidad o las prácticas 
                  de sitios web de terceros.
                </p>
                <p className="leading-relaxed mb-4">
                  Cuando hace clic en un enlace a un sitio externo, será redirigido a ese sitio y estará sujeto 
                  a la política de privacidad de ese operador. Le recomendamos encarecidamente que revise la 
                  política de privacidad de cada sitio que visite, especialmente antes de proporcionar cualquier 
                  información personal o financiera.
                </p>
                <p className="leading-relaxed">
                  Los casinos asociados a los que enlazamos operan de forma independiente y tienen sus propias 
                  políticas de recopilación y uso de datos. León Dorado Casino no es responsable de las prácticas 
                  de privacidad de estos terceros en la Provincia de Buenos Aires, Argentina.
                </p>
              </section>

              <section className="bg-card p-6 rounded-lg shadow-card">
                <h2 className="text-2xl font-bold text-primary mb-4">12. Cambios a Esta Política de Privacidad</h2>
                <p className="leading-relaxed mb-4">
                  Nos reservamos el derecho de actualizar o modificar esta Política de Privacidad en cualquier 
                  momento para reflejar cambios en nuestras prácticas, requisitos legales, funcionalidades del 
                  sitio u otros factores operativos. Cualquier cambio significativo será comunicado de manera 
                  destacada en nuestro sitio web.
                </p>
                <p className="leading-relaxed mb-4">
                  La fecha de "Última actualización" en la parte superior de esta página indica cuándo se revisó 
                  esta política por última vez. Le recomendamos que revise esta Política de Privacidad periódicamente 
                  para mantenerse informado sobre cómo protegemos su información personal.
                </p>
                <p className="leading-relaxed">
                  Su uso continuado de León Dorado Casino después de la publicación de cambios constituye su 
                  aceptación de dichos cambios. Si no está de acuerdo con la política modificada, debe dejar de 
                  utilizar nuestro sitio web y, si lo desea, puede solicitar la eliminación de sus datos personales 
                  conforme a los derechos descritos en esta política.
                </p>
              </section>

              <section className="bg-card p-6 rounded-lg shadow-card">
                <h2 className="text-2xl font-bold text-primary mb-4">13. Base de Datos y Registro</h2>
                <p className="leading-relaxed mb-4">
                  En cumplimiento de la Ley N° 25.326 de Protección de Datos Personales de Argentina, informamos que:
                </p>
                <ul className="list-disc pl-6 space-y-2 mb-4">
                  <li>
                    Los datos personales que usted proporcione serán incorporados a una base de datos de titularidad 
                    de León Dorado Casino.
                  </li>
                  <li>
                    Esta base de datos está debidamente registrada ante la Agencia de Acceso a la Información Pública 
                    (AAIP), conforme lo exigido por la normativa argentina.
                  </li>
                  <li>
                    La finalidad de la base de datos es la gestión de consultas de usuarios, análisis de tráfico web, 
                    mejora de servicios informativos y rastreo de afiliación en el sector de casinos online de la 
                    Provincia de Buenos Aires.
                  </li>
                  <li>
                    Los datos no serán cedidos a terceros salvo en los casos específicamente mencionados en esta política 
                    o cuando exista una obligación legal de hacerlo.
                  </li>
                </ul>
                <p className="leading-relaxed">
                  El titular de los datos tiene la facultad de ejercer el derecho de acceso a los mismos en forma 
                  gratuita a intervalos no inferiores a seis meses, salvo que se acredite un interés legítimo al 
                  efecto, conforme lo establecido en el artículo 14, inciso 3 de la Ley Nº 25.326.
                </p>
              </section>

              <section className="bg-card p-6 rounded-lg shadow-card">
                <h2 className="text-2xl font-bold text-primary mb-4">14. Información de Contacto</h2>
                <p className="leading-relaxed mb-4">
                  Si tiene preguntas, inquietudes o solicitudes relacionadas con esta Política de Privacidad o 
                  con el tratamiento de sus datos personales, no dude en contactarnos:
                </p>
                <div className="bg-muted/30 p-4 rounded-lg space-y-2">
                  <p className="font-semibold text-foreground">León Dorado Casino - Departamento de Privacidad</p>
                  <p className="text-sm text-foreground/80">Buenos Aires, Provincia de Buenos Aires, Argentina</p>
                  <p className="text-sm text-foreground/80">
                    Correo electrónico: <a href="mailto:privacidad@leonoradocasino.com" className="text-accent hover:underline">privacidad@leonoradocasino.com</a>
                  </p>
                  <p className="text-sm text-foreground/80">
                    Formulario de contacto: <a href="/contacto" className="text-accent hover:underline">www.leonoradocasino.com/contacto</a>
                  </p>
                </div>
                <p className="leading-relaxed mt-4">
                  Nos comprometemos a responder a todas las consultas relacionadas con privacidad dentro de un 
                  plazo razonable (generalmente 10 días hábiles) y a trabajar con usted para resolver cualquier 
                  inquietud que pueda tener sobre nuestras prácticas de privacidad.
                </p>
              </section>

              <section className="bg-card p-6 rounded-lg shadow-card">
                <h2 className="text-2xl font-bold text-primary mb-4">15. Autoridad de Control</h2>
                <p className="leading-relaxed mb-4">
                  La Agencia de Acceso a la Información Pública (AAIP) es la autoridad de aplicación de la 
                  Ley N° 25.326 en la República Argentina y el órgano de control en materia de protección de 
                  datos personales.
                </p>
                <div className="bg-muted/30 p-4 rounded-lg space-y-2">
                  <p className="font-semibold text-foreground">Agencia de Acceso a la Información Pública</p>
                  <p className="text-sm text-foreground/80">Sitio web: <a href="https://www.argentina.gob.ar/aaip" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">www.argentina.gob.ar/aaip</a></p>
                  <p className="text-sm text-foreground/80">Av. Pte. Gral. Julio A. Roca 710, Piso 3°, Ciudad Autónoma de Buenos Aires</p>
                </div>
                <p className="leading-relaxed mt-4">
                  Si considera que sus derechos en materia de protección de datos han sido vulnerados, puede 
                  presentar una denuncia ante la AAIP. Este recurso es independiente de cualquier otro recurso 
                  administrativo o judicial que pueda corresponder conforme a la legislación argentina.
                </p>
              </section>

              <div className="bg-accent/10 border-l-4 border-accent p-6 rounded mt-8">
                <p className="font-semibold text-accent mb-2">Consentimiento Informado:</p>
                <p className="text-foreground/80 leading-relaxed">
                  Al utilizar León Dorado Casino, usted reconoce que ha leído, comprendido y aceptado los términos 
                  de esta Política de Privacidad. Su consentimiento es libre, informado, específico e inequívoco 
                  conforme a los requisitos de la Ley N° 25.326 de Protección de Datos Personales de la República 
                  Argentina. Si no está de acuerdo con esta política, debe abstenerse de utilizar nuestro sitio web 
                  y servicios informativos sobre casinos online en la Provincia de Buenos Aires.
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

export default PrivacyPolicy;
