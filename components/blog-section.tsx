import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, User, ArrowRight, Heart, MessageCircle } from "lucide-react"

export function BlogSection() {
  const blogPosts = [
    {
      title: "10 Dicas Simples para Reduzir o Lixo em Casa",
      excerpt:
        "Descubra maneiras práticas de diminuir a produção de resíduos no seu dia a dia e contribuir para um planeta mais limpo.",
      author: "Maria Silva",
      date: "15 de Janeiro, 2024",
      image: "/zero-waste-lifestyle-with-reusable-containers-and-.jpg",
      likes: 42,
      comments: 8,
      category: "Lifestyle",
    },
    {
      title: "Energia Renovável: O Futuro Está Aqui",
      excerpt:
        "Explore as últimas inovações em energia solar e eólica que estão revolucionando a forma como consumimos energia.",
      author: "João Santos",
      date: "12 de Janeiro, 2024",
      image: "/renewable-energy-with-solar-panels-and-wind-turbin.jpg",
      likes: 67,
      comments: 15,
      category: "Tecnologia",
    },
    {
      title: "Agricultura Urbana: Cultivando nas Cidades",
      excerpt:
        "Como a agricultura urbana está transformando espaços urbanos e promovendo segurança alimentar sustentável.",
      author: "Ana Costa",
      date: "10 de Janeiro, 2024",
      image: "/urban-agriculture-with-vertical-gardens-and-roofto.jpg",
      likes: 35,
      comments: 12,
      category: "Agricultura",
    },
  ]

  return (
    <section id="blog" className="py-20 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Últimas do Blog</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Fique por dentro das últimas notícias, dicas e insights sobre sustentabilidade
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <Card
              key={index}
              className="group hover:shadow-2xl transition-all duration-500 bg-card hover:-translate-y-1 cursor-pointer overflow-hidden"
            >
              <div className="relative overflow-hidden rounded-t-lg">
                <img
                  src={post.image || "/placeholder.svg"}
                  alt={post.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute top-4 left-4 bg-primary/90 px-3 py-1 rounded-full text-xs font-semibold text-primary-foreground">
                  {post.category}
                </div>
              </div>
              <CardHeader className="group-hover:bg-background/50 transition-colors duration-300">
                <CardTitle className="text-xl group-hover:text-primary transition-colors duration-300 text-balance line-clamp-2">
                  {post.title}
                </CardTitle>
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1">
                      <User className="h-4 w-4" />
                      <span>{post.author}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-4 w-4" />
                      <span>{post.date}</span>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="group-hover:bg-background/50 transition-colors duration-300">
                <CardDescription className="text-sm leading-relaxed mb-4 text-pretty line-clamp-3">
                  {post.excerpt}
                </CardDescription>

                <div className="flex items-center justify-between mb-4 text-sm text-muted-foreground">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1 hover:text-red-500 transition-colors cursor-pointer">
                      <Heart className="h-4 w-4" />
                      <span>{post.likes}</span>
                    </div>
                    <div className="flex items-center space-x-1 hover:text-blue-500 transition-colors cursor-pointer">
                      <MessageCircle className="h-4 w-4" />
                      <span>{post.comments}</span>
                    </div>
                  </div>
                </div>

                <Button
                  variant="ghost"
                  size="sm"
                  className="group-hover:bg-primary group-hover:text-primary-foreground p-0 transform group-hover:scale-105 transition-all duration-300 group/btn"
                >
                  Ler mais
                  <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform duration-300" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button
            variant="outline"
            size="lg"
            className="transform hover:scale-105 transition-all duration-300 hover:shadow-lg group bg-transparent"
          >
            Ver Todos os Artigos
            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
          </Button>
        </div>
      </div>
    </section>
  )
}
