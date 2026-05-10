import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { AlertCircle, CheckCircle2, RotateCcw } from "lucide-react";
import { useState } from "react";

interface Signal {
  id: string;
  category: string;
  title: string;
  description: string;
  severity: "low" | "medium" | "high";
}

const SIGNALS: Signal[] = [
  {
    id: "mood-irritability",
    category: "Mudanças de Humor",
    title: "Irritabilidade ou agressividade desproporcional",
    description: "Reações exageradas a situações cotidianas",
    severity: "medium",
  },
  {
    id: "mood-withdrawal",
    category: "Mudanças de Humor",
    title: "Isolamento emocional ou apatia",
    description: "Falta de interesse em atividades que costumava gostar",
    severity: "medium",
  },
  {
    id: "sleep-insomnia",
    category: "Alterações no Sono",
    title: "Insônia ou dificuldade para dormir",
    description: "Noites mal dormidas ou sono muito agitado",
    severity: "low",
  },
  {
    id: "sleep-inversion",
    category: "Alterações no Sono",
    title: "Inversão do ciclo de sono",
    description: "Dormindo durante o dia, acordado à noite",
    severity: "medium",
  },
  {
    id: "social-withdrawal",
    category: "Afastamento Social",
    title: "Isolamento de amigos e família",
    description: "Rejeição de convites familiares ou de amigos",
    severity: "high",
  },
  {
    id: "social-friends",
    category: "Afastamento Social",
    title: "Mudança no círculo de amizades",
    description: "Novos amigos que você não conhece bem",
    severity: "medium",
  },
  {
    id: "appetite-loss",
    category: "Mudanças no Apetite",
    title: "Perda de apetite",
    description: "Recusa em comer ou refeições muito pequenas",
    severity: "low",
  },
  {
    id: "appetite-gain",
    category: "Mudanças no Apetite",
    title: "Aumento excessivo de apetite",
    description: "Consumo descontrolado de alimentos",
    severity: "low",
  },
  {
    id: "hygiene-neglect",
    category: "Negligência com Higiene",
    title: "Falta de cuidado com higiene pessoal",
    description: "Roupas sujas, falta de banho, aparência desleixada",
    severity: "medium",
  },
  {
    id: "academic-decline",
    category: "Queda no Desempenho",
    title: "Piora nas notas escolares",
    description: "Notas caindo, tarefas não realizadas",
    severity: "high",
  },
  {
    id: "academic-absence",
    category: "Queda no Desempenho",
    title: "Ausências frequentes na escola",
    description: "Faltas injustificadas ou mentiras sobre ir à escola",
    severity: "high",
  },
];

