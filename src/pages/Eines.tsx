import { useState, type ReactNode } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { ArrowLeft, CheckCircle2, Languages, Loader2, Copy, Map, Gamepad2 } from "lucide-react";
import { LANGUAGES, useLanguages, type LangCode } from "@/hooks/useLanguage";

const TRANSLATE_LANGS = [
  ...Object.entries(LANGUAGES).map(([code, { name }]) => ({ code, label: name })),
  { code: "de", label: "Alemany" },
];

async function callAI(action: "spellcheck" | "translate", text: string, targetLang?: string) {
  const { data, error } = await supabase.functions.invoke("ai-text-tools", {
    body: { action, text, targetLang },
  });
  if (error) throw new Error(error.message);
  if ((data as any)?.error) throw new Error((data as any).error);
  return (data as { result: string }).result;
}

function ResultBox({ value }: { value: string }) {
  if (!value) return null;
  return (
    <div className="mt-4 rounded-md border bg-muted/40 p-4">
      <div className="flex items-start justify-between gap-2">
        <p className="whitespace-pre-wrap text-sm leading-relaxed">{value}</p>
        <Button
          size="sm"
          variant="ghost"
          onClick={() => {
            navigator.clipboard.writeText(value);
            toast.success("Copiat!");
          }}
        >
          <Copy className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}

function SpellChecker() {
  const { targetLang } = useLanguages();
  const [language, setLanguage] = useState<LangCode>(
    Object.prototype.hasOwnProperty.call(LANGUAGES, targetLang) ? targetLang : "ca"
  );
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const run = async () => {
    if (!input.trim()) return;
    setLoading(true);
    setOutput("");
    try {
      const r = await callAI("spellcheck", input.trim(), language);
      setOutput(r);
    } catch (e: any) {
      toast.error(e.message ?? "Error en la correcció");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CheckCircle2 className="h-5 w-5 text-primary" />
          Corrector ortogràfic
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <Textarea
          placeholder="Escriu o enganxa aquí el text que vulguis corregir…"
          dir="auto"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          rows={6}
        />
        <div className="flex flex-wrap items-center gap-2">
          <label htmlFor="spellcheck-lang" className="text-sm text-muted-foreground">
            Llengua del text:
          </label>
          <select
            id="spellcheck-lang"
            value={language}
            disabled={loading}
            onChange={(e) => {
              setLanguage(e.target.value as LangCode);
              setOutput("");
            }}
            className="max-w-full rounded-md border bg-background px-3 py-2 text-sm"
          >
            {Object.entries(LANGUAGES).map(([code, { name }]) => (
              <option key={code} value={code}>{name}</option>
            ))}
          </select>
          <Button onClick={run} disabled={loading || !input.trim()} className="w-full sm:w-auto">
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Corregir"}
          </Button>
        </div>
        <ResultBox value={output} />
      </CardContent>
    </Card>
  );
}

function Translator() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [target, setTarget] = useState("es");
  const [loading, setLoading] = useState(false);

  const run = async () => {
    if (!input.trim()) return;
    setLoading(true);
    setOutput("");
    try {
      const r = await callAI("translate", input.trim(), target);
      setOutput(r);
    } catch (e: any) {
      toast.error(e.message ?? "Error en la traducció");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Languages className="h-5 w-5 text-primary" />
          Traductor
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <Textarea
          placeholder="Escriu o enganxa el text que vulguis traduir…"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          rows={6}
        />
        <div className="flex flex-wrap items-center gap-2">
          <label htmlFor="target-lang" className="text-sm text-muted-foreground">
            Traduir al:
          </label>
          <select
            id="target-lang"
            value={target}
            onChange={(e) => setTarget(e.target.value)}
            className="rounded-md border bg-background px-3 py-2 text-sm"
          >
            {TRANSLATE_LANGS.map((l) => (
              <option key={l.code} value={l.code}>{l.label}</option>
            ))}
          </select>
          <Button onClick={run} disabled={loading || !input.trim()}>
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Traduir"}
          </Button>
        </div>
        <ResultBox value={output} />
      </CardContent>
    </Card>
  );
}

function VerbMapsCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Map className="h-5 w-5 text-primary" />
          Mapes conceptuals dels temps verbals
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="text-sm text-muted-foreground">
          Explora els temps verbals (present, passat i futur) amb colors per famílies de verbs.
        </p>
        <Button asChild className="w-full sm:w-auto">
          <Link to="/mapes-verbs">Anar als mapes de verbs</Link>
        </Button>
      </CardContent>
    </Card>
  );
}

function JocsCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Gamepad2 className="h-5 w-5 text-primary" />
          Jocs
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="text-sm text-muted-foreground">
          Practica català amb el penjat i altres jocs que afegirem properament.
        </p>
        <Button asChild className="w-full sm:w-auto">
          <Link to="/jocs">Anar a la pàgina de jocs</Link>
        </Button>
      </CardContent>
    </Card>
  );
}

type Tool = "corrector" | "traductor" | "mapes" | "jocs";

const tools: { id: Tool; label: string; icon: ReactNode }[] = [
  { id: "corrector", label: "Corrector ortogràfic", icon: <CheckCircle2 className="h-4 w-4" /> },
  { id: "traductor", label: "Traductor", icon: <Languages className="h-4 w-4" /> },
  { id: "mapes", label: "Mapes conceptuals dels temps verbals", icon: <Map className="h-4 w-4" /> },
  { id: "jocs", label: "Jocs", icon: <Gamepad2 className="h-4 w-4" /> },
];

export default function Eines() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = (searchParams.get("tab") ?? "corrector") as Tool;
  const [activeTab, setActiveTab] = useState<Tool>(
    tools.some((t) => t.id === initialTab) ? initialTab : "corrector"
  );

  const handleTabChange = (value: string) => {
    const tab = value as Tool;
    setActiveTab(tab);
    setSearchParams({ tab }, { replace: true });
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto max-w-4xl px-4 py-8">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-3xl font-bold">Eines de llengua</h1>
          <Button variant="ghost" asChild>
            <Link to="/"><ArrowLeft className="mr-2 h-4 w-4" />Tornar</Link>
          </Button>
        </div>
        <p className="mb-6 text-muted-foreground">
          Selecciona una eina per practicar i millorar la llengua que aprens.
        </p>

        <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full">
          <TabsList className="mb-6 flex h-auto w-full flex-wrap justify-start gap-1 bg-muted p-1.5">
            {tools.map((tool) => (
              <TabsTrigger
                key={tool.id}
                value={tool.id}
                title={tool.label}
                className="flex items-center gap-2 whitespace-normal rounded-lg px-3 py-2 text-center text-sm font-bold leading-tight transition-all hover:bg-accent/60 hover:text-foreground data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-sm"
              >
                {tool.icon}
                {tool.label}
              </TabsTrigger>
            ))}
          </TabsList>
          <TabsContent value="corrector" className="animate-reveal-up">
            <SpellChecker />
          </TabsContent>
          <TabsContent value="traductor" className="animate-reveal-up">
            <Translator />
          </TabsContent>
          <TabsContent value="mapes" className="animate-reveal-up">
            <VerbMapsCard />
          </TabsContent>
          <TabsContent value="jocs" className="animate-reveal-up">
            <JocsCard />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
