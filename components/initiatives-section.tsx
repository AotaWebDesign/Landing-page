import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { TreePine, Droplets, Sun, Wind, ArrowRight } from "lucide-react"

export function InitiativesSection() {
  const initiatives = [
    {
      icon: TreePine,
      title: "Reflorestamento Urbano",
      description:
        "Projetos de plantio de árvores em áreas urbanas para melhorar a qualidade do ar e criar espaços verdes.",
      image: "/urban-reforestation-with-people-planting-trees-in-.jpg",
      color: "from-green-500 to-emerald-600",
    },
    {
      icon: Droplets,
      title: "Conservação da Água",
      description: "Iniciativas para redução do consumo de água e implementação de sistemas de captação de chuva.",
      image: "/water-conservation-with-rainwater-harvesting-syste.jpg",
      color: "from-blue-500 to-cyan-600",
    },
    {
      icon: Sun,
      title: "Energia Solar Comunitária",
      description: "Projetos de instalação de painéis solares em comunidades para energia limpa e renovável.",
      image: "/community-solar-panels-on-rooftops-with-bright-sun.jpg",
      color: "from-yellow-500 to-orange-600",
    },
    {
      icon: Wind,
      title: "Mobilidade Sustentável",
      description: "Promoção de transportes alternativos como bicicletas, transporte público e veículos elétricos.",
      image: "/sustainable-mobility-with-electric-bikes-and-green.jpg",
      color: "from-teal-500 to-green-600",
    },
  ]

  return (
    <section id="initiatives" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Nossas Iniciativas</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Conheça os projetos que estão transformando comunidades e criando um impacto positivo no meio ambiente
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {initiatives.map((initiative, index) => {
            const IconComponent = initiative.icon
            return (
              <Card
                key={index}
                className="group hover:shadow-2xl transition-all duration-500 hover:border-accent hover:-translate-y-2 cursor-pointer overflow-hidden"
              >
                <div className="relative overflow-hidden rounded-t-lg">
                  <img
                    src={initiative.image || "/placeholder.svg"}
                    alt={initiative.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div
                    className={`absolute inset-0 bg-gradient-to-t ${initiative.color} opacity-0 group-hover:opacity-20 transition-opacity duration-500`}
                  ></div>
                  <div className="absolute top-4 left-4 bg-primary/90 p-3 rounded-full group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                    <IconComponent className="h-6 w-6 text-primary-foreground group-hover:rotate-12 transition-transform duration-300" />
                  </div>
                  <div className="absolute top-4 right-4 bg-accent/90 px-2 py-1 rounded-full text-xs font-semibold text-accent-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    Ativo
                  </div>
                </div>
                <CardHeader className="group-hover:bg-muted/50 transition-colors duration-300">
                  <CardTitle className="text-xl group-hover:text-primary transition-colors duration-300">
                    {initiative.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="group-hover:bg-muted/50 transition-colors duration-300">
                  <CardDescription className="text-sm leading-relaxed mb-4">{initiative.description}</CardDescription>
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full group-hover:bg-primary group-hover:text-primary-foreground bg-transparent transform group-hover:scale-105 transition-all duration-300 group/btn"
                  >
                    Saiba Mais
                    <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform duration-300" />
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
