import { z } from "zod";

const whatsapp = z.string().trim().regex(/^[0-9()\s+\-]{10,20}$/, "Informe um WhatsApp válido.");
const consent = z.literal("on", "Confirme que você leu a política de privacidade.");

export const waitlistSchema = z.object({
  name: z.string().trim().min(2).max(100),
  whatsapp,
  size: z.string().trim().max(10).optional(),
  consent,
  trap: z.string().max(0).optional().or(z.literal("")),
});

const today = () => new Date().toISOString().slice(0, 10);

export const quoteSchema = z.object({
  name: z.string().trim().min(2).max(100),
  whatsapp,
  tattooType: z.enum(["autoral", "nao-autoral"]),
  idea: z.string().trim().min(10).max(1500),
  bodyLocation: z.string().trim().min(2).max(100),
  sizeCm: z.string().regex(/^\d{1,3}([.,]\d{1,2})?$/, "Informe o tamanho em centímetros.").transform((value) => Number(value.replace(",", "."))).pipe(z.number().min(1).max(200)),
  preferredDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine((value) => value >= today(), "Escolha uma data de hoje em diante."),
  preferredPeriod: z.enum(["manha", "tarde", "noite", "flexivel"]),
  firstTattoo: z.enum(["sim", "nao"]),
  consent,
  trap: z.string().max(0).optional().or(z.literal("")),
});

export type QuoteInput = z.infer<typeof quoteSchema>;

export function validateReferenceFiles(files: { size: number; type: string }[]) {
  if (files.length > 5) return "Envie no máximo 5 imagens de referência.";
  if (files.some((file) => file.size > 5 * 1024 * 1024)) return "Cada imagem deve ter no máximo 5 MB.";
  if (files.some((file) => !["image/jpeg", "image/png", "image/webp"].includes(file.type))) return "Use somente imagens JPG, PNG ou WebP.";
  return null;
}
