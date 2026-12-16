import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Check, LoaderCircle, Paperclip } from "lucide-react";

import { validateReferenceFiles } from "@/lib/form-schemas";

type Success = { id: string; whatsappUrl: string };

export function QuoteForm() {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState<Success | null>(null);
  const minDate = new Date().toISOString().slice(0, 10);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const files = Array.from(form.querySelector<HTMLInputElement>('input[name="references"]')?.files ?? []);
    const fileError = validateReferenceFiles(files);
    if (fileError) { setError(fileError); return; }

    setPending(true);
    setError("");
    setSuccess(null);
    try {
      const response = await fetch("/api/public/orcamento", { method: "POST", body: new FormData(form) });
      const result = await response.json() as { ok: boolean; error?: string; id?: string; whatsappUrl?: string };
      if (!response.ok || !result.ok || !result.id || !result.whatsappUrl) throw new Error(result.error || "Não foi possível enviar.");
      setSuccess({ id: result.id, whatsappUrl: result.whatsappUrl });
      form.reset();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Não foi possível enviar. Tente novamente.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-8" encType="multipart/form-data">
      <fieldset>
        <legend className="field-label">Como você imagina sua tatuagem?</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="cursor-pointer border border-input bg-background p-5 transition-colors has-checked:border-primary has-checked:bg-secondary">
            <input type="radio" name="tattooType" value="autoral" required className="mr-3 accent-primary" />
            <span className="font-display text-2xl">Autoral</span>
            <span className="mt-2 block text-xs leading-5 text-muted-foreground">Uma ideia desenvolvida com desenho exclusivo.</span>
          </label>
          <label className="cursor-pointer border border-input bg-background p-5 transition-colors has-checked:border-primary has-checked:bg-secondary">
            <input type="radio" name="tattooType" value="nao-autoral" required className="mr-3 accent-primary" />
            <span className="font-display text-2xl">Não autoral</span>
            <span className="mt-2 block text-xs leading-5 text-muted-foreground">Uma referência, lettering ou desenho já escolhido.</span>
          </label>
        </div>
      </fieldset>

      <div className="grid gap-5 sm:grid-cols-2">
        <label><span className="field-label">Seu nome *</span><input className="field" name="name" required minLength={2} maxLength={100} autoComplete="name" placeholder="Como podemos chamar você?" /></label>
        <label><span className="field-label">Seu WhatsApp *</span><input className="field" name="whatsapp" required minLength={10} maxLength={20} autoComplete="tel" inputMode="tel" placeholder="(44) 99999-9999" /></label>
      </div>

      <label className="block"><span className="field-label">Conte sua ideia *</span><textarea className="field min-h-36 resize-y" name="idea" required minLength={10} maxLength={1500} placeholder="Descreva o desenho, o estilo e o que ele significa para você." /></label>

      <div className="grid gap-5 sm:grid-cols-2">
        <label><span className="field-label">Local do corpo *</span><input className="field" name="bodyLocation" required maxLength={100} placeholder="Ex.: antebraço" /></label>
        <label><span className="field-label">Tamanho aproximado (cm) *</span><input className="field" name="sizeCm" required inputMode="decimal" pattern="[0-9]{1,3}([.,][0-9]{1,2})?" placeholder="Ex.: 12" /></label>
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        <label><span className="field-label">Data preferida *</span><input className="field" type="date" name="preferredDate" min={minDate} required /></label>
        <label><span className="field-label">Período *</span><select className="field" name="preferredPeriod" required defaultValue=""><option value="" disabled>Selecione</option><option value="manha">Manhã</option><option value="tarde">Tarde</option><option value="noite">Noite</option><option value="flexivel">Flexível</option></select></label>
        <label><span className="field-label">Primeira tatuagem? *</span><select className="field" name="firstTattoo" required defaultValue=""><option value="" disabled>Selecione</option><option value="sim">Sim</option><option value="nao">Não</option></select></label>
      </div>

      <label className="block border border-dashed border-input p-5">
        <span className="flex items-center gap-2 text-sm font-medium"><Paperclip className="size-4 text-primary" /> Referências (opcional)</span>
        <span className="mt-2 block text-xs leading-5 text-muted-foreground">Até 5 imagens JPG, PNG ou WebP, com 5 MB cada. Elas ficam em uma área privada.</span>
        <input className="mt-4 block w-full text-sm text-muted-foreground file:mr-4 file:border file:border-border file:bg-secondary file:px-4 file:py-2 file:text-xs file:text-foreground" type="file" name="references" accept="image/jpeg,image/png,image/webp" multiple />
      </label>

      <div className="absolute -left-[10000px] opacity-0" aria-hidden="true"><label>Não preencha<input name="trap" tabIndex={-1} autoComplete="off" /></label></div>

      <label className="flex items-start gap-3 text-xs leading-5 text-muted-foreground">
        <input type="checkbox" name="consent" required className="mt-1 size-4 shrink-0 accent-primary" />
        <span>Li a <Link to="/privacidade" className="text-foreground underline underline-offset-4">política de privacidade</Link> e autorizo o uso dos dados e das referências para responder a este pedido. *</span>
      </label>

      <div className="border-l-2 border-primary pl-4 text-xs leading-5 text-muted-foreground">A data e o período são preferências. O Yuji confirma a disponibilidade e o valor pelo WhatsApp; o envio não confirma uma sessão.</div>

      {error && <p role="alert" className="border border-destructive bg-card p-4 text-sm text-foreground">{error}</p>}
      {success && (
        <div role="status" className="border border-primary bg-card p-5">
          <p className="flex items-center gap-2 font-medium"><Check className="size-5 text-primary" /> Pedido salvo com sucesso.</p>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">O responsável pelo site recebeu um aviso. Para agilizar a conversa, você também pode enviar o resumo ao Yuji.</p>
          <a href={success.whatsappUrl} target="_blank" rel="noreferrer" className="button-primary mt-4">Enviar resumo no WhatsApp <ArrowUpRight className="size-4" /></a>
        </div>
      )}

      <button type="submit" disabled={pending} className="button-primary w-full sm:w-auto">
        {pending ? <><LoaderCircle className="size-4 animate-spin" /> Salvando pedido...</> : <>Solicitar orçamento <ArrowUpRight className="size-4" /></>}
      </button>
    </form>
  );
}
