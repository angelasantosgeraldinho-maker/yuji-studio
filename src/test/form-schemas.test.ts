import { describe, expect, it } from "vitest";
import { quoteSchema, validateReferenceFiles } from "@/lib/form-schemas";

describe("Pedido de orçamento", () => {
  it("aceita tatuagem autoral com tamanho em centímetros e data futura", () => {
    const result = quoteSchema.parse({
      name: "Cliente Teste", whatsapp: "(44) 99999-9999", tattooType: "autoral",
      idea: "Uma composição autoral", bodyLocation: "Antebraço", sizeCm: "12,5",
      preferredDate: "2099-12-20", preferredPeriod: "tarde", firstTattoo: "nao", consent: "on", trap: "",
    });
    expect(result.tattooType).toBe("autoral");
    expect(result.sizeCm).toBe(12.5);
  });

  it("não aceita uma data no passado", () => {
    const result = quoteSchema.safeParse({
      name: "Cliente Teste", whatsapp: "(44) 99999-9999", tattooType: "nao-autoral",
      idea: "Uma referência existente", bodyLocation: "Braço", sizeCm: "8",
      preferredDate: "2020-01-01", preferredPeriod: "manha", firstTattoo: "sim", consent: "on", trap: "",
    });
    expect(result.success).toBe(false);
  });
});

describe("Imagens de referência", () => {
  it("limita o envio a cinco imagens", () => {
    const files = Array.from({ length: 6 }, () => ({ size: 1000, type: "image/jpeg" }));
    expect(validateReferenceFiles(files)).toBe("Envie no máximo 5 imagens de referência.");
  });

  it("limita cada imagem a cinco megabytes", () => {
    expect(validateReferenceFiles([{ size: 5 * 1024 * 1024 + 1, type: "image/png" }])).toBe("Cada imagem deve ter no máximo 5 MB.");
  });
});
