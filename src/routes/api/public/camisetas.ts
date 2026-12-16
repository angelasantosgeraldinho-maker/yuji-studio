import { createFileRoute } from "@tanstack/react-router";

import { waitlistSchema } from "@/lib/form-schemas";
import { whatsappLink } from "@/lib/site-data";

export const Route = createFileRoute("/api/public/camisetas")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const url = new URL(request.url);
        if (request.headers.get("origin") !== url.origin) return Response.json({ ok: false, error: "Origem não autorizada." }, { status: 403 });

        let values: Record<string, unknown>;
        try {
          const form = await request.formData();
          values = Object.fromEntries(form.entries());
        } catch {
          return Response.json({ ok: false, error: "Não foi possível ler o formulário." }, { status: 400 });
        }
        const parsed = waitlistSchema.safeParse(values);
        if (!parsed.success) return Response.json({ ok: false, error: "Revise os campos e aceite a política de privacidade." }, { status: 400 });

        const id = crypto.randomUUID();
        const { name, whatsapp, size, trap } = parsed.data;
        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        const { error } = await supabaseAdmin.from("shirt_waitlist_submissions").insert({
          id, name, whatsapp, preferred_style: "lancamento", size: size || null, consent: true,
        });
        if (error) {
          console.error("Falha ao salvar interesse nas camisetas", error.message);
          return Response.json({ ok: false, error: "Não foi possível salvar agora. Tente pelo WhatsApp." }, { status: 500 });
        }

        if (!trap) {
          const { notifyOwner } = await import("@lovable.dev/email-js");
          await notifyOwner(
            { subject: "Novo interesse nas camisetas — Yuji Studio", text: `Nome: ${name}\nWhatsApp: ${whatsapp}\nTamanho: ${size || "Não informado"}\nPedido: ${id}` },
            { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `camiseta-${id}` },
          );
        }

        const message = `Olá, Yuji! Quero entrar na lista de interesse das camisetas em lançamento.\n\nNome: ${name}\nTamanho: ${size || "Ainda não sei"}\nCódigo: ${id.slice(0, 8)}`;
        return Response.json({ ok: true, id, whatsappUrl: whatsappLink(message) });
      },
    },
  },
});
