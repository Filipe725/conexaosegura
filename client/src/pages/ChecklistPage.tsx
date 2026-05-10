import { Heart } from "lucide-react";
import { SignalChecklist } from "@/components/SignalChecklist";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";

/**
 * Design Philosophy: Warm, Acolhedor, Empático
 * - Página dedicada ao checklist interativo
 * - Foco em observação e autoavaliação
 * - Sem julgamento, apenas apoio
 * - Totalmente responsiva para mobile, tablet e desktop
 */

export default function ChecklistPage() {
  const [, navigate] = useLocation();

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
        <div className="container flex items-center justify-between h-14 sm:h-16">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-1 sm:gap-2 hover:opacity-80 transition"
          >
            <Heart className="w-5 sm:w-6 h-5 sm:h-6 text-primary flex-shrink-0" />
            <span className="text-base sm:text-lg font-serif font-bold text-foreground truncate">Conexão Segura</span>
          </button>
          <Button
            variant="outline"
            onClick={() => navigate("/")}
            size="sm"
            className="text-xs sm:text-sm"
          >
            ← Voltar
          </Button>
        </div>
      </nav>

      {/* Main Content */}
      <div className="container py-8 sm:py-12 md:py-16">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-8 sm:mb-12 space-y-3 sm:space-y-4">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground">
              Checklist de Observação
            </h1>
            <p className="text-sm sm:text-base md:text-lg text-foreground/70">
              Uma ferramenta prática e acolhedora para ajudá-lo a observar e compreender melhor o comportamento do seu filho adolescente.
            </p>
            <div className="p-3 sm:p-4 bg-secondary/10 border border-secondary/30 rounded-lg">
              <p className="text-xs sm:text-sm text-foreground/70">
                <strong>Importante:</strong> Este checklist é apenas uma ferramenta de observação. Nem todos os sinais indicam necessariamente o uso de drogas. Mudanças na adolescência são normais. Use este checklist como um ponto de partida para entender melhor seu filho e, se necessário, iniciar uma conversa acolhedora.
              </p>
            </div>
          </div>

          {/* Checklist Component */}
          <SignalChecklist />

          {/* Footer Info */}
          <div className="mt-8 sm:mt-12 p-4 sm:p-6 bg-primary/5 border border-primary/20 rounded-lg sm:rounded-xl">
            <h3 className="text-base sm:text-lg font-semibold text-foreground mb-2 sm:mb-3">Próximos Passos</h3>
            <p className="text-sm sm:text-base text-foreground/70 mb-3 sm:mb-4">
              Se você identificou sinais que o preocupam, o próximo passo é adquirir o guia completo "Conexão Segura", que inclui:
            </p>
            <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm text-foreground/70">
              <li>✓ <strong>Roteiro Estratégico de Perguntas</strong> - Conversas que abrem portas, não fecham</li>
              <li>✓ <strong>Método "Diálogo Sem Barreiras"</strong> - Abordagem empática e eficaz</li>
              <li>✓ <strong>Guia Completo em PDF</strong> - Para consultar sempre que precisar</li>
              <li>✓ <strong>Bônus Exclusivos</strong> - Webinar e mini-guia de resiliência</li>
            </ul>
            <Button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              size="sm"
              className="mt-4 sm:mt-6 w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
            >
              Garantir Meu Guia Agora
            </Button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-border py-6 sm:py-8 bg-background mt-8 sm:mt-12">
        <div className="container">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <div className="flex items-center gap-2 justify-center sm:justify-start">
              <Heart className="w-5 h-5 text-primary flex-shrink-0" />
              <span className="font-serif font-bold text-foreground text-sm sm:text-base">Conexão Segura</span>
            </div>
            <p className="text-xs sm:text-sm text-foreground/60">
              © 2026 Conexão Segura. Todos os direitos reservados.
            </p>
            <div className="flex gap-4 sm:gap-6 text-xs sm:text-sm text-foreground/60">
              <a href="#" className="hover:text-foreground transition">
                Privacidade
              </a>
              <a href="#" className="hover:text-foreground transition">
                Termos
              </a>
              <a href="#" className="hover:text-foreground transition">
                Contato
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