export function SignalChecklist() {
  const [checkedSignals, setCheckedSignals] = useState<Set<string>>(new Set());

  const toggleSignal = (id: string) => {
    const newChecked = new Set(checkedSignals);
    if (newChecked.has(id)) {
      newChecked.delete(id);
    } else {
      newChecked.add(id);
    }
    setCheckedSignals(newChecked);
  };

  const resetChecklist = () => {
    setCheckedSignals(new Set());
  };

  const totalChecked = checkedSignals.size;
  const highSeverityCount = Array.from(checkedSignals).filter(
    (id) => SIGNALS.find((s) => s.id === id)?.severity === "high"
  ).length;

  const groupedSignals = SIGNALS.reduce(
    (acc, signal) => {
      if (!acc[signal.category]) {
        acc[signal.category] = [];
      }
      acc[signal.category].push(signal);
      return acc;
    },
    {} as Record<string, Signal[]>
  );

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
        <Card className="border-border/50 bg-background">
          <CardHeader className="pb-2 sm:pb-3">
            <CardTitle className="text-xs sm:text-sm font-medium text-foreground/70">Sinais Observados</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl sm:text-3xl font-bold text-primary">{totalChecked}</p>
            <p className="text-xs text-foreground/60 mt-1">de {SIGNALS.length} sinais</p>
          </CardContent>
        </Card>

        <Card className={`border-border/50 ${highSeverityCount > 0 ? "bg-red-50 border-red-200" : "bg-background"}`}>
          <CardHeader className="pb-2 sm:pb-3">
            <CardTitle className="text-xs sm:text-sm font-medium text-foreground/70">Sinais de Atenção</CardTitle>
          </CardHeader>
          <CardContent>
            <p className={`text-2xl sm:text-3xl font-bold ${highSeverityCount > 0 ? "text-red-600" : "text-foreground/40"}`}>
              {highSeverityCount}
            </p>
            <p className="text-xs text-foreground/60 mt-1">sinais de alta importância</p>
          </CardContent>
        </Card>

        <Card className="border-border/50 bg-background">
          <CardHeader className="pb-2 sm:pb-3">
            <CardTitle className="text-xs sm:text-sm font-medium text-foreground/70">Próximo Passo</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs sm:text-sm text-foreground/70">
              {totalChecked === 0
                ? "Comece observando..."
                : highSeverityCount > 0
                  ? "Considere conversar"
                  : "Mantenha atenção"}
            </p>
          </CardContent>
        </Card>
      </div>

      <Card className="border-border/50 bg-background">
        <CardHeader className="pb-3 sm:pb-6">
          <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
            <AlertCircle className="w-4 sm:w-5 h-4 sm:h-5 text-primary flex-shrink-0" />
            Checklist de Sinais
          </CardTitle>
          <CardDescription className="text-xs sm:text-sm">
            Marque os sinais que você tem observado em seu filho. Lembre-se: nem todos indicam necessariamente o uso de drogas.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 sm:space-y-6">
          {Object.entries(groupedSignals).map(([category, signals]) => (
            <div key={category} className="space-y-2 sm:space-y-3">
              <h4 className="font-semibold text-foreground text-xs sm:text-sm uppercase tracking-wide">{category}</h4>
              <div className="space-y-1.5 sm:space-y-2 pl-2 sm:pl-4">
                {signals.map((signal) => (
                  <div key={signal.id} className="flex items-start space-x-2 sm:space-x-3">
                    <Checkbox
                      id={signal.id}
                      checked={checkedSignals.has(signal.id)}
                      onCheckedChange={() => toggleSignal(signal.id)}
                      className="mt-1 flex-shrink-0"
                    />
                    <label
                      htmlFor={signal.id}
                      className="flex-1 cursor-pointer"
                    >
                      <div className="font-medium text-foreground text-xs sm:text-sm">{signal.title}</div>
                      <div className="text-xs text-foreground/60">{signal.description}</div>
                      {signal.severity === "high" && (
                        <div className="text-xs text-red-600 mt-0.5 sm:mt-1">⚠️ Requer atenção especial</div>
                      )}
                    </label>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {totalChecked > 0 && (
        <Card className="border-primary/30 bg-primary/5">
          <CardHeader className="pb-3 sm:pb-6">
            <CardTitle className="text-base sm:text-lg flex items-center gap-2">
              <CheckCircle2 className="w-4 sm:w-5 h-4 sm:h-5 text-primary flex-shrink-0" />
              Resultado da Observação
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 sm:space-y-4">
            <div>
              <p className="text-xs sm:text-sm text-foreground/70 mb-2">
                Você identificou <strong>{totalChecked} sinal(is)</strong> que o preocupa. Isso é um passo importante para a prevenção.
              </p>
              {highSeverityCount > 0 && (
                <p className="text-xs sm:text-sm text-red-600 font-medium">
                  Você marcou {highSeverityCount} sinal(is) que requerem atenção especial. Considere iniciar uma conversa acolhedora com seu filho.
                </p>
              )}
            </div>
            <div className="bg-background p-3 sm:p-4 rounded-lg space-y-2">
              <p className="text-xs sm:text-sm font-semibold text-foreground">Próximos passos:</p>
              <ul className="text-xs sm:text-sm text-foreground/70 space-y-1">
                <li>✓ Escolha um momento calmo para conversar</li>
                <li>✓ Use o roteiro de perguntas do guia</li>
                <li>✓ Escute mais do que fale</li>
                <li>✓ Mostre que você se importa, não que está investigando</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
        <Button
          variant="outline"
          onClick={resetChecklist}
          size="sm"
          className="w-full sm:w-auto flex items-center justify-center gap-2"
        >
          <RotateCcw className="w-4 h-4" />
          Limpar Checklist
        </Button>
        <Button size="sm" className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground">
          Obter o Guia Completo com Roteiro de Perguntas
        </Button>
      </div>
    </div>
  );
}
