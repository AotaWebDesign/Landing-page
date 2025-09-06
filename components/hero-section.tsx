import { Button } from "@/components/ui/button"
import { ArrowRight, Play } from "lucide-react"

export function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-[20s] hover:scale-105"
        style={{
          backgroundImage: `url('/beautiful-green-forest-with-sunlight-filtering-thr.jpg')`,
        }}
      >
        <div className="absolute inset-0 bg-black/80"></div>
      </div>

      {/* Floating Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-2 h-2 bg-accent rounded-full animate-pulse opacity-60"></div>
        <div className="absolute top-40 right-20 w-3 h-3 bg-primary rounded-full animate-bounce opacity-40 animation-delay-1000"></div>
        <div className="absolute bottom-32 left-1/4 w-1 h-1 bg-accent rounded-full animate-ping opacity-50 animation-delay-2000"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in">
        <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance animate-slide-up">
          Junte-se a Nós na Construção de um{" "}
          <span className="text-yellow-300 hover:text-yellow-200 transition-colors duration-300">
            Futuro Sustentável
          </span>
        </h1>
        <p className="text-xl md:text-2xl mb-8 text-pretty leading-relaxed animate-slide-up animation-delay-500 text-white">
          Descubra iniciativas e recursos que capacitam a mudança para um mundo mais verde e consciente
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slide-up animation-delay-1000">
          <Button
            size="lg"
            className="bg-accent text-accent-foreground hover:bg-accent/90 text-lg px-8 py-3 transform hover:scale-105 transition-all duration-300 hover:shadow-xl group"
          >
            Participe Agora
            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="border-2 border-white text-white hover:bg-white hover:text-primary text-lg px-8 py-3 transform hover:scale-105 transition-all duration-300 group bg-black/20 backdrop-blur-sm"
          >
            <Play className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
            Assista ao Vídeo
          </Button>
        </div>
      </div>
    </section>
  )
}
