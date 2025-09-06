import { Leaf, Facebook, Twitter, Instagram, Linkedin, Youtube } from "lucide-react"

export function Footer() {
  const footerLinks = {
    "Sobre Nós": ["Nossa História", "Missão e Visão", "Equipe", "Parcerias"],
    Iniciativas: ["Reflorestamento", "Energia Limpa", "Educação Ambiental", "Reciclagem"],
    Recursos: ["Blog", "Guias", "Webinars", "Downloads"],
    Suporte: ["FAQ", "Contato", "Política de Privacidade", "Termos de Uso"],
  }

  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Youtube, href: "#", label: "YouTube" },
  ]

  return (
    <footer className="bg-foreground text-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
          {/* Logo and Description */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Leaf className="h-8 w-8 text-primary" />
              <span className="font-bold text-xl">EcoPortal</span>
            </div>
            <p className="text-sm leading-relaxed mb-6 opacity-80">
              Conectando pessoas e organizações para construir um futuro mais sustentável. Juntos, podemos fazer a
              diferença para o nosso planeta.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => {
                const IconComponent = social.icon
                return (
                  <a
                    key={index}
                    href={social.href}
                    aria-label={social.label}
                    className="bg-background/10 p-2 rounded-full hover:bg-primary transition-colors"
                  >
                    <IconComponent className="h-5 w-5" />
                  </a>
                )
              })}
            </div>
          </div>

          {/* Footer Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="font-semibold text-lg mb-4">{category}</h3>
              <ul className="space-y-2">
                {links.map((link, index) => (
                  <li key={index}>
                    <a href="#" className="text-sm opacity-80 hover:opacity-100 hover:text-primary transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="border-t border-background/20 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm opacity-80 mb-4 md:mb-0">© 2024 EcoPortal. Todos os direitos reservados.</p>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="opacity-80 hover:opacity-100 hover:text-primary transition-colors">
                Política de Privacidade
              </a>
              <a href="#" className="opacity-80 hover:opacity-100 hover:text-primary transition-colors">
                Termos de Uso
              </a>
              <a href="#" className="opacity-80 hover:opacity-100 hover:text-primary transition-colors">
                Cookies
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
