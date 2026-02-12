import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Mail, MapPin, Phone } from "lucide-react";
import { Helmet } from "react-helmet-async";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real implementation, this would send the form data to a backend
    toast.success("Mensaje enviado con éxito. Nos pondremos en contacto pronto.");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <>
      <Helmet>
        <html lang="es-AR" />
        <title>Contacto - León Dorado Casino Buenos Aires</title>
        <meta name="description" content="Póngase en contacto con León Dorado Casino. Estamos aquí para ayudarle con cualquier consulta sobre casinos online en la Provincia de Buenos Aires, Argentina." />
        <link rel="canonical" href="https://leonoradocasino.com/contacto" />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        
        <main className="flex-grow bg-background py-16">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">
                Contáctenos
              </h1>
              <p className="text-lg text-foreground/80 max-w-2xl mx-auto leading-relaxed">
                ¿Tiene preguntas sobre casinos online en la Provincia de Buenos Aires, Argentina? 
                Estamos aquí para ayudarle. Complete el formulario a continuación y nos pondremos en contacto con usted lo antes posible.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
              {/* Contact Form */}
              <div className="bg-card rounded-lg shadow-card p-8">
                <h2 className="text-2xl font-bold text-primary mb-6">Envíenos un Mensaje</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <Label htmlFor="name" className="text-foreground/90">
                      Nombre Completo *
                    </Label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Juan Pérez"
                      className="mt-2"
                    />
                  </div>

                  <div>
                    <Label htmlFor="email" className="text-foreground/90">
                      Correo Electrónico *
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="juan@ejemplo.com"
                      className="mt-2"
                    />
                  </div>

                  <div>
                    <Label htmlFor="subject" className="text-foreground/90">
                      Asunto *
                    </Label>
                    <Input
                      id="subject"
                      name="subject"
                      type="text"
                      required
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="¿En qué podemos ayudarle?"
                      className="mt-2"
                    />
                  </div>

                  <div>
                    <Label htmlFor="message" className="text-foreground/90">
                      Mensaje *
                    </Label>
                    <Textarea
                      id="message"
                      name="message"
                      required
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Escriba su mensaje aquí..."
                      rows={6}
                      className="mt-2"
                    />
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full bg-gradient-gold hover:opacity-90 text-accent-foreground font-semibold"
                    size="lg"
                  >
                    Enviar Mensaje
                  </Button>

                  <p className="text-xs text-muted-foreground text-center">
                    * Campos obligatorios. Sus datos serán tratados de forma confidencial.
                  </p>
                </form>
              </div>

              {/* Contact Information */}
              <div className="space-y-8">
                <div className="bg-card rounded-lg shadow-card p-8">
                  <h2 className="text-2xl font-bold text-primary mb-6">Información de Contacto</h2>
                  <div className="space-y-6">
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0 w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                        <MapPin className="h-6 w-6 text-accent" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground mb-2">Ubicación</h3>
                        <p className="text-foreground/80 leading-relaxed">
                          Buenos Aires, Provincia de Buenos Aires<br />
                          Argentina
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0 w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                        <Mail className="h-6 w-6 text-accent" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground mb-2">Correo Electrónico</h3>
                        <p className="text-foreground/80 leading-relaxed">
                          contacto@leonoradocasino.com<br />
                          <span className="text-sm text-muted-foreground">
                            Responderemos en 24-48 horas hábiles
                          </span>
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0 w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                        <Phone className="h-6 w-6 text-accent" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground mb-2">Horario de Atención</h3>
                        <p className="text-foreground/80 leading-relaxed">
                          Lunes a Viernes: 9:00 AM - 6:00 PM (ART)<br />
                          Sábados: 10:00 AM - 2:00 PM (ART)<br />
                          <span className="text-sm text-muted-foreground">
                            Horario de Argentina
                          </span>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-accent/10 border-l-4 border-accent p-6 rounded-lg">
                  <h3 className="font-semibold text-accent mb-3">Importante</h3>
                  <div className="space-y-3 text-sm text-foreground/80 leading-relaxed">
                    <p>
                      León Dorado Casino es un sitio informativo sobre casinos online en la Provincia de Buenos Aires, Argentina. 
                      No operamos como un casino ni procesamos apuestas.
                    </p>
                    <p>
                      Si tiene problemas con un casino específico al que hemos enlazado, le recomendamos contactar 
                      directamente con el servicio de atención al cliente de ese casino.
                    </p>
                    <p>
                      Para asuntos relacionados con ludopatía o juego responsable, por favor contacte a las 
                      organizaciones especializadas mencionadas en nuestro sitio.
                    </p>
                  </div>
                </div>

                <div className="bg-card rounded-lg shadow-card p-8">
                  <h3 className="text-xl font-bold text-primary mb-4">
                    ¿Necesita Ayuda con el Juego?
                  </h3>
                  <p className="text-foreground/80 leading-relaxed mb-4">
                    Si usted o alguien que conoce tiene problemas con el juego, busque ayuda profesional:
                  </p>
                  <ul className="space-y-2 text-sm text-foreground/80">
                    <li>• Lotería de la Provincia de Buenos Aires - Juego Responsable</li>
                    <li>• Jugadores Anónimos Argentina</li>
                    <li>• Línea de atención especializada en ludopatía</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default Contact;
