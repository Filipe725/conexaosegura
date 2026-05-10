import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, Heart, MessageCircle, Shield, Sparkles, Users } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";

/**
 * Design Philosophy: Warm, Acolhedor, Empático
 * - Light theme with warm neutrals (creams, soft blues, sage greens)
 * - Typography: Bold serif headers with warm sans-serif body
 * - Spacing: Generous whitespace for emotional breathing room
 * - Depth: Subtle shadows and gradients for resonance
 * - Motion: Gentle transitions and entrance animations
 */

export default function Home() {
  const [expandedSignal, setExpandedSignal] = useState<string | null>(null);

  const signals = [
    {
      id: "mood",
      title: "Mudanças de Humor",
      description: "Irritabilidade, tristeza ou apatia mais intensa que o normal",
      details: "Alterações bruscas de humor, especialmente isolamento emocional ou agressividade desproporcional.",
    },
    {
      id: "sleep",
      title: "Alterações no Sono",
      description: "Dificuldade para dormir ou mudanças nos padrões de sono",
      details: "Insônia, sonolência excessiva ou inversão do ciclo de sono podem indicar estresse ou uso de substâncias.",
    },
    {
      id: "social",
      title: "Afastamento Social",
      description: "Isolamento de amigos, família ou atividades que costumava gostar",
      details: "Perda de interesse em hobbies, rejeição de convites familiares ou mudança no círculo de amizades.",
    },
    {
      id: "appetite",
      title: "Mudanças no Apetite",
      description: "Aumento ou redução significativa no consumo de alimentos",
      details: "Perda ou ganho de peso rápido, falta de interesse em refeições compartilhadas.",
    },
    {
      id: "appearance",
      title: "Negligência com Higiene",
      description: "Falta de cuidado com aparência ou higiene pessoal",
      details: "Roupas sujas, falta de banho, descuido com a apresentação pessoal.",
    },
    {
      id: "academic",
      title: "Queda no Desempenho",
      description: "Piora nas notas ou falta de interesse nos estudos",
      details: "Ausências na escola, tarefas não realizadas, desinteresse geral.",
    },
  ];

  const benefits = [
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Identificação Precoce",
      description: "Reconheça os sinais sutis antes que se tornem óbvios",
    },
    {
      icon: <MessageCircle className="w-8 h-8" />,
      title: "Comunicação Eficaz",
      description: "Domine técnicas de diálogo que abrem portas, não fecham",
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Fortalecimento dos Laços",
      description: "Transforme preocupação em oportunidade de conexão",
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: "Paz de Espírito",
      description: "Sinta-se preparado e seguro para proteger seu filho",
    },
  ];

  const testimonials = [
    {
      name: "Ana Lúcia",
      relation: "Mãe de Pedro (15 anos)",
      text: "Eu estava perdida, meu filho se fechou completamente. O roteiro de perguntas do 'Conexão Segura' me deu a coragem e as palavras certas. Hoje, estamos mais próximos do que nunca.",
    },
    {
      name: "Carlos Eduardo",
      relation: "Pai de Sofia (16 anos)",
      text: "Eu tinha medo de abordar o assunto drogas e estragar tudo. Este guia me ensinou a observar e a dialogar com amor. Sinto uma paz que não sentia há muito tempo.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
        <div className="container flex items-center justify-between h-14 sm:h-16">
          <div className="flex items-center gap-1 sm:gap-2">
            <Heart className="w-5 sm:w-6 h-5 sm:h-6 text-primary flex-shrink-0" />
            <span className="text-base sm:text-lg font-serif font-bold text-foreground truncate">Conexão Segura</span>
          </div>
          <div className="hidden md:flex items-center gap-6 lg:gap-8">
            <a href="#beneficios" className="text-sm text-foreground/70 hover:text-foreground transition">
              Benefícios
            </a>
            <a href="#sinais" className="text-sm text-foreground/70 hover:text-foreground transition">
              Sinais
            </a>
            <a href="#depoimentos" className="text-sm text-foreground/70 hover:text-foreground transition">
              Depoimentos
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-8 sm:pt-12 md:pt-16 lg:pt-20 pb-12 sm:pb-16 md:pb-24">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-4 sm:space-y-6 md:space-y-8">
              <div className="space-y-3 sm:space-y-4">
                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-serif font-bold text-foreground leading-tight">
                  Mãe/Pai, Você Sente que Algo Está Diferente?
                </h1>
                <p className="text-base sm:text-lg md:text-lg lg:text-xl text-foreground/80 leading-relaxed">
                  Descubra os sinais ocultos e proteja seu filho adolescente antes que seja tarde demais. Um guia prático, acolhedor e baseado em diálogo.
                </p>
              </div>

              <div className="space-y-2 sm:space-y-3">
                <p className="text-xs sm:text-sm font-semibold text-primary uppercase tracking-wide">O que você vai receber</p>
                <ul className="space-y-1.5 sm:space-y-2">
                  {[
                    "Guia Completo em PDF com método 'Diálogo Sem Barreiras'",
                    "Roteiro Estratégico de Perguntas para Conversas Eficazes",
                    "Checklist de Sinais Comportamentais e Físicos",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2 sm:gap-3">
                      <CheckCircle2 className="w-4 sm:w-5 h-4 sm:h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm sm:text-base text-foreground/80">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-3 sm:gap-4 pt-3 sm:pt-4">
                <Button size="sm" className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
                  Garantir Meu Guia Agora
                </Button>
                <Button size="sm" variant="outline" className="w-full sm:w-auto border-primary/30 text-foreground">
                  Saber Mais
                </Button>
              </div>

              <div className="pt-3 sm:pt-4 border-t border-border">
                <p className="text-xs sm:text-sm text-foreground/60">
                  ✓ Garantia incondicional de 7 dias | ✓ Acesso imediato e vitalício
                </p>
              </div>
            </div>

            {/* Right Image */}
            <div className="relative h-64 sm:h-80 md:h-96 lg:h-full min-h-64 rounded-lg sm:rounded-2xl overflow-hidden shadow-lg sm:shadow-2xl">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663339653829/CC9y7SLgLpeBdfemeHeVri/hero-conexao-segura-Bmm8rCA3oVC8perp9JwG7e.webp"
                alt="Pai e filho em conversa acolhedora"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Pain Points Section */}
      <section className="py-12 sm:py-16 md:py-24 bg-secondary/10">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-foreground mb-3 sm:mb-4">
              A Preocupação que Tira Seu Sono
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-foreground/70">
              A preocupação silenciosa que tira seu sono. O medo de que seu filho esteja em um caminho perigoso. A sensação de que ele está se afastando e você não sabe como alcançá-lo.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
            {[
              {
                icon: <Heart className="w-6 h-6" />,
                title: "Medo e Insegurança",
                description: "O pavor de descobrir que o filho está usando drogas e a sensação de impotência.",
              },
              {
                icon: <Users className="w-6 h-6" />,
                title: "Sensação de Perda",
                description: "O sentimento de que o filho está se distanciando e você está perdendo-o.",
              },
              {
                icon: <MessageCircle className="w-6 h-6" />,
                title: "Dificuldade de Comunicação",
                description: "O receio de abordar o assunto e gerar um confronto que afaste ainda mais.",
              },
            ].map((item, i) => (
              <Card key={i} className="border-border/50 bg-background hover:shadow-lg transition">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-3">
                    {item.icon}
                  </div>
                  <CardTitle className="text-lg">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-foreground/70">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-8 sm:mt-12 p-4 sm:p-6 bg-primary/5 border border-primary/20 rounded-lg sm:rounded-xl">
            <p className="text-center text-sm sm:text-base text-foreground/80">
              <strong>Você não está sozinho.</strong> Milhares de pais sentem o mesmo. Mas a boa notícia é que existe um caminho para transformar essa incerteza em ação e esperança.
            </p>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-12 sm:py-16 md:py-24">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="relative h-64 sm:h-80 md:h-96 lg:h-full min-h-64 rounded-lg sm:rounded-2xl overflow-hidden shadow-lg sm:shadow-2xl order-2 md:order-1">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663339653829/CC9y7SLgLpeBdfemeHeVri/roteiro-perguntas-UQrQmdPXuTrfLh9wrhTmV3.webp"
                alt="Guia de conversas eficazes"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-4 sm:space-y-6 order-1 md:order-2">
              <div>
                <p className="text-xs sm:text-sm font-semibold text-primary uppercase tracking-wide mb-2">O Método Único</p>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-foreground mb-3 sm:mb-4">
                  Diálogo Sem Barreiras
                </h2>
                <p className="text-sm sm:text-base md:text-lg text-foreground/70">
                  Não se baseia em acusações ou confrontos. É uma abordagem empática e estratégica que permite aos pais observar, compreender e iniciar conversas significativas.
                </p>
              </div>

              <div className="space-y-2 sm:space-y-4">
                {[
                  "Roteiro de perguntas cuidadosamente elaborado",
                  "Transforma ansiedade em ferramenta de conexão",
                  "Revela informações sem levantar defesas",
                  "Cria ambiente de confiança e abertura",
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-2 sm:gap-3">
                    <Sparkles className="w-4 sm:w-5 h-4 sm:h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-sm sm:text-base text-foreground/80">{item}</span>
                  </div>
                ))}
              </div>

              <Button size="sm" className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
                Começar Agora
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="beneficios" className="py-12 sm:py-16 md:py-24 bg-secondary/10">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-foreground mb-3 sm:mb-4">
              O Que Você Vai Ganhar
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-foreground/70">
              Transforme sua preocupação em ação e reconexão com seu filho.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-2 gap-4 sm:gap-6">
            {benefits.map((benefit, i) => (
              <Card key={i} className="border-border/50 bg-background">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-3">
                    {benefit.icon}
                  </div>
                  <CardTitle>{benefit.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-foreground/70">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Signals Section */}
      <section id="sinais" className="py-12 sm:py-16 md:py-24">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-foreground mb-3 sm:mb-4">
              Sinais que Você Deve Conhecer
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-foreground/70">
              Clique em cada sinal para entender melhor e saber como observar sem julgar.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-2 gap-3 sm:gap-4">
            {signals.map((signal) => (
              <Card
                key={signal.id}
                className="border-border/50 bg-background cursor-pointer hover:shadow-lg transition"
                onClick={() => setExpandedSignal(expandedSignal === signal.id ? null : signal.id)}
              >
                <CardHeader>
                  <CardTitle className="text-lg flex items-center justify-between">
                    {signal.title}
                    <span className="text-primary text-xl">{expandedSignal === signal.id ? "−" : "+"}</span>
                  </CardTitle>
                  <CardDescription>{signal.description}</CardDescription>
                </CardHeader>
                {expandedSignal === signal.id && (
                  <CardContent className="pt-0">
                    <p className="text-foreground/70 text-sm">{signal.details}</p>
                  </CardContent>
                )}
              </Card>
            ))}
          </div>

          <div className="mt-12 p-6 bg-accent/10 border border-accent/20 rounded-xl">
            <p className="text-center text-foreground/80 mb-4">
              <strong>Lembre-se:</strong> Nem todos esses sinais indicam necessariamente o uso de drogas. Mudanças na adolescência são normais, mas a observação atenta e o diálogo aberto são essenciais.
            </p>
            <div className="text-center">
              <p className="text-sm text-foreground/70 mb-3">Quer fazer uma observação mais detalhada?</p>
              <Button
                variant="outline"
                onClick={() => window.location.href = '/checklist'}
                className="border-accent text-accent hover:bg-accent/10"
              >
                Usar Checklist Interativo
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="depoimentos" className="py-12 sm:py-16 md:py-24 bg-secondary/10">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-foreground mb-3 sm:mb-4">
              O Que Outros Pais Estão Dizendo
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-2 gap-4 sm:gap-6">
            {testimonials.map((testimonial, i) => (
              <Card key={i} className="border-border/50 bg-background">
                <CardHeader>
                  <div className="flex items-center gap-1 mb-3">
                    {[...Array(5)].map((_, j) => (
                      <span key={j} className="text-yellow-500">★</span>
                    ))}
                  </div>
                  <CardDescription className="text-base text-foreground/80 font-medium">
                    "{testimonial.text}"
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-foreground/60">{testimonial.relation}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Offer Section */}
      <section className="py-12 sm:py-16 md:py-24">
        <div className="container">
          <div className="max-w-2xl mx-auto">
            <Card className="border-primary/30 bg-primary/5">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl sm:text-3xl md:text-4xl font-serif">
                  Guia Prático "Conexão Segura"
                </CardTitle>
                <CardDescription className="text-base sm:text-lg mt-2">
                  Desvendando Sinais, Fortalecendo Laços
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 sm:space-y-6">
                <div className="text-center">
                  <p className="text-sm sm:text-base text-foreground/60 line-through">De R$ 197,00</p>
                  <p className="text-3xl sm:text-4xl font-bold text-primary">R$ 97,00</p>
                  <p className="text-xs sm:text-sm text-foreground/60 mt-2">ou 12x de R$ 9,70</p>
                </div>

                <div className="space-y-2 sm:space-y-3 border-t border-b border-primary/20 py-4 sm:py-6">
                  <p className="text-sm sm:text-base font-semibold text-foreground">O que está incluído:</p>
                  {[
                    "Acesso Imediato e Vitalício ao Guia Completo em PDF",
                    "Roteiro Estratégico de Perguntas para Diálogo",
                    "Checklist de Sinais Comportamentais e Físicos",
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-2 sm:gap-3">
                      <CheckCircle2 className="w-4 sm:w-5 h-4 sm:h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm text-foreground/80">{item}</span>
                    </div>
                  ))}
                </div>

                <div className="bg-secondary/20 p-3 sm:p-4 rounded-lg">
                  <p className="text-xs sm:text-sm font-semibold text-foreground mb-2">🎁 Bônus Exclusivos:</p>
                  <ul className="text-xs sm:text-sm text-foreground/70 space-y-1">
                    <li>• Webinar: "Como Manter a Calma em Conversas Difíceis" (R$ 49,00)</li>
                    <li>• Mini-Guia: "Construindo a Resiliência do Seu Adolescente" (R$ 39,00)</li>
                    <li>• Comunidade Secreta de Apoio para Pais</li>
                  </ul>
                </div>

                <Button size="sm" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-sm sm:text-base h-10 sm:h-12">
                  Proteja o Futuro do Seu Filho HOJE
                </Button>

                <div className="text-center space-y-1 sm:space-y-2">
                  <p className="text-xs sm:text-sm font-semibold text-primary">✓ Garantia Incondicional de 7 Dias</p>
                  <p className="text-xs text-foreground/60">
                    Se não se sentir satisfeito, devolvemos 100% do seu investimento, sem perguntas.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-12 sm:py-16 md:py-24 bg-gradient-to-r from-primary/10 to-secondary/10">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-4 sm:space-y-6">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-foreground">
              Não Deixe a Dúvida Consumir Você
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-foreground/70">
              Aja com amor e inteligência. Cada dia conta na prevenção. Quanto antes você souber, maiores as chances de ajudar seu filho.
            </p>
            <Button size="sm" className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-sm sm:text-base px-6 sm:px-8">
              Adquirir Agora com Bônus Exclusivos
            </Button>
            <p className="text-xs sm:text-sm text-foreground/60">
              O futuro do seu filho agradece. Você merece paz de espírito.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-6 sm:py-8 bg-background">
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
