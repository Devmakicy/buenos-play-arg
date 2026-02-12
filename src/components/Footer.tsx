import { Link } from "react-router-dom";
import { AlertTriangle } from "lucide-react";

const Footer = () => {
  const organizations = [
    {
      name: "Lotería de la Provincia de Buenos Aires",
      url: "https://www.loteria.gba.gov.ar/index.php",
      logo: "/images/logo-loteria-pba.webp",
    },
    {
      name: "Juego Responsable",
      url: "https://www.facebook.com/JuegoResponsable/",
      logo: "/images/prevencion-juego.webp",
    },
    {
      name: "Línea de Atención PBA",
      url: "https://www.loteria.gba.gov.ar/index.php/133-juego-responsable",
      logo: "/images/linea-atencion-pba.webp",
    },
    {
      name: "Autoexclusión PBA",
      url: "https://www.betano.bet.ar/articulo/politica-de-juego-responsable/1017638/#Paragraph8",
      logo: "/images/logo-autoexclusion-pba.png",
    },
    {
      name: "IBIA",
      url: "https://ibia.bet/",
      logo: "/images/ibia.webp",
    },
    {
      name: "Gambling Therapy",
      url: "https://www.gamblingtherapy.org/en",
      logo: "/images/logo-desktop_GT_b.webp",
    },
    {
      name: "GambleAware",
      url: "https://www.gambleaware.org/",
      logo: "/images/gambleaware-logo.png",
    },
  ];

  return (
    <footer className="bg-primary text-primary-foreground mt-20">
      <div className="container mx-auto px-4 py-12">
        {/* Warning Section */}
        <div className="bg-accent/10 border border-accent/30 rounded-lg p-6 mb-8">
          <div className="flex items-start space-x-3">
            <AlertTriangle className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-accent">ADVERTENCIA: Mayores de 18 años</h3>
              <p className="text-sm leading-relaxed opacity-90">
                Este sitio es exclusivamente para mayores de 18 años. El juego puede ser adictivo. 
                Juegue responsablemente. Si cree que tiene problemas con el juego, busque ayuda 
                inmediatamente a través de los recursos de juego responsable disponibles en la 
                Provincia de Buenos Aires, Argentina.
              </p>
            </div>
          </div>
        </div>

        {/* Organizations */}
        <div className="mb-8">
          <h4 className="text-center text-sm font-semibold mb-6 opacity-80">
            Organizaciones de Regulación y Juego Responsable
          </h4>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-6 items-center justify-items-center">
            {organizations.map((org) => (
              <a
                key={org.name}
                href={org.url}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-opacity hover:opacity-80 flex items-center justify-center"
                title={org.name}
              >
                <img
                  src={org.logo}
                  alt={org.name}
                  className="h-12 w-auto object-contain"
                  loading="lazy"
                />
              </a>
            ))}
          </div>
        </div>

        {/* Footer Links */}
        <div className="border-t border-primary-foreground/20 pt-8 mt-8">
          <div className="grid md:grid-cols-3 gap-8 mb-6">
            <div>
              <h5 className="font-semibold mb-3 text-accent">Información Legal</h5>
              <ul className="space-y-2 text-sm opacity-90">
                <li>
                  <Link to="/terminos-y-condiciones" className="hover:text-accent transition-colors">
                    Términos y Condiciones
                  </Link>
                </li>
                <li>
                  <Link to="/politica-de-cookies" className="hover:text-accent transition-colors">
                    Política de Cookies
                  </Link>
                </li>
                <li>
                  <Link to="/politica-de-privacidad" className="hover:text-accent transition-colors">
                    Política de Privacidad
                  </Link>
                </li>
                <li>
                  <Link to="/contacto" className="hover:text-accent transition-colors">
                    Contacto
                  </Link>
                </li>
              </ul>
            </div>
            
            <div>
              <h5 className="font-semibold mb-3 text-accent">Juego Responsable</h5>
              <p className="text-sm opacity-90 leading-relaxed">
                Promovemos el juego responsable en la Provincia de Buenos Aires, Argentina. 
                Si necesita ayuda, contacte a las organizaciones especializadas.
              </p>
            </div>

            <div>
              <h5 className="font-semibold mb-3 text-accent">Sobre Nosotros</h5>
              <p className="text-sm opacity-90 leading-relaxed">
                Portal de información sobre casinos online regulados en la Provincia de Buenos Aires, Argentina.
              </p>
            </div>
          </div>

          <div className="text-center text-sm opacity-75 pt-6 border-t border-primary-foreground/10">
            <p>© {new Date().getFullYear()} León Dorado Casino. Todos los derechos reservados.</p>
            <p className="mt-2">
              Buenos Aires, Argentina | Solo para mayores de 18 años | Juegue con responsabilidad
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
