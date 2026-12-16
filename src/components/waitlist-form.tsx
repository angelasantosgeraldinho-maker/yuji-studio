import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Check, LoaderCircle } from "lucide-react";

type Success = { whatsappUrl: string };

export function WaitlistForm() {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState<Success | null>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setPending(true);
    setError("");
    setSuccess(null);
    try {
      const response = await fetch("/api/public/camisetas", { method: "POST", body: new FormData(form) });
      const result = await response.json() as { ok: boolean; error?: string; whatsappUrl?: string };
      if (!response.ok || !result.ok || !result.whatsappUrl) throw new Error(result.error || "Não foi possível entrar na lista.");
      setSuccess({ whatsappUrl: result.whatsappUrl });
      form.reset();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Não foi possível enviar. Tente novamente.");
    } finally { setPending(false); }
  }

  return (
    <form onSubmit={submit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label><span className="field-label">Seu nome *</span><input className="field" name="name" required minLength={2} maxLength={100} autoComplete="name" placeholder="Seu nome" /></label>
        <label><span className="field-label">Seu WhatsApp *</span><input className="field" name="whatsapp" required minLength={10} maxLength={20} autoComplete="tel" inputMode="tel" placeholder="(44) 99999-9999" /></label>
      </div>
      <label className="block"><span className="field-label">Tamanho habitual (opcional)</span><select className="field" name="size" defaultValue=""><option value="">Prefiro informar depois</option><option value="PP">PP</option><option value="P">P</option><option value="M">M</option><option value="G">G</option><option value="GG">GG</option><option value="XG">XG</option></select></label>
      <div className="absolute -left-[10000px] opacity-0" aria-hidden="true"><label>Não preencha<input name="trap" tabIndex={-1} autoComplete="off" /></label></div>
      <label className="flex items-start gap-3 text-xs leading-5 text-muted-foreground"><input type="checkbox" name="consent" required className="mt-1 size-4 shrink-0 accent-primary" /><span>Li a <Link to="/privacidade" className="text-foreground underline underline-offset-4">política de privacidade</Link> e autorizo o contato sobre o lançamento. *</span></label>
      {error && <p role="alert" className="border border-destructive bg-card p-4 text-sm">{error}</p>}
      {success && <div role="status" className="border border-primary bg-card p-5"><p className="flex items-center gap-2 font-medium"><Check className="size-5 text-primary" /> Você entrou na lista de interesse.</p><p className="mt-2 text-sm text-muted-foreground">Se quiser, apresente-se também no WhatsApp.</p><a href={success.whatsappUrl} target="_blank" rel="noreferrer" className="button-outline mt-4">Abrir WhatsApp <ArrowUpRight className="size-4" /></a></div>}
      <button type="submit" disabled={pending} className="button-primary w-full">{pending ? <><LoaderCircle className="size-4 animate-spin" /> Salvando...</> : <>Quero saber do lançamento <ArrowUpRight className="size-4" /></>}</button>
      <p className="text-center text-[0.68rem] leading-5 text-muted-foreground">Sem cadastro de pagamento. As camisetas ainda não estão à venda.</p>
    </form>
  );
}
