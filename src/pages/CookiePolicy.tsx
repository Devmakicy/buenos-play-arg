import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Helmet } from "react-helmet-async";

const CookiePolicy = () => {
  return (
    <>
      <Helmet>
        <html lang="es-AR" />
        <title>Política de Cookies - León Dorado Casino Buenos Aires</title>
        <meta name="description" content="Política de cookies del sitio León Dorado Casino para la Provincia de Buenos Aires, Argentina." />
        <link rel="canonical" href="https://leonoradocasino.com/politica-de-cookies" />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        
        <main className="flex-grow bg-background py-16">
          <div className="container mx-auto px-4 max-w-4xl">
            <h1 className="text-4xl md:text-5xl font-bold text-primary mb-8">
              Política de Cookies
            </h1>
            
            <div className="prose prose-lg max-w-none space-y-8 text-foreground/80">
              <section>
                <p className="text-sm text-muted-foreground mb-6">
                  Última actualización: {new Date().getFullYear()}
                </p>
                
                <p className="leading-relaxed mb-6">
                  En León Dorado Casino, valoramos su privacidad y queremos que entienda cómo utilizamos las cookies 
                  y tecnologías similares en nuestro sitio web. Esta Política de Cookies explica qué son las cookies, 
                  cómo las utilizamos, y cómo puede controlarlas cuando visita nuestro sitio desde la Provincia de Buenos Aires, Argentina.
                </p>
              </section>

              <section className="bg-card p-6 rounded-lg shadow-card">
                <h2 className="text-2xl font-bold text-primary mb-4">1. ¿Qué son las Cookies?</h2>
                <p className="leading-relaxed mb-4">
                  Las cookies son pequeños archivos de texto que se almacenan en su dispositivo (computadora, tableta 
                  o teléfono móvil) cuando visita un sitio web. Estos archivos contienen información que permite al 
                  sitio web reconocer su dispositivo y recordar sus preferencias y actividades durante sus visitas.
                </p>
                <p className="leading-relaxed">
                  Las cookies son ampliamente utilizadas por la mayoría de los sitios web para mejorar la experiencia 
                  del usuario y proporcionar funcionalidades esenciales. No pueden acceder a otros archivos en su 
                  dispositivo ni contener virus. En León Dorado Casino, utilizamos cookies para mejorar su experiencia 
                  de navegación y proporcionarle contenido relevante sobre casinos online en la Provincia de Buenos Aires, Argentina.
                </p>
              </section>

              <section className="bg-card p-6 rounded-lg shadow-card">
                <h2 className="text-2xl font-bold text-primary mb-4">2. Tipos de Cookies que Utilizamos</h2>
                
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-semibold text-primary mb-3">2.1 Cookies Esenciales</h3>
                    <p className="leading-relaxed">
                      Estas cookies son estrictamente necesarias para el funcionamiento básico de León Dorado Casino. 
                      Permiten la navegación por el sitio y el uso de sus funciones fundamentales, como acceder a áreas 
                      seguras. Sin estas cookies, servicios esenciales no pueden proporcionarse. Estas cookies no 
                      recopilan información sobre usted que pueda utilizarse con fines de marketing ni recuerdan dónde 
                      ha estado en Internet. Los tipos de cookies esenciales que utilizamos incluyen cookies de sesión, 
                      que son temporales y se eliminan cuando cierra su navegador, y cookies de seguridad, que ayudan 
                      a mantener la integridad y seguridad de nuestro sitio web para usuarios en la Provincia de Buenos Aires, Argentina.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-primary mb-3">2.2 Cookies de Rendimiento y Análisis</h3>
                    <p className="leading-relaxed">
                      Estas cookies recopilan información sobre cómo los visitantes utilizan León Dorado Casino, por 
                      ejemplo, qué páginas visitan con más frecuencia y si reciben mensajes de error de las páginas web. 
                      Toda la información que estas cookies recopilan es agregada y, por lo tanto, anónima. Solo se 
                      utiliza para mejorar el funcionamiento del sitio web. Utilizamos herramientas de análisis como 
                      Google Analytics para comprender mejor cómo nuestros usuarios interactúan con nuestro contenido 
                      sobre casinos online en Buenos Aires, qué información encuentran más útil y cómo podemos mejorar 
                      su experiencia. Los datos recopilados incluyen páginas visitadas, tiempo de permanencia en cada 
                      página, fuentes de tráfico, tasas de rebote y datos demográficos generales de los visitantes de 
                      la Provincia de Buenos Aires, Argentina.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-primary mb-3">2.3 Cookies de Funcionalidad</h3>
                    <p className="leading-relaxed">
                      Estas cookies permiten que León Dorado Casino recuerde las elecciones que hace (como su idioma 
                      preferido o región) y proporcionen características mejoradas y más personales. También pueden 
                      utilizarse para recordar cambios que haya realizado en el tamaño del texto, fuentes y otras 
                      partes de las páginas web que puede personalizar. La información que recopilan estas cookies 
                      puede ser anónima y no pueden rastrear su actividad de navegación en otros sitios web. 
                      Ejemplos incluyen cookies que recuerdan sus preferencias de visualización, configuraciones de 
                      accesibilidad y otras opciones personalizadas que mejoran su experiencia en nuestro sitio sobre 
                      casinos en la Provincia de Buenos Aires, Argentina.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-primary mb-3">2.4 Cookies de Publicidad y Marketing</h3>
                    <p className="leading-relaxed">
                      Como sitio de afiliados, León Dorado Casino utiliza cookies de publicidad para rastrear clics 
                      en enlaces de afiliados y atribuir correctamente las referencias a casinos asociados. Estas 
                      cookies también pueden utilizarse para limitar el número de veces que ve un anuncio y para 
                      medir la efectividad de campañas publicitarias. Trabajamos con redes publicitarias y programas 
                      de afiliados que pueden establecer sus propias cookies cuando hace clic en nuestros enlaces. 
                      Estas cookies de terceros ayudan a los casinos a los que enlazamos a reconocer que usted vino 
                      de nuestro sitio, permitiéndonos recibir una comisión por las referencias exitosas. La información 
                      recopilada a través de estas cookies puede ser compartida con terceros para estos propósitos, 
                      siempre en conformidad con las leyes de privacidad aplicables en Argentina.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-primary mb-3">2.5 Cookies de Redes Sociales</h3>
                    <p className="leading-relaxed">
                      Si nuestro sitio incluye funcionalidades de redes sociales (como botones para compartir en 
                      Facebook, Twitter u otras plataformas), estas plataformas pueden establecer cookies en su 
                      dispositivo cuando interactúa con estos elementos. Estas cookies de terceros se rigen por las 
                      políticas de privacidad de las respectivas redes sociales. Le recomendamos revisar las políticas 
                      de cookies de estas plataformas para comprender cómo utilizan sus datos. León Dorado Casino no 
                      controla ni es responsable por las cookies establecidas por redes sociales de terceros.
                    </p>
                  </div>
                </div>
              </section>

              <section className="bg-card p-6 rounded-lg shadow-card">
                <h2 className="text-2xl font-bold text-primary mb-4">3. Cookies de Terceros</h2>
                <p className="leading-relaxed mb-4">
                  Además de nuestras propias cookies, León Dorado Casino también utiliza varios servicios de terceros 
                  que establecen sus propias cookies. Estos terceros incluyen:
                </p>
                <ul className="list-disc pl-6 space-y-3 mb-4">
                  <li>
                    <strong>Plataformas de Análisis:</strong> Como Google Analytics, que nos ayuda a comprender cómo 
                    los visitantes interactúan con nuestro sitio web sobre casinos en la Provincia de Buenos Aires.
                  </li>
                  <li>
                    <strong>Redes de Afiliados:</strong> Que rastrean clics en enlaces de afiliados y conversiones 
                    para atribuir correctamente las referencias a casinos asociados.
                  </li>
                  <li>
                    <strong>Proveedores de Publicidad:</strong> Que pueden mostrar anuncios relevantes basados en 
                    su comportamiento de navegación (publicidad basada en intereses).
                  </li>
                  <li>
                    <strong>Integraciones de Redes Sociales:</strong> Si incluimos widgets o botones de compartir 
                    de redes sociales en nuestro sitio.
                  </li>
                </ul>
                <p className="leading-relaxed">
                  No controlamos las cookies establecidas por estos terceros. Cada uno de ellos utiliza las cookies 
                  de acuerdo con sus propias políticas de privacidad. Le recomendamos que revise las políticas de 
                  cookies de estos terceros para obtener información detallada sobre cómo recopilan y utilizan datos 
                  cuando visita sitios web en la Provincia de Buenos Aires, Argentina.
                </p>
              </section>

              <section className="bg-card p-6 rounded-lg shadow-card">
                <h2 className="text-2xl font-bold text-primary mb-4">4. Cómo Controlar y Eliminar Cookies</h2>
                <p className="leading-relaxed mb-4">
                  Usted tiene derecho a decidir si acepta o rechaza cookies. Puede ejercer sus preferencias de cookies 
                  mediante los siguientes métodos:
                </p>
                
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold text-primary mb-2">4.1 Configuración del Navegador</h3>
                    <p className="leading-relaxed mb-3">
                      La mayoría de los navegadores web permiten controlar las cookies a través de su configuración. 
                      Puede configurar su navegador para rechazar cookies o para alertarle cuando se envían cookies. 
                      A continuación, encontrará enlaces a las instrucciones de configuración de cookies para los 
                      navegadores más populares utilizados en Argentina:
                    </p>
                    <ul className="list-disc pl-6 space-y-2 text-sm">
                      <li>Google Chrome: Configuración → Privacidad y seguridad → Cookies y otros datos de sitios</li>
                      <li>Mozilla Firefox: Opciones → Privacidad y seguridad → Cookies y datos del sitio</li>
                      <li>Safari: Preferencias → Privacidad → Cookies y datos de sitios web</li>
                      <li>Microsoft Edge: Configuración → Cookies y permisos del sitio → Cookies y datos del sitio</li>
                      <li>Opera: Configuración → Privacidad y seguridad → Cookies</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-primary mb-2">4.2 Herramientas de Exclusión</h3>
                    <p className="leading-relaxed">
                      Puede optar por no participar en la publicidad basada en intereses visitando sitios como:
                    </p>
                    <ul className="list-disc pl-6 space-y-2 text-sm">
                      <li>Network Advertising Initiative (NAI): www.networkadvertising.org/choices</li>
                      <li>Digital Advertising Alliance (DAA): www.aboutads.info/choices</li>
                      <li>European Interactive Digital Advertising Alliance (EDAA): www.youronlinechoices.eu</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-primary mb-2">4.3 Limitaciones de Rechazar Cookies</h3>
                    <p className="leading-relaxed">
                      Tenga en cuenta que si elige rechazar o eliminar cookies, algunas funcionalidades de León Dorado 
                      Casino pueden no funcionar correctamente. Por ejemplo, es posible que no podamos recordar sus 
                      preferencias o que ciertas características del sitio no estén disponibles. Además, algunas cookies 
                      esenciales son necesarias para el funcionamiento básico del sitio y no pueden deshabilitarse sin 
                      afectar significativamente su experiencia de navegación sobre casinos en la Provincia de Buenos Aires, Argentina.
                    </p>
                  </div>
                </div>
              </section>

              <section className="bg-card p-6 rounded-lg shadow-card">
                <h2 className="text-2xl font-bold text-primary mb-4">5. Cookies y Rastreo de Afiliados</h2>
                <p className="leading-relaxed mb-4">
                  Como sitio de afiliados, León Dorado Casino utiliza cookies específicas para rastrear cuando un 
                  usuario hace clic en nuestros enlaces a casinos asociados. Estas cookies de afiliado nos permiten:
                </p>
                <ul className="list-disc pl-6 space-y-2 mb-4">
                  <li>Atribuir correctamente las referencias de usuarios que se registran en casinos asociados</li>
                  <li>Recibir comisiones apropiadas por referencias exitosas</li>
                  <li>Medir la efectividad de nuestras recomendaciones de casinos en Buenos Aires</li>
                  <li>Mejorar nuestras reseñas y recomendaciones basándonos en el comportamiento del usuario</li>
                </ul>
                <p className="leading-relaxed">
                  Cuando hace clic en un enlace de afiliado en nuestro sitio, puede ser redirigido a través de una URL 
                  de seguimiento que establece una cookie de afiliado en su dispositivo. Esta cookie tiene un período 
                  de validez específico (generalmente entre 30 y 90 días) y permite al casino saber que usted vino de 
                  nuestro sitio. La información recopilada es utilizada exclusivamente con fines de seguimiento de 
                  afiliados y no se vende ni se comparte con otras partes no relacionadas con el programa de afiliados 
                  en la Provincia de Buenos Aires, Argentina.
                </p>
              </section>

              <section className="bg-card p-6 rounded-lg shadow-card">
                <h2 className="text-2xl font-bold text-primary mb-4">6. Actualizaciones de Esta Política</h2>
                <p className="leading-relaxed">
                  León Dorado Casino se reserva el derecho de actualizar esta Política de Cookies periódicamente para 
                  reflejar cambios en nuestras prácticas, tecnologías utilizadas, requisitos legales u otros factores. 
                  Cualquier cambio significativo en cómo utilizamos las cookies se comunicará mediante una notificación 
                  destacada en nuestro sitio web. Le recomendamos revisar esta política regularmente para mantenerse 
                  informado sobre cómo utilizamos cookies cuando visita nuestro sitio sobre casinos en la Provincia de 
                  Buenos Aires, Argentina. La fecha de "Última actualización" en la parte superior de esta página indica 
                  cuándo se revisó esta política por última vez.
                </p>
              </section>

              <section className="bg-card p-6 rounded-lg shadow-card">
                <h2 className="text-2xl font-bold text-primary mb-4">7. Cookies y Dispositivos Móviles</h2>
                <p className="leading-relaxed">
                  Las cookies también se utilizan cuando accede a León Dorado Casino desde dispositivos móviles como 
                  teléfonos inteligentes y tabletas. Los principios de esta Política de Cookies se aplican igualmente 
                  a las visitas desde dispositivos móviles. Además de las cookies, las aplicaciones móviles pueden 
                  utilizar identificadores de dispositivos móviles para propósitos similares. Puede controlar el uso 
                  de estos identificadores a través de la configuración de privacidad de su dispositivo móvil. Si 
                  accede a nuestro sitio a través del navegador de su dispositivo móvil en la Provincia de Buenos Aires, 
                  puede controlar las cookies de la misma manera que lo haría en un navegador de escritorio.
                </p>
              </section>

              <section className="bg-card p-6 rounded-lg shadow-card">
                <h2 className="text-2xl font-bold text-primary mb-4">8. Más Información y Contacto</h2>
                <p className="leading-relaxed mb-4">
                  Si tiene preguntas o inquietudes sobre nuestra Política de Cookies o sobre cómo León Dorado Casino 
                  utiliza cookies, no dude en ponerse en contacto con nosotros a través de nuestra página de 
                  <a href="/contacto" className="text-accent hover:underline mx-1">contacto</a>. 
                  Estaremos encantados de proporcionarle información adicional o aclarar cualquier duda que pueda tener 
                  sobre nuestro uso de cookies en el contexto de proporcionarle información sobre casinos online en 
                  la Provincia de Buenos Aires, Argentina.
                </p>
                <p className="leading-relaxed">
                  Para obtener más información sobre las cookies en general, puede visitar:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-sm mt-3">
                  <li>All About Cookies: www.allaboutcookies.org</li>
                  <li>Agencia Española de Protección de Datos: www.aepd.es (información en español)</li>
                  <li>International Chamber of Commerce: www.iccwbo.org</li>
                </ul>
              </section>

              <div className="bg-accent/10 border-l-4 border-accent p-6 rounded mt-8">
                <p className="font-semibold text-accent mb-2">Su Consentimiento:</p>
                <p className="text-foreground/80 leading-relaxed">
                  Al continuar utilizando León Dorado Casino, usted acepta el uso de cookies de acuerdo con esta 
                  Política de Cookies. Si no está de acuerdo con el uso de cookies, le recomendamos que ajuste la 
                  configuración de su navegador en consecuencia o que se abstenga de utilizar nuestro sitio web.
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

export default CookiePolicy;
