import { Shield, Users, TrendingUp, Award, Gamepad2, Lock, Sparkles, DollarSign, Zap } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CasinoCard from "@/components/CasinoCard";
import { appendGclid } from "@/utils/urlParams";
import heroImage from "@/assets/hero-casino.jpg";
import { Helmet } from "react-helmet-async";

const Index = () => {
  const betanoLinks = {
    sports: appendGclid("https://www.betano.bet.ar/register/?af_ad_id=11908"),
    casino: appendGclid("https://www.betano.bet.ar/casino/?af_ad_id=11908"),
    live: appendGclid("https://www.betano.bet.ar/casino/live/?af_ad_id=11908"),
  };

  const features = [
    {
      icon: Shield,
      title: "Seguridad Total",
      description: "Todos los casinos que recomendamos están licenciados por la Lotería de la Provincia de Buenos Aires. Jugá tranquilo sabiendo que tu plata está protegida.",
    },
    {
      icon: Users,
      title: "Juego Responsable",
      description: "Te ofrecemos info clara sobre límites de apuesta, autoexclusión y recursos de ayuda. El juego tiene que ser diversión, nunca un problema.",
    },
    {
      icon: TrendingUp,
      title: "Mejores Bonos",
      description: "Te mostramos las mejores promos disponibles en Buenos Aires. Bonos de bienvenida jugosos, giros gratis y promociones semanales que realmente valen la pena.",
    },
  ];

  return (
    <>
      <Helmet>
        <html lang="es-AR" />
        <title>León Dorado Casino - Los Mejores Casinos Online de Buenos Aires, Argentina | Betano, Slots, Ruleta y Más</title>
        <meta name="description" content="Descubrí los mejores casinos online de la Provincia de Buenos Aires. Jugá slots de Pragmatic Play, NetEnt y Evolution Gaming. Betano con licencia oficial. ¡Solo +18!" />
        <link rel="canonical" href="https://leonoradocasino.com/" />
        <meta property="og:title" content="León Dorado Casino - Casinos Online Buenos Aires, Argentina" />
        <meta property="og:description" content="Los mejores casinos online regulados en la Provincia de Buenos Aires" />
        <meta property="og:type" content="website" />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        
        <main className="flex-grow">
          {/* Hero Section */}
          <section className="relative overflow-hidden">
            <div 
              className="absolute inset-0 z-0"
              style={{
                backgroundImage: `url(${heroImage})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            >
              <div className="absolute inset-0 bg-gradient-hero opacity-90"></div>
            </div>
            
            <div className="relative z-10 container mx-auto px-4 py-20 md:py-32">
              <div className="max-w-4xl mx-auto text-center text-primary-foreground">
                <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                  Bienvenido a León Dorado Casino
                  <span className="block text-accent mt-2">Tu Guía de Casinos en Buenos Aires</span>
                </h1>
                <p className="text-xl md:text-2xl mb-8 leading-relaxed opacity-95">
                  Che, si estás buscando dónde jugar online de forma segura en la Provincia de Buenos Aires, 
                  llegaste al lugar indicado. Acá te mostramos los mejores casinos con licencia oficial, 
                  slots que pagan bien y bonos que realmente sirven. Todo legal, todo transparente.
                </p>
                <div className="inline-flex items-center space-x-3 bg-accent/20 backdrop-blur-sm border border-accent px-6 py-3 rounded-lg">
                  <Lock className="h-5 w-6 text-accent" />
                  <span className="font-semibold text-accent">Solo mayores de 18 años | Jugá con responsabilidad</span>
                </div>
              </div>
            </div>
          </section>

          {/* Introduction */}
          <section className="py-16 bg-background">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto space-y-6">
                <h2 className="text-3xl md:text-4xl font-bold text-primary text-center mb-8">
                  ¿Por Qué Confiar en Nosotros?
                </h2>
                <div className="text-lg text-foreground/80 leading-relaxed space-y-4">
                  <p>
                    Mira, no te voy a vender humo. Somos jugadores como vos que conocemos el ambiente de los 
                    casinos online en Buenos Aires. Probamos slots, revisamos bonos y verificamos que todo sea legal 
                    antes de recomendarte algo. Nuestra posta es simple: solo te mostramos casinos que nosotros mismos usaríamos.
                  </p>
                  <p>
                    En la Provincia de Buenos Aires, el juego online está regulado por la Lotería Provincial. 
                    Eso significa que hay reglas claras, controles estrictos y protección para los jugadores. 
                    Los casinos que te mostramos tienen que cumplir con todos los requisitos legales, mantener 
                    tu plata en cuentas separadas y ofrecer juego limpio certificado. Nada de chambones ni sitios raros.
                  </p>
                  <p>
                    ¿Querés jugar slots de Pragmatic Play como Sweet Bonanza o Wolf Gold? ¿Te copa la ruleta en vivo 
                    con crupieres reales? ¿O preferís apostar en la Superliga Argentina y la Champions? Acá vas a 
                    encontrar todo eso y más, con la tranquilidad de saber que estás en un casino legal de Buenos Aires.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Features */}
          <section className="py-16 bg-muted/30">
            <div className="container mx-auto px-4">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-primary">
                Lo Que Te Ofrecemos
              </h2>
              <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                {features.map((feature, index) => {
                  const Icon = feature.icon;
                  return (
                    <div key={index} className="bg-card rounded-lg p-6 shadow-card text-center space-y-4 hover:shadow-premium transition-shadow">
                      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10">
                        <Icon className="h-8 w-8 text-accent" />
                      </div>
                      <h3 className="text-xl font-bold text-primary">{feature.title}</h3>
                      <p className="text-foreground/80 leading-relaxed">{feature.description}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Casino Cards */}
          <section className="py-16 bg-background">
            <div className="container mx-auto px-4">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary">
                  Betano: El Casino Más Completo de Buenos Aires
                </h2>
                <p className="text-lg text-foreground/80 max-w-3xl mx-auto leading-relaxed">
                  Mirá, Betano no nos paga para decir esto, pero es el casino que más recomendamos en la 
                  Provincia de Buenos Aires. Tiene todo: licencia oficial, juegos de primera, bonos decentes 
                  y pagos rápidos. Lo probamos y funciona. Punto.
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
                <CasinoCard
                  title="Apuestas Deportivas"
                  description="Apostá en tus equipos favoritos de la Liga Profesional Argentina, la Libertadores, la Champions y más de 30 deportes. Cuotas competitivas y pagos al toque."
                  features={[
                    "Boca, River, Racing: todas las ligas argentinas",
                    "Apuestas en vivo con cash out instantáneo",
                    "Cuotas mejoradas todos los findes",
                    "App para Android y iPhone re completa",
                    "Estadísticas en tiempo real para apostar mejor"
                  ]}
                  ctaText="Empezar a Apostar en Betano"
                  href={betanoLinks.sports}
                  featured={true}
                />

                <CasinoCard
                  title="Casino Online"
                  description="Más de 1,000 tragamonedas de los mejores proveedores del mundo. Desde clásicos que conocés hasta los últimos lanzamientos con gráficos de locura."
                  features={[
                    "Sweet Bonanza, Gates of Olympus, Dog House Megaways",
                    "Slots de Pragmatic Play, NetEnt, Play'n GO",
                    "Ruleta europea, blackjack, baccarat",
                    "Jackpots progresivos millonarios",
                    "Modo demo gratis para probar sin gastar"
                  ]}
                  ctaText="Jugar en Casino Betano"
                  href={betanoLinks.casino}
                />

                <CasinoCard
                  title="Casino en Vivo"
                  description="La experiencia más real que vas a tener jugando online. Dealers profesionales en vivo, transmisión HD y toda la onda de un casino de verdad."
                  features={[
                    "Ruleta en vivo con crupieres que hablan español",
                    "Blackjack en múltiples mesas y variantes",
                    "Crazy Time, Monopoly Live, Mega Ball",
                    "Estudios de Evolution Gaming y Pragmatic Live",
                    "Chat en vivo para hablar con los dealers"
                  ]}
                  ctaText="Jugar en Vivo Ahora"
                  href={betanoLinks.live}
                />
              </div>
            </div>
          </section>

          {/* About Betano */}
          <section className="py-16 bg-muted/30">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto space-y-8">
                <div className="text-center">
                  <Award className="h-16 w-16 text-accent mx-auto mb-4" />
                  <h2 className="text-3xl md:text-4xl font-bold mb-6 text-primary">
                    ¿Por Qué Betano Domina en Buenos Aires?
                  </h2>
                </div>

                <div className="space-y-6 text-foreground/80 leading-relaxed">
                  <p className="text-lg">
                    Te voy a contar por qué Betano se ganó la confianza de miles de jugadores en la Provincia de Buenos Aires. 
                    No es solo marketing, es porque hacen las cosas bien. Tienen licencia oficial de la Lotería Provincial, 
                    lo que significa que están controlados, que tu plata está segura y que los juegos son honestos. 
                    Nada de sorpresas raras.
                  </p>

                  <div className="bg-card rounded-lg p-6 shadow-card space-y-6">
                    <h3 className="text-xl font-bold mb-4 text-primary flex items-center">
                      <Sparkles className="h-6 w-6 text-accent mr-2" />
                      Lo Que Hace Que Betano Sea Diferente:
                    </h3>
                    
                    <div className="space-y-4">
                      <div className="flex items-start space-x-3">
                        <DollarSign className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                        <div>
                          <h4 className="font-semibold text-foreground mb-2">Pagos en Pesos Argentinos</h4>
                          <p>
                            Olvidate de estar haciendo conversiones raras. Depositás en pesos, jugás en pesos, retirás en pesos. 
                            Transferencia bancaria, Mercado Pago, tarjetas: todo funciona. Y cuando ganás, te pagan rápido. 
                            No te hacen esperar semanas como otros sitios.
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start space-x-3">
                        <Gamepad2 className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                        <div>
                          <h4 className="font-semibold text-foreground mb-2">Juegos de Primera Línea</h4>
                          <p>
                            Betano labura con los mejores proveedores del mundo. Pragmatic Play te trae Sweet Bonanza, 
                            The Dog House y Gates of Olympus. NetEnt tiene Starburst, Gonzo's Quest y Dead or Alive. 
                            Evolution Gaming maneja todo el casino en vivo con dealers profesionales. No es joda, 
                            es calidad posta.
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start space-x-3">
                        <Shield className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                        <div>
                          <h4 className="font-semibold text-foreground mb-2">Seguridad a Full</h4>
                          <p>
                            Encriptación SSL de última generación, sistemas anti-fraude, cuentas segregadas para tu plata. 
                            Betano se toma la seguridad en serio porque está regulado por las autoridades argentinas. 
                            Tu información personal está protegida y tus fondos están separados del capital operativo del casino.
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start space-x-3">
                        <Zap className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                        <div>
                          <h4 className="font-semibold text-foreground mb-2">Soporte en Español las 24/7</h4>
                          <p>
                            ¿Tenés un problema? Chat en vivo, email, teléfono. Todo en español, con gente de acá que 
                            entiende cómo funcionan las cosas en Argentina. No robots que te dan respuestas copiadas. 
                            Soporte real que resuelve problemas reales.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <p className="text-lg">
                    La app móvil de Betano es otro punto a favor. Funciona re bien en Android y iPhone, te deja hacer 
                    todo lo que harías en la compu y no se cuelga. Podés estar en el bondi apostando a la Superliga 
                    o jugando unas rondas de Book of Dead mientras esperás en algún lado. La tecnología está, solo 
                    falta que la uses.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Game Types */}
          <section className="py-16 bg-background">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto space-y-8">
                <div className="text-center">
                  <Gamepad2 className="h-16 w-16 text-accent mx-auto mb-4" />
                  <h2 className="text-3xl md:text-4xl font-bold mb-6 text-primary">
                    Los Mejores Juegos Disponibles en Buenos Aires
                  </h2>
                  <p className="text-lg text-foreground/80">
                    Dejame contarte qué vas a encontrar cuando entres a jugar. Acá va la posta de los juegos que más 
                    pegan en la Provincia de Buenos Aires y por qué te van a enganchar.
                  </p>
                </div>

                <div className="space-y-8">
                  <div className="bg-card rounded-lg p-6 shadow-card hover:shadow-premium transition-shadow">
                    <h3 className="text-2xl font-bold mb-4 text-primary">Tragamonedas: Donde Está la Diversión</h3>
                    <div className="space-y-4 text-foreground/80 leading-relaxed">
                      <p>
                        Las slots son el alma de cualquier casino online, y Betano te trae lo mejor de lo mejor. 
                        Tenés más de 1,000 tragamonedas para elegir, desde las clásicas de 3 carretes hasta las 
                        modernas Megaways con miles de formas de ganar. Te cuento algunas que tenés que probar:
                      </p>
                      
                      <div className="bg-muted/30 p-4 rounded-lg space-y-3">
                        <h4 className="font-semibold text-foreground">Pragmatic Play - Los Reyes de las Slots:</h4>
                        <ul className="space-y-2 ml-4">
                          <li className="flex items-start">
                            <span className="text-accent mr-2">•</span>
                            <span><strong>Sweet Bonanza:</strong> La que todos juegan. Multiplicadores locos, giros gratis 
                            con bombas de azúcar y ganancias que te dejan con la boca abierta. RTP del 96.48% y volatilidad alta.</span>
                          </li>
                          <li className="flex items-start">
                            <span className="text-accent mr-2">•</span>
                            <span><strong>Gates of Olympus:</strong> Zeus te puede dar multiplicadores de hasta x500. 
                            Cuando empiezan a caer los rayos, empezás a ganar en serio. Una de las más jugadas de Argentina.</span>
                          </li>
                          <li className="flex items-start">
                            <span className="text-accent mr-2">•</span>
                            <span><strong>The Dog House Megaways:</strong> Hasta 117,649 formas de ganar. Los perros te 
                            traen wilds pegajosos y multiplicadores que se acumulan. Re entretenida y paga bien.</span>
                          </li>
                          <li className="flex items-start">
                            <span className="text-accent mr-2">•</span>
                            <span><strong>Wolf Gold:</strong> Un clásico que nunca pasa de moda. Tres jackpots progresivos 
                            y free spins con símbolos gigantes. Simple pero efectiva.</span>
                          </li>
                          <li className="flex items-start">
                            <span className="text-accent mr-2">•</span>
                            <span><strong>Big Bass Bonanza:</strong> Salís de pesca y volvés con premios. Los pescadores 
                            te multiplican los peces y en los giros gratis podés ganar hasta 2,100x tu apuesta.</span>
                          </li>
                        </ul>
                      </div>

                      <div className="bg-muted/30 p-4 rounded-lg space-y-3">
                        <h4 className="font-semibold text-foreground">NetEnt - Calidad Europea Comprobada:</h4>
                        <ul className="space-y-2 ml-4">
                          <li className="flex items-start">
                            <span className="text-accent mr-2">•</span>
                            <span><strong>Starburst:</strong> La más famosa del mundo por algo. Sencilla, hermosa y 
                            adictiva. Wilds expansivos que te dan re-spins y ganancias de ambos lados.</span>
                          </li>
                          <li className="flex items-start">
                            <span className="text-accent mr-2">•</span>
                            <span><strong>Gonzo's Quest:</strong> El aventurero que busca oro en una civilización perdida. 
                            Avalanchas de símbolos con multiplicadores crecientes hasta x15 en los free falls.</span>
                          </li>
                          <li className="flex items-start">
                            <span className="text-accent mr-2">•</span>
                            <span><strong>Dead or Alive 2:</strong> Para los que tienen huevos. Volatilidad extrema, 
                            pero cuando pega, pega fuerte. Puede darte hasta 111,111x tu apuesta.</span>
                          </li>
                          <li className="flex items-start">
                            <span className="text-accent mr-2">•</span>
                            <span><strong>Divine Fortune:</strong> Jackpot progresivo que se gana seguido. Wilds 
                            que caen, re-spins con monedas y tres pozos acumulados para ganar.</span>
                          </li>
                        </ul>
                      </div>

                      <div className="bg-muted/30 p-4 rounded-lg space-y-3">
                        <h4 className="font-semibold text-foreground">Play'n GO - Innovación y Aventura:</h4>
                        <ul className="space-y-2 ml-4">
                          <li className="flex items-start">
                            <span className="text-accent mr-2">•</span>
                            <span><strong>Book of Dead:</strong> El hermano del famoso Book of Ra. Rich Wilde te lleva 
                            a Egipto a buscar tesoros. Símbolo expandible en free spins que puede llenarte toda la pantalla.</span>
                          </li>
                          <li className="flex items-start">
                            <span className="text-accent mr-2">•</span>
                            <span><strong>Reactoonz:</strong> Aliens espaciales que desaparecen en cadena. Cada vez que 
                            ganás, se activan nuevos símbolos. Caótico pero súper entretenido.</span>
                          </li>
                          <li className="flex items-start">
                            <span className="text-accent mr-2">•</span>
                            <span><strong>Fire Joker:</strong> Slot clásica de 3x3 re copada. Wheel of Multipliers 
                            que te puede dar hasta x10. Perfecta para calentar.</span>
                          </li>
                        </ul>
                      </div>

                      <p className="mt-4">
                        Todos estos juegos están certificados, auditados y tienen RTP (retorno al jugador) publicado. 
                        Podés probarlos gratis en modo demo antes de jugar con plata real. Así entendés cómo funcionan 
                        y qué onda tienen sin arriesgar un peso.
                      </p>
                    </div>
                  </div>

                  <div className="bg-card rounded-lg p-6 shadow-card hover:shadow-premium transition-shadow">
                    <h3 className="text-2xl font-bold mb-4 text-primary">Juegos de Mesa: Para Los Que Saben Jugar</h3>
                    <div className="space-y-4 text-foreground/80 leading-relaxed">
                      <p>
                        Si preferís juegos donde la estrategia importa más que la suerte, los juegos de mesa son lo tuyo. 
                        Betano tiene una selección completa de clásicos con variantes para todos los niveles.
                      </p>

                      <div className="bg-muted/30 p-4 rounded-lg space-y-3">
                        <h4 className="font-semibold text-foreground">Ruleta - La Reina del Casino:</h4>
                        <ul className="space-y-2 ml-4">
                          <li className="flex items-start">
                            <span className="text-accent mr-2">•</span>
                            <span><strong>Ruleta Europea:</strong> La que te conviene jugar. Un solo cero, ventaja de 
                            la casa del 2.7%. Mucho mejor que la americana.</span>
                          </li>
                          <li className="flex items-start">
                            <span className="text-accent mr-2">•</span>
                            <span><strong>Ruleta Francesa:</strong> Todavía mejor. Las reglas "La Partage" y "En Prison" 
                            te devuelven parte de la apuesta si sale cero. Para los que juegan en serio.</span>
                          </li>
                          <li className="flex items-start">
                            <span className="text-accent mr-2">•</span>
                            <span><strong>Ruleta Relámpago:</strong> De Evolution Gaming. Números con multiplicadores 
                            random de hasta x500. Más emoción, más adrenalina.</span>
                          </li>
                        </ul>
                      </div>

                      <div className="bg-muted/30 p-4 rounded-lg space-y-3">
                        <h4 className="font-semibold text-foreground">Blackjack - El Juego de Habilidad:</h4>
                        <ul className="space-y-2 ml-4">
                          <li className="flex items-start">
                            <span className="text-accent mr-2">•</span>
                            <span><strong>Blackjack Clásico:</strong> El de toda la vida. Seis mazos, paga 3:2, 
                            puedes doblar y dividir. Con estrategia básica, la ventaja de la casa es mínima.</span>
                          </li>
                          <li className="flex items-start">
                            <span className="text-accent mr-2">•</span>
                            <span><strong>Blackjack Surrender:</strong> Podés rendirte y recuperar la mitad de tu 
                            apuesta si ves que la mano está perdida. Para jugadores inteligentes.</span>
                          </li>
                          <li className="flex items-start">
                            <span className="text-accent mr-2">•</span>
                            <span><strong>Spanish 21:</strong> Sin dieces pero con bonus especiales. Diferente y divertido.</span>
                          </li>
                        </ul>
                      </div>

                      <div className="bg-muted/30 p-4 rounded-lg space-y-3">
                        <h4 className="font-semibold text-foreground">Otros Clásicos:</h4>
                        <ul className="space-y-2 ml-4">
                          <li className="flex items-start">
                            <span className="text-accent mr-2">•</span>
                            <span><strong>Baccarat:</strong> El juego favorito de los high rollers. Simple de jugar, 
                            elegante y con buenas probabilidades. Banco, jugador o empate.</span>
                          </li>
                          <li className="flex items-start">
                            <span className="text-accent mr-2">•</span>
                            <span><strong>Póker Caribeño:</strong> Jugás contra la casa, no contra otros jugadores. 
                            Jackpot progresivo opcional y pagos jugosos con manos buenas.</span>
                          </li>
                          <li className="flex items-start">
                            <span className="text-accent mr-2">•</span>
                            <span><strong>Craps:</strong> El juego de dados más emocionante. Un toque complicado 
                            al principio, pero cuando le agarrás la mano es adictivo.</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="bg-card rounded-lg p-6 shadow-card hover:shadow-premium transition-shadow">
                    <h3 className="text-2xl font-bold mb-4 text-primary">Casino en Vivo: La Experiencia Real</h3>
                    <div className="space-y-4 text-foreground/80 leading-relaxed">
                      <p>
                        Acá es donde la cosa se pone seria. El casino en vivo de Betano es lo más parecido a estar 
                        en un casino real sin moverte de tu casa. Dealers profesionales, transmisión en HD, chat en vivo. 
                        Todo posta, todo en tiempo real.
                      </p>

                      <div className="bg-muted/30 p-4 rounded-lg space-y-3">
                        <h4 className="font-semibold text-foreground">Evolution Gaming - Los Mejores del Mundo:</h4>
                        <ul className="space-y-2 ml-4">
                          <li className="flex items-start">
                            <span className="text-accent mr-2">•</span>
                            <span><strong>Ruleta en Vivo:</strong> Múltiples mesas, crupieres que hablan español, 
                            estadísticas en tiempo real. Inmersive Roulette con cámaras múltiples te mete en el juego.</span>
                          </li>
                          <li className="flex items-start">
                            <span className="text-accent mr-2">•</span>
                            <span><strong>Lightning Roulette:</strong> La ruleta con esteroides. Rayos que caen 
                            dándole multiplicadores de hasta x500 a números random. Una locura.</span>
                          </li>
                          <li className="flex items-start">
                            <span className="text-accent mr-2">•</span>
                            <span><strong>Crazy Time:</strong> El game show más loco que existe. Rueda de la fortuna 
                            gigante, bonus games con realidad aumentada, multiplicadores masivos. Entretenimiento puro.</span>
                          </li>
                          <li className="flex items-start">
                            <span className="text-accent mr-2">•</span>
                            <span><strong>Monopoly Live:</strong> El Monopoly que conocés convertido en game show de casino. 
                            Entrás al tablero 3D y ganás premios moviendo las fichas.</span>
                          </li>
                          <li className="flex items-start">
                            <span className="text-accent mr-2">•</span>
                            <span><strong>Deal or No Deal:</strong> El programa de TV pero con plata real. Elegís 
                            maletas, el banquero te hace ofertas. Tensión máxima.</span>
                          </li>
                          <li className="flex items-start">
                            <span className="text-accent mr-2">•</span>
                            <span><strong>Blackjack Party:</strong> Blackjack con dealers copados que hacen bromas 
                            y charlan. Apuestas ilimitadas detrás de otros jugadores.</span>
                          </li>
                        </ul>
                      </div>

                      <div className="bg-muted/30 p-4 rounded-lg space-y-3">
                        <h4 className="font-semibold text-foreground">Pragmatic Play Live:</h4>
                        <ul className="space-y-2 ml-4">
                          <li className="flex items-start">
                            <span className="text-accent mr-2">•</span>
                            <span><strong>Mega Wheel:</strong> Rueda gigante con multiplicadores y bonus. Simple 
                            pero súper entretenida.</span>
                          </li>
                          <li className="flex items-start">
                            <span className="text-accent mr-2">•</span>
                            <span><strong>Sweet Bonanza Candyland:</strong> La slot que te gusta convertida en game show. 
                            Bonus rounds con multiplicadores jugosos.</span>
                          </li>
                          <li className="flex items-start">
                            <span className="text-accent mr-2">•</span>
                            <span><strong>Mega Roulette:</strong> Ruleta con hasta 5 números Lucky que pueden tener 
                            multiplicadores de x500. Cada ronda es una sorpresa.</span>
                          </li>
                        </ul>
                      </div>

                      <p className="mt-4">
                        Los dealers son profesionales de verdad, la mayoría habla español y podés chatear con ellos 
                        mientras jugás. La transmisión es en HD, sin lag, y podés ver estadísticas de rondas anteriores 
                        para ayudarte a decidir tus apuestas. Es la experiencia más inmersiva que vas a tener jugando online.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Responsible Gaming */}
          <section className="py-16 bg-muted/30">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto space-y-8">
                <div className="text-center">
                  <h2 className="text-3xl md:text-4xl font-bold mb-6 text-primary">
                    Juego Responsable: Lo Más Importante
                  </h2>
                  <p className="text-lg text-foreground/80">
                    Mirá, te voy a hablar en serio ahora. El juego tiene que ser diversión. Si dejó de serlo, 
                    hay un problema y tenés que pararlo antes de que se ponga heavy.
                  </p>
                </div>

                <div className="space-y-6 text-foreground/80 leading-relaxed">
                  <p className="text-lg">
                    Los casinos online pueden ser muy entretenidos, pero también pueden ser adictivos si no los 
                    manejás con cabeza. Acá no estamos vendiendo humo ni prometiendo que vas a hacerte rico. 
                    La realidad es que la casa siempre tiene ventaja estadística. A largo plazo, el casino gana. 
                    Eso no significa que vos no puedas ganar, pero tenés que jugar con plata que podés permitirte 
                    perder y nunca perseguir las pérdidas.
                  </p>

                  <div className="bg-card rounded-lg p-6 shadow-card">
                    <h3 className="text-xl font-bold mb-4 text-primary">Reglas de Oro del Juego Responsable:</h3>
                    <ul className="space-y-3">
                      <li className="flex items-start">
                        <span className="text-accent mr-3 flex-shrink-0 font-bold">1.</span>
                        <span>
                          <strong>Establecé límites antes de jugar:</strong> Decidí cuánta plata vas a gastar 
                          ANTES de empezar. Cuando llegues a ese límite, parás. Sin excusas. Betano te deja 
                          configurar límites de depósito diarios, semanales y mensuales. Usá esa función.
                        </span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-accent mr-3 flex-shrink-0 font-bold">2.</span>
                        <span>
                          <strong>Nunca persigas las pérdidas:</strong> Perdiste hoy? Bancátela. Depositar más 
                          plata para "recuperar" lo que perdiste es el camino más rápido al desastre. Mañana será otro día.
                        </span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-accent mr-3 flex-shrink-0 font-bold">3.</span>
                        <span>
                          <strong>Jugá con plata que sobra:</strong> El casino no es un plan de ahorro ni una 
                          inversión. Es entretenimiento. Solo jugá con plata que te sobra después de pagar 
                          tus cuentas, comida y obligaciones.
                        </span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-accent mr-3 flex-shrink-0 font-bold">4.</span>
                        <span>
                          <strong>Tomate descansos:</strong> No te pases horas y horas pegado a la pantalla. 
                          Configurá límites de tiempo, usá alarmas, salí a tomar aire. El juego patológico 
                          empieza cuando perdés la noción del tiempo.
                        </span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-accent mr-3 flex-shrink-0 font-bold">5.</span>
                        <span>
                          <strong>No juegues en pedo ni drogado:</strong> Obvio, ¿no? Pero muchos lo hacen 
                          y terminan fundidos. Si tomaste, dejá el casino para otro día.
                        </span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-accent mr-3 flex-shrink-0 font-bold">6.</span>
                        <span>
                          <strong>Hablá si tenés un problema:</strong> Si sentís que el juego te está controlando 
                          a vos en lugar de vos controlarlo, pedí ayuda. No es de cagón, es de inteligente. 
                          Hay gente especializada que puede ayudarte.
                        </span>
                      </li>
                    </ul>
                  </div>

                  <div className="bg-accent/10 border-l-4 border-accent p-6 rounded">
                    <h3 className="font-semibold text-accent mb-3">¿Cómo Saber Si Tenés un Problema?</h3>
                    <p className="mb-3">Pregúntate esto con honestidad:</p>
                    <ul className="space-y-2 text-sm">
                      <li>• ¿Gastás más de lo que planeabas gastar regularmente?</li>
                      <li>• ¿Mentís a tu familia o amigos sobre cuánto jugás?</li>
                      <li>• ¿Dejaste de hacer cosas que te gustaban para jugar más?</li>
                      <li>• ¿Pensás en jugar todo el tiempo, incluso cuando no estás jugando?</li>
                      <li>• ¿Pediste plata prestada o vendiste cosas para seguir jugando?</li>
                      <li>• ¿Te sentís mal, ansioso o deprimido cuando no podés jugar?</li>
                    </ul>
                    <p className="mt-3 font-semibold">
                      Si respondiste que sí a varias de estas preguntas, necesitás ayuda profesional. Ahora.
                    </p>
                  </div>

                  <div className="bg-card rounded-lg p-6 shadow-card">
                    <h3 className="text-xl font-bold mb-4 text-primary">Recursos de Ayuda en Buenos Aires:</h3>
                    <div className="space-y-3 text-sm">
                      <div>
                        <h4 className="font-semibold text-foreground mb-1">Lotería de la Provincia de Buenos Aires - Programa de Juego Responsable</h4>
                        <p className="text-muted-foreground">Atención, asesoramiento y programas de autoexclusión oficiales.</p>
                        <p className="text-muted-foreground">Web: <a href="https://www.loteria.gba.gov.ar" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">www.loteria.gba.gov.ar</a></p>
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground mb-1">Jugadores Anónimos Argentina</h4>
                        <p className="text-muted-foreground">Grupos de apoyo gratuitos en todo el país. Gente que pasó por lo mismo y te puede ayudar.</p>
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground mb-1">Gambling Therapy</h4>
                        <p className="text-muted-foreground">Apoyo online gratuito en español. Foros, chat y recursos para jugadores problemáticos y sus familias.</p>
                        <p className="text-muted-foreground">Web: <a href="https://www.gamblingtherapy.org/es" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">www.gamblingtherapy.org/es</a></p>
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground mb-1">GamCare</h4>
                        <p className="text-muted-foreground">Organización internacional con recursos en español y línea de ayuda.</p>
                      </div>
                    </div>
                  </div>

                  <p className="text-lg font-semibold text-primary">
                    El juego tiene que ser entretenimiento. Si no lo es, paralo. Tu salud mental y tu familia 
                    son más importantes que cualquier apuesta. Siempre.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* FAQ */}
          <section className="py-16 bg-background">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-primary">
                  Preguntas Que Nos Hacen Siempre
                </h2>

                <div className="space-y-6">
                  <div className="bg-card rounded-lg p-6 shadow-card hover:shadow-premium transition-shadow">
                    <h3 className="text-xl font-bold mb-3 text-primary">
                      ¿Es legal jugar en casinos online en Buenos Aires?
                    </h3>
                    <p className="text-foreground/80 leading-relaxed">
                      Sí, totalmente. Siempre y cuando el casino tenga licencia de la Lotería de la Provincia de Buenos Aires. 
                      Betano tiene todas las autorizaciones en regla y cumple con la ley argentina. Podés verificarlo vos 
                      mismo en el sitio de la Lotería Provincial. Los casinos que no tienen licencia argentina operan en 
                      una zona gris legal, mejor ni te metas con ellos.
                    </p>
                  </div>

                  <div className="bg-card rounded-lg p-6 shadow-card hover:shadow-premium transition-shadow">
                    <h3 className="text-xl font-bold mb-3 text-primary">
                      ¿Cuántos años tengo que tener para jugar?
                    </h3>
                    <p className="text-foreground/80 leading-relaxed">
                      18 años como mínimo. No es negociable. La ley argentina es clara: el juego es para adultos. 
                      Los casinos te van a pedir DNI o algún documento que pruebe tu edad antes de dejarte jugar con plata real. 
                      Si sos menor, olvidate, no vas a poder ni registrarte. Y está bien que sea así.
                    </p>
                  </div>

                  <div className="bg-card rounded-lg p-6 shadow-card hover:shadow-premium transition-shadow">
                    <h3 className="text-xl font-bold mb-3 text-primary">
                      ¿Cómo deposito y retiro plata en Betano?
                    </h3>
                    <p className="text-foreground/80 leading-relaxed">
                      Súper fácil. Betano acepta transferencias bancarias de cualquier banco argentino, tarjetas de 
                      crédito y débito (Visa, Mastercard), Mercado Pago y otras billeteras digitales. Todo en pesos, 
                      sin vueltas con dólares ni conversiones raras. Para depositar, elegís el método, ponés cuánta 
                      plata querés meter y listo, en segundos tenés el dinero en tu cuenta. Para retirar, el proceso 
                      es igual de simple, aunque tarda un poco más (generalmente 24-72 horas dependiendo del método). 
                      Y no te cobran comisiones por depositar ni retirar, a menos que tu banco te cobre algo por su lado.
                    </p>
                  </div>

                  <div className="bg-card rounded-lg p-6 shadow-card hover:shadow-premium transition-shadow">
                    <h3 className="text-xl font-bold mb-3 text-primary">
                      ¿Los juegos son honestos o están trucados?
                    </h3>
                    <p className="text-foreground/80 leading-relaxed">
                      Los juegos de Betano son honestos. Usan generadores de números aleatorios (RNG) certificados 
                      por laboratorios independientes como eCOGRA y iTech Labs. Eso significa que cada tirada, cada 
                      carta, cada número es completamente random. El casino no puede manipular los resultados ni vos 
                      podés hackearlos. El RTP (retorno al jugador) está publicado para cada juego, generalmente entre 
                      95% y 98%, lo que significa que a largo plazo el casino se queda con 2-5% de todas las apuestas. 
                      Matemáticamente ellos ganan, pero en el corto plazo cualquier cosa puede pasar. Por eso hay 
                      gente que gana y gente que pierde.
                    </p>
                  </div>

                  <div className="bg-card rounded-lg p-6 shadow-card hover:shadow-premium transition-shadow">
                    <h3 className="text-xl font-bold mb-3 text-primary">
                      ¿Puedo jugar desde el celular?
                    </h3>
                    <p className="text-foreground/80 leading-relaxed">
                      Obvio. Betano tiene app para Android e iPhone que funciona joya. Descargás, instalás, te logueás 
                      y tenés TODO: slots, casino en vivo, apuestas deportivas, depósitos, retiros. Todo lo que harías 
                      en la compu. La app está optimizada para celular, no vas a tener drama de pantalla chica ni nada. 
                      Jugás en HD, fluido, sin lag. También podés jugar desde el navegador de tu celu si no querés bajar 
                      la app, el sitio es totalmente responsive.
                    </p>
                  </div>

                  <div className="bg-card rounded-lg p-6 shadow-card hover:shadow-premium transition-shadow">
                    <h3 className="text-xl font-bold mb-3 text-primary">
                      ¿Los bonos de bienvenida valen la pena?
                    </h3>
                    <p className="text-foreground/80 leading-relaxed">
                      Depende. Betano ofrece bonos de bienvenida copados, pero siempre tenés que leer los términos y 
                      condiciones. La posta es que los bonos vienen con requisitos de apuesta (rollover). Si te dan 
                      $10,000 de bono, generalmente tenés que apostar ese dinero 30-40 veces antes de poder retirarlo. 
                      Eso sí, podés usar el bono para jugar más tiempo y tener más chances de ganar. Mi consejo: 
                      aceptá el bono solo si pensabas depositar esa plata igual. No deposites solo por el bono porque 
                      capaz después no te gusta el casino y quedás enganchado.
                    </p>
                  </div>

                  <div className="bg-card rounded-lg p-6 shadow-card hover:shadow-premium transition-shadow">
                    <h3 className="text-xl font-bold mb-3 text-primary">
                      ¿Qué pasa si tengo un problema o necesito ayuda?
                    </h3>
                    <p className="text-foreground/80 leading-relaxed">
                      Betano tiene soporte en español 24/7. Chat en vivo (lo más rápido), email o teléfono. La gente 
                      que atiende habla español argentino, entienden nuestras formas de pago y resuelven problemas 
                      posta. Si tenés drama con un depósito, un retiro o cualquier cosa del casino, contactalos y 
                      te lo solucionan. Si el problema es que sentís que estás jugando demasiado o perdiendo el control, 
                      ahí también podés pedirles que te pongan límites, te autoexcluyan temporalmente o te cierren la 
                      cuenta si lo necesitás. No tengas vergüenza de pedir ayuda si la necesitás.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Final CTA */}
          <section className="py-16 bg-gradient-premium text-primary-foreground">
            <div className="container mx-auto px-4 text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                ¿Listo Para Empezar a Jugar?
              </h2>
              <p className="text-xl max-w-2xl mx-auto mb-8 opacity-90">
                Betano te está esperando con juegos de primera, bonos decentes y toda la seguridad que necesitás. 
                Recordá: jugá con cabeza, establecé límites y que sea solo por diversión.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <a
                  href={betanoLinks.casino}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-8 py-4 bg-accent hover:bg-accent/90 text-accent-foreground font-bold rounded-lg shadow-premium transition-all text-lg"
                >
                  Empezar a Jugar en Betano
                </a>
                <p className="text-sm opacity-75">+18 | Juego Responsable | Solo Buenos Aires, Argentina</p>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default Index;
