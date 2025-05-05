import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { apiRequest } from "@/lib/queryClient";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

const contactSchema = z.object({
  name: z.string().min(2, { message: "Le nom doit contenir au moins 2 caractères" }),
  email: z.string().email({ message: "Veuillez entrer une adresse email valide" }),
  message: z.string().min(10, { message: "Le message doit contenir au moins 10 caractères" }),
});

type ContactFormValues = z.infer<typeof contactSchema>;

type ContactMethod = {
  name: string;
  value: string;
  icon: string;
  bgClass: string;
  hoverBgClass: string;
  iconClass: string;
  hoverTextClass: string;
  link: string;
};

type EmailInfo = {
  address: string;
  description?: string;
};

export default function ContactSection() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  const contactMethods: ContactMethod[] = [
    {
      name: "Telegram",
      value: "+243 897 221 117",
      icon: "fab fa-telegram-plane",
      bgClass: "bg-[#0088cc]/10",
      hoverBgClass: "group-hover:bg-[#0088cc]/20",
      iconClass: "text-[#0088cc]",
      hoverTextClass: "group-hover:text-[#0088cc]",
      link: "https://t.me/+243897221117",
    },
    {
      name: "WhatsApp",
      value: "+243 985 974 419",
      icon: "fab fa-whatsapp",
      bgClass: "bg-[#25D366]/10",
      hoverBgClass: "group-hover:bg-[#25D366]/20",
      iconClass: "text-[#25D366]",
      hoverTextClass: "group-hover:text-[#25D366]",
      link: "https://wa.me/243985974419",
    },
    {
      name: "LinkedIn",
      value: "Herman IKA",
      icon: "fab fa-linkedin-in",
      bgClass: "bg-[#0077B5]/10",
      hoverBgClass: "group-hover:bg-[#0077B5]/20",
      iconClass: "text-[#0077B5]",
      hoverTextClass: "group-hover:text-[#0077B5]",
      link: "https://www.linkedin.com/in/herman-ika",
    },
    {
      name: "Facebook",
      value: "Herman IKA",
      icon: "fab fa-facebook-f",
      bgClass: "bg-[#1877F2]/10",
      hoverBgClass: "group-hover:bg-[#1877F2]/20",
      iconClass: "text-[#1877F2]",
      hoverTextClass: "group-hover:text-[#1877F2]",
      link: "https://www.facebook.com/profile.php?id=100088064419858&sk=about",
    },
  ];

  const emailAddresses: EmailInfo[] = [
    {
      address: "hermanIka@proron.me",
      description: "Email professionnel principal"
    },
    {
      address: "hermanika963@gmail.com",
      description: "Gmail pour projets collaboratifs"
    },
    {
      address: "mhikawolf@gmail.com",
      description: "Contact alternatif"
    }
  ];

  async function onSubmit(values: ContactFormValues) {
    setIsSubmitting(true);
    try {
      // Submit form to backend
      await apiRequest("POST", "/api/contact", values);
      
      toast({
        title: "Message envoyé !",
        description: "Merci pour votre message. Je vous répondrai dans les plus brefs délais.",
      });
      
      form.reset();
    } catch (error) {
      toast({
        title: "Erreur",
        description: "Une erreur est survenue lors de l'envoi du message. Veuillez réessayer.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section id="contact" className="py-20 bg-[#171923]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-montserrat mb-4 inline-block relative gradient-border">
            Contact
          </h2>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            Prêt à transformer votre entreprise avec l'IA? Contactez-moi pour discuter de votre projet.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          <div className="lg:w-1/2">
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="bg-[#1A202C] p-8 rounded-xl shadow-lg"
              >
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem className="mb-6">
                      <FormLabel className="block text-gray-300 mb-2 font-medium">Nom</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Votre nom"
                          className="w-full bg-[#171923] border border-gray-700 rounded-lg py-3 px-4 text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem className="mb-6">
                      <FormLabel className="block text-gray-300 mb-2 font-medium">Email</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="votre@email.com"
                          className="w-full bg-[#171923] border border-gray-700 rounded-lg py-3 px-4 text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem className="mb-6">
                      <FormLabel className="block text-gray-300 mb-2 font-medium">Message</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Comment puis-je vous aider?"
                          rows={5}
                          className="w-full bg-[#171923] border border-gray-700 rounded-lg py-3 px-4 text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300 resize-none"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-primary hover:bg-primary/90 text-white font-medium py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-[1.02]"
                >
                  Envoyer <i className="fas fa-paper-plane ml-2"></i>
                </Button>
              </form>
            </Form>
          </div>

          <div className="lg:w-1/2">
            <div className="h-full bg-[#1A202C] p-8 rounded-xl shadow-lg flex flex-col justify-between">
              <div>
                <h3 className="text-2xl font-bold font-montserrat mb-6 text-white">
                  Restons en contact
                </h3>

                <p className="text-gray-300 mb-6">
                  Que vous ayez une question, une idée de projet ou simplement envie de discuter d'IA et d'automatisation, n'hésitez pas à me contacter.
                </p>
                
                <div className="mb-8">
                  <h4 className="text-xl font-medium mb-3 text-accent">Mes adresses email:</h4>
                  <div className="space-y-4 mb-8 bg-[#141821] p-4 rounded-lg border border-gray-700">
                    {emailAddresses.map((email, index) => (
                      <div key={index} className="flex items-start">
                        <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center mr-3">
                          <i className="far fa-envelope text-accent"></i>
                        </div>
                        <div>
                          <a 
                            href={`mailto:${email.address}`} 
                            className="text-white hover:text-accent transition-colors duration-300"
                          >
                            {email.address}
                          </a>
                          {email.description && (
                            <span className="block text-gray-400 text-sm">{email.description}</span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-6 mb-8">
                  {contactMethods.map((method, index) => (
                    <a
                      key={index}
                      href={method.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center group"
                    >
                      <div
                        className={`w-12 h-12 rounded-full ${method.bgClass} flex items-center justify-center mr-4 ${method.hoverBgClass} transition-colors duration-300`}
                      >
                        <i className={`${method.icon} ${method.iconClass} text-xl`}></i>
                      </div>
                      <div>
                        <span className="block text-gray-400 text-sm">{method.name}</span>
                        <span
                          className={`text-white ${method.hoverTextClass} transition-colors duration-300`}
                        >
                          {method.value}
                        </span>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-gray-700">
                <p className="text-gray-400 text-sm">
                  Basé en <span className="text-white">République Démocratique du Congo</span>
                  <br />
                  Disponible pour des projets à distance dans le monde entier
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
