import { createFileRoute } from "@tanstack/react-router";

import { quoteSchema, validateReferenceFiles } from "@/lib/form-schemas";
import { whatsappLink } from "@/lib/site-data";

const extensions: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };

export const Route = createFileRoute("/api/public/orcamento")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const url = new URL(request.url);
        if (request.headers.get("origin") !== url.origin) return Response.json({ ok: false, error: "Origem não autorizada." }, { status: 403 });

        let form: FormData;
        try { form = await request.formData(); }
        catch { return Response.json({ ok: false, error: "Não foi possível ler o formulário." }, { status: 400 }); }

        const values = Object.fromEntries(Array.from(form.entries()).filter(([key]) => key !== "references"));
        const parsed = quoteSchema.safeParse(values);
        if (!parsed.success) return Response.json({ ok: false, error: "Revise os campos, o tamanho, a data e o consentimento." }, { status: 400 });

        const files = form.getAll("references").filter((entry): entry is File => entry instanceof File && entry.size > 0);
        const fileError = validateReferenceFiles(files);
        if (fileError) return Response.json({ ok: false, error: fileError }, { status: 400 });

        const id = crypto.randomUUID();
        const data = parsed.data;
        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        const paths: string[] = [];

        for (const [index, file] of files.entries()) {
          const path = `${id}/${index + 1}.${extensions[file.type]}`;
          const { error } = await supabaseAdmin.storage.from("tattoo-references").upload(path, file, { contentType: file.type, upsert: false });
          if (error) {
            if (paths.length) await supabaseAdmin.storage.from("tattoo-references").remove(paths);
            console.error("Falha ao guardar referência", error.message);
            return Response.json({ ok: false, error: "Não foi possível guardar as referências. Tente novamente." }, { status: 500 });
          }
          paths.push(path);
        }

        const { error } = await supabaseAdmin.from("tattoo_quote_requests").insert({
          id,
          name: data.name,
          whatsapp: data.whatsapp,
          tattoo_type: data.tattooType,
          idea: data.idea,
          body_location: data.bodyLocation,
          size_cm: data.sizeCm,
          preferred_date: data.preferredDate,
          preferred_period: data.preferredPeriod,
          first_tattoo: data.firstTattoo === "sim",
          reference_paths: paths,
          consent: true,
        });
        if (error) {
          if (paths.length) await supabaseAdmin.storage.from("tattoo-references").remove(paths);
          console.error("Falha ao salvar orçamento", error.message);
          return Response.json({ ok: false, error: "Não foi possível salvar agora. Tente pelo WhatsApp." }, { status: 500 });
        }

        if (!data.trap) {
          const { notifyOwner } = await import("@lovable.dev/email-js");
          await notifyOwner(
            { subject: "Novo pedido de orçamento — Yuji Studio", text: `Nome: ${data.name}\nWhatsApp: ${data.whatsapp}\nTipo: ${data.tattooType}\nLocal: ${data.bodyLocation}\nTamanho: ${data.sizeCm} cm\nData preferida: ${data.preferredDate}\nPeríodo: ${data.preferredPeriod}\nPrimeira tatuagem: ${data.firstTattoo}\nReferências: ${paths.length}\n\nIdeia:\n${data.idea}\n\nPedido: ${id}` },
            { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `orcamento-${id}` },
          );
        }

        const typeLabel = data.tattooType === "autoral" ? "Tatuagem autoral" : "Tatuagem não autoral";
        const periodLabel = { manha: "Manhã", tarde: "Tarde", noite: "Noite", flexivel: "Flexível" }[data.preferredPeriod];
        const message = `Olá, Yuji! Acabei de pedir um orçamento pelo site.\n\nNome: ${data.name}\nTipo: ${typeLabel}\nLocal: ${data.bodyLocation}\nTamanho: ${data.sizeCm} cm\nData preferida: ${data.preferredDate}\nPeríodo: ${periodLabel}\n\nIdeia: ${data.idea}\n\nCódigo: ${id.slice(0, 8)}`;
        return Response.json({ ok: true, id, whatsappUrl: whatsappLink(message) });
      },
    },
  },
});
