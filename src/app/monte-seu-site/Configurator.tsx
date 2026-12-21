"use client";

import { useEffect, useMemo, useState } from "react";
import { siteConfig } from "@/config/site";

const models = [
  { id: "simples", name: "Site simples", price: 149, description: "Para apresentar seu negócio, produtos ou serviços e facilitar o contato." },
  { id: "vendas", name: "Site de vendas e agendamentos", price: 199, description: "Para apresentar seus produtos ou serviços e receber pedidos ou solicitações de agendamento." },
  { id: "empresarial", name: "Site empresarial", price: 249, description: "Para apresentar sua empresa de forma completa, com páginas organizadas por áreas." },
];

const monthlyPlans = [
  { id: "hospedagem", name: "Hospedagem", price: 19.9, description: "Hospedagem do site para mantê-lo publicado na internet." },
  { id: "manutencao", name: "Hospedagem + Manutenção", price: 39.9, description: "Hospedagem, correções, atualizações simples e pequenos ajustes." },
  { id: "suporte", name: "Hospedagem + Manutenção + Suporte", price: 59.9, description: "Inclui os serviços de manutenção e ajuda com dúvidas e orientações sobre o site." },
];

const money = (value: number) =>
  value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export function Configurator() {
  const [modelId, setModelId] = useState("simples");
  const [planId, setPlanId] = useState("manutencao");

  useEffect(() => {
    const requestedPlan = new URLSearchParams(window.location.search).get("plano");
    if (requestedPlan && monthlyPlans.some((plan) => plan.id === requestedPlan)) {
      setPlanId(requestedPlan);
    }
  }, []);
  const selectedModel = useMemo(() => models.find((item) => item.id === modelId)!, [modelId]);
  const selectedPlan = useMemo(() => monthlyPlans.find((item) => item.id === planId)!, [planId]);

  function continueToWhatsApp() {
    const message = [
      "Olá! Quero solicitar meu site pela Parlato Digital.",
      "",
      `Modelo escolhido: ${selectedModel.name}`,
      `Valor de criação: ${money(selectedModel.price)}`,
      `Plano mensal: ${selectedPlan.name}`,
      `Mensalidade: ${money(selectedPlan.price)}/mês`,
      "",
      "Gostaria de conversar sobre os próximos passos."
    ].join("\n");
    const url = `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(message)}`;
    window.location.href = url;
  }

  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-12">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand">Etapa 1 de 2</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Qual modelo de site você precisa?</h2>
        <p className="mt-3 max-w-2xl leading-7 text-muted">Escolha o formato que melhor representa o que você quer para seu negócio.</p>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {models.map((model) => {
            const active = model.id === modelId;
            return (
              <button
                key={model.id}
                type="button"
                aria-pressed={active}
                onClick={() => setModelId(model.id)}
                className={`flex h-full flex-col border p-5 text-left transition-colors ${active ? "border-brand bg-brand/5 ring-1 ring-brand" : "border-line bg-paper hover:border-brand"}`}
              >
                <span className="flex items-center justify-between gap-3">
                  <span className="font-semibold">{model.name}</span>
                  <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-xs ${active ? "border-brand bg-brand text-ink" : "border-line"}`}>{active ? "✓" : ""}</span>
                </span>
                <span className="mt-3 text-2xl font-semibold">{money(model.price)}</span>
                <span className="mt-3 text-sm leading-6 text-muted">{model.description}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="border-t border-line pt-10">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand">Etapa 2 de 2</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Escolha seu plano mensal.</h2>
        <p className="mt-3 max-w-2xl leading-7 text-muted">Selecione como deseja cuidar do seu site depois que ele estiver pronto.</p>
        <div className="mt-6 space-y-3">
          {monthlyPlans.map((plan) => {
            const active = plan.id === planId;
            return (
              <button
                key={plan.id}
                type="button"
                aria-pressed={active}
                onClick={() => setPlanId(plan.id)}
                className={`flex w-full flex-col gap-3 border p-5 text-left transition-colors sm:flex-row sm:items-center sm:justify-between ${active ? "border-brand bg-brand/5 ring-1 ring-brand" : "border-line bg-paper hover:border-brand"}`}
              >
                <span className="flex items-start gap-3">
                  <span className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-xs ${active ? "border-brand bg-brand text-ink" : "border-line"}`}>{active ? "✓" : ""}</span>
                  <span>
                    <span className="block font-semibold">{plan.name}</span>
                    <span className="mt-1 block text-sm leading-6 text-muted">{plan.description}</span>
                  </span>
                </span>
                <span className="shrink-0 pl-8 text-xl font-semibold sm:pl-4">{money(plan.price)}<span className="text-sm font-normal text-muted">/mês</span></span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-10 border border-line bg-paper p-6 sm:p-8">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand">Resumo da sua escolha</p>
        <div className="mt-5 space-y-3">
          <div className="flex flex-wrap justify-between gap-2"><span className="text-muted">Modelo do site</span><strong>{selectedModel.name}</strong></div>
          <div className="flex flex-wrap justify-between gap-2"><span className="text-muted">Criação do site</span><strong>{money(selectedModel.price)}</strong></div>
          <div className="flex flex-wrap justify-between gap-2"><span className="text-muted">Plano mensal</span><strong>{selectedPlan.name}</strong></div>
          <div className="flex flex-wrap justify-between gap-2 border-t border-line pt-3"><span className="text-muted">Mensalidade</span><strong className="text-xl">{money(selectedPlan.price)}/mês</strong></div>
        </div>
        <p className="mt-4 text-xs leading-5 text-muted">O valor de criação é cobrado separadamente da mensalidade. A contratação e os detalhes do projeto serão confirmados pelo WhatsApp.</p>
        <button type="button" onClick={continueToWhatsApp} className="mt-6 inline-flex min-h-12 w-full items-center justify-center bg-brand px-6 py-3 text-center font-semibold text-ink transition-opacity hover:opacity-90 sm:w-auto">
          Continuar pelo WhatsApp
        </button>
      </div>
    </div>
  );
}
