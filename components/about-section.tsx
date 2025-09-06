import { Leaf, Recycle, Globe } from "lucide-react"

export function AboutSection() {
  return (
    <section id="about" className="py-20 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-balance">Nossa Missão para um Planeta Melhor</h2>
            <p className="text-lg mb-6 leading-relaxed text-muted-foreground">
              O EcoPortal é uma plataforma dedicada a conectar pessoas, organizações e iniciativas que trabalham por um
              futuro mais sustentável. Acreditamos que pequenas ações podem gerar grandes transformações.
            </p>
            <p className="text-lg mb-8 leading-relaxed text-muted-foreground">
              Nossa visão é criar um mundo onde a sustentabilidade seja parte integral da vida cotidiana, promovendo
              práticas conscientes e soluções inovadoras para os desafios ambientais.
            </p>

            {/* Features */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Leaf className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Educação</h3>
                <p className="text-sm text-muted-foreground">Conteúdo educativo sobre sustentabilidade</p>
              </div>
              <div className="text-center">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Recycle className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Ação</h3>
                <p className="text-sm text-muted-foreground">Iniciativas práticas para mudança</p>
              </div>
              <div className="text-center">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Globe className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Comunidade</h3>
                <p className="text-sm text-muted-foreground">Rede global de pessoas conscientes</p>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <img
              src="/placeholder-r4ec5.png"
              alt="Pessoas plantando árvores em jardim comunitário"
              className="rounded-lg shadow-lg w-full h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
