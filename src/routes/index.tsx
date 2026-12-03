import { createFileRoute } from "@tanstack/react-router";
import hero from "@/assets/hero.png.asset.json";
import rooms from "@/assets/rooms.png.asset.json";
import bucket from "@/assets/bucket.png.asset.json";
import seal from "@/assets/seal.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Rainha da Casa — Tenha a casa sempre em ordem" }, { name: "description", content: "Método simples e prático para manter a casa limpa e organizada." }] }),
  component: Index,
});

const QUIZ = "https://kiwify.app/mtnhgqL?afid=UeCQtssF";
const REEMBOLSO = "https://reembolso.kiwify.com.br/";

function Quiz({ className = "" }: { className?: string }) {
  return <a href={QUIZ} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center justify-center gap-2 rounded-full bg-linear-to-r from-primary to-[oklch(0.5_0.22_350)] font-bold text-primary-foreground shadow-lg hover:opacity-90 ${className}`}>📋 Fazer Quiz →</a>;
}
const Check = ({ t }: { t: string }) => <li className="flex items-center gap-2"><span className="grid h-5 w-5 place-items-center rounded-full bg-primary text-xs text-primary-foreground">✓</span>{t}</li>;
const Logo = ({ light }: { light?: boolean }) => <div className={`flex items-center gap-2 font-black leading-none ${light ? "text-primary-foreground" : ""}`}><span className="text-3xl">🏠</span><span><span className={light ? "" : "text-primary"}>RAINHA</span><br />DA CASA</span></div>;

function Index() {
  return (
    <div className="bg-background text-foreground">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Logo />
        <nav className="hidden gap-6 text-sm font-medium md:flex"><a href="#beneficios">Benefícios</a><a href="#como">Como funciona</a><a href="#depoimentos">Depoimentos</a><a href="#garantia">Garantia</a></nav>
        <Quiz className="px-4 py-2 text-sm" />
      </header>

      <section className="bg-secondary">
        <div className="mx-auto grid max-w-6xl items-center gap-6 px-4 md:grid-cols-2">
          <div className="py-8">
            <span className="rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">Método Rainha da Casa</span>
            <h1 className="mt-4 text-4xl font-black leading-tight md:text-5xl">Tenha a casa<br /><span className="text-primary">sempre em ordem</span></h1>
            <p className="mt-4 text-lg font-medium">Sem passar o dia inteiro limpando, com um método simples, prático e organizado para transformar sua casa!</p>
            <ul className="mt-5 space-y-2 font-medium"><Check t="Casa limpa por muito mais tempo" /><Check t="Rotina organizada e sem stresse" /><Check t="Cheirinho de limpeza o dia todo" /></ul>
            <Quiz className="mt-6 px-10 py-4 text-xl" />
            <p className="mt-3 text-sm">🔒 100% seguro e gratuito</p>
          </div>
          <img src={hero.url} alt="Mulher sorridente com produto de limpeza" className="w-full rounded-xl" />
        </div>
      </section>

      <section id="beneficios" className="mx-auto max-w-6xl px-4 py-6">
        <div className="rounded-2xl bg-secondary p-6 text-center">
          <h2 className="text-2xl font-black">Por que escolher o<br />Método <span className="text-primary">Rainha da Casa?</span></h2>
          <div className="mt-6 grid grid-cols-2 gap-6 md:grid-cols-4">
            {[["🏠","Casa limpa sempre","Com um plano simples e eficiente."],["⏰","Economize tempo","Organize sua rotina e faça o essencial."],["🪷","Menos estresse","Viva em um ambiente mais leve e tranquilo."],["💎","Casa organizada","Deixe tudo no lugar de forma prática."]].map(([i,t,d]) => (
              <div key={t}><div className="mx-auto grid h-14 w-14 place-items-center rounded-full border-2 border-primary bg-background text-2xl">{i}</div><h3 className="mt-2 font-bold">{t}</h3><p className="text-sm text-muted-foreground">{d}</p></div>))}
          </div>
        </div>
      </section>

      <section id="como" className="mx-auto grid max-w-6xl items-center gap-6 px-4 py-8 md:grid-cols-2">
        <div>
          <h2 className="text-4xl font-black">Como funciona<br /><span className="text-primary">o método?</span></h2>
          <p className="mt-4">O <b>Rainha da Casa</b> é um guia completo com um <b>passo a passo simples</b>, onde você aprende a organizar sua casa de forma <b className="underline">eficiente, mesmo</b> com pouco tempo e sem complicação.</p>
          <ul className="mt-4 space-y-1 font-medium">{["Rotinas diárias e semanais","Dicas práticas de organização","Estratégias de limpeza inteligente"].map(t => <li key={t}><span className="text-primary">✔</span> {t}</li>)}</ul>
          <Quiz className="mt-6 px-10 py-3 text-lg" />
        </div>
        <img src={rooms.url} alt="Ambientes organizados" className="w-full" />
      </section>

      <section id="depoimentos" className="bg-secondary px-4 py-10">
        <h2 className="text-center text-3xl font-black"><span className="text-primary">★</span> Depoimentos Reais</h2>
        <p className="text-center text-sm">Veja o que outras mulheres estão dizendo sobre o método:</p>
        <div className="mx-auto mt-6 grid max-w-6xl gap-4 md:grid-cols-3">
          {[["Minha casa nunca esteve tão organizada! O método é incrível e super fácil de seguir!","Juliana Souza","São Paulo - SP"],["Consegui manter minha casa limpa por muito mais tempo, e sem me estressar!","Carla Mendes","Rio de Janeiro - RJ"],["Simplesmente perfeito! Minha rotina ficou muito mais leve.","Fernanda Lima","Belo Horizonte - MG"]].map(([q,n,c]) => (
            <div key={n} className="rounded-xl bg-background p-5 text-center shadow-sm"><div className="text-yellow-500">👩 ★★★★★</div><p className="mt-2 text-sm">"{q}"</p><p className="mt-3 text-sm font-bold">{n}</p><p className="text-xs text-muted-foreground">{c}</p></div>))}
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-6 px-4 py-10 md:grid-cols-[1.2fr_1fr_auto]">
        <div>
          <h2 className="text-3xl font-black">Tudo o que você precisa<br />para uma <span className="text-primary">casa organizada!</span></h2>
          <p className="mt-3">Com o <b>Rainha da Casa</b>, você terá acesso a um método completo, feito especialmente para mulheres que querem <b>uma casa limpa, organizada e um dia a dia mais tranquilo.</b></p>
          <ul className="mt-3 space-y-1 text-sm">{["Planos de limpeza por ambiente","Rotina semanal personalizada","Dicas de organização inteligente","Suporte e atualizações contínuas"].map(t => <li key={t}><span className="text-primary">✔</span> {t}</li>)}</ul>
          <Quiz className="mt-5 px-8 py-2" />
        </div>
        <img src={bucket.url} alt="Balde com produtos de limpeza" className="mx-auto w-64" />
        <p className="rotate-[-6deg] text-center font-serif text-2xl italic text-[oklch(0.35_0.12_350)]">Sua casa organizada,<br />sua vida mais feliz! ♡</p>
      </section>

      <section id="garantia" className="mx-auto max-w-6xl px-4">
        <div className="flex flex-col items-center gap-6 rounded-2xl bg-[oklch(0.3_0.1_350)] p-6 text-primary-foreground md:flex-row">
          <img src={seal.url} alt="Selo garantia 7 dias" className="w-28" />
          <div className="flex-1"><h3 className="text-2xl font-bold">Garantia de 7 dias</h3><p className="text-sm">Não está satisfeita? Sem problemas! Você pode solicitar seu dinheiro de volta em até 7 dias após a compra, sem burocracia e sem perguntas.</p></div>
          <p className="rotate-[-6deg] font-serif text-xl italic text-yellow-400">Compra segura<br />e sem riscos!</p>
        </div>
        <div className="mt-6 flex flex-col items-center gap-6 rounded-2xl border-2 border-secondary bg-secondary/50 p-8 md:flex-row">
          <div className="text-7xl">🛡️</div>
          <div className="text-center md:border-l-2 md:border-[oklch(0.3_0.1_350)] md:pl-8">
            <h3 className="text-2xl font-black text-[oklch(0.3_0.1_350)]">NÃO GOSTOU DO PRODUTO?</h3>
            <p className="mt-2">Você pode solicitar seu reembolso diretamente pela Kiwify, dentro do prazo de 7 dias após a compra.</p>
            <a href={REEMBOLSO} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block rounded-full border-2 border-primary bg-background px-14 py-2 font-bold text-primary hover:bg-secondary">↩ SOLICITAR REEMBOLSO</a>
            <p className="mt-2 text-sm">🔗 reembolso.kiwify.com.br</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10 text-center">
        <div className="text-3xl">👑</div>
        <h2 className="text-3xl font-black md:text-4xl">Pronta para <span className="text-primary">transformar</span> sua casa?</h2>
        <p className="mt-2 text-lg">Faça agora mesmo o quiz e descubra o plano ideal para você!</p>
        <Quiz className="mt-6 px-16 py-5 text-2xl" />
        <div className="mt-6 flex flex-wrap justify-center gap-6 text-sm font-medium"><span>🛡️ Acesso imediato</span><span>🔒 100% seguro</span><span>⚡ Suporte especializado</span></div>
      </section>

      <footer className="bg-[oklch(0.25_0.08_350)] px-4 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-primary-foreground md:flex-row">
          <Logo light /><p className="text-sm">Uma casa mais limpa, uma vida mais feliz! ♡</p><div className="flex gap-3">{["▶","◎","♪","♫"].map(s => <span key={s} className="grid h-9 w-9 place-items-center rounded-full border">{s}</span>)}</div>
        </div>
      </footer>
    </div>
  );
}
