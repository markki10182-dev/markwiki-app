import {
  FileText,
  ArrowRight,
  History,
  Columns2,
  ListTree,
  Sparkles,
  Check,
  Bot,
  Braces,
} from 'lucide-react';

interface Props {
  onEnter: () => void;
}

const FEATURES = [
  {
    icon: Braces,
    title: 'Prompt library that stays tidy',
    description:
      'One page per prompt, playbook, or model note. Organize your best prompts in a wiki-style sidebar so the whole team finds them instantly.',
  },
  {
    icon: Columns2,
    title: 'Live preview, zero guessing',
    description:
      'Write prompts in Markdown and see the rendered result side by side — variables, examples, and output specs stay readable at a glance.',
  },
  {
    icon: History,
    title: 'Never lose a prompt version',
    description:
      'Every save is a snapshot. When a new model changes the game, roll back to the exact prompt wording that worked before.',
  },
];

export default function Landing({ onEnter }: Props) {
  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-stone-50/80 backdrop-blur border-b border-stone-200">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-lg tracking-tight">MarkWiki</span>
            <span className="hidden sm:inline text-xs font-medium text-stone-500 border border-stone-200 rounded-full px-2 py-0.5 ml-1">
              .ai
            </span>
          </div>
          <button
            onClick={onEnter}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-stone-900 text-white text-sm font-medium hover:bg-stone-700 transition-colors"
          >
            Open workspace
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 pt-20 pb-16 text-center">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-medium mb-6 animate-fade-up">
          <Sparkles className="w-3.5 h-3.5" />
          Prompts + Knowledge Base + Version Control
        </div>
        <h1 className="text-5xl sm:text-6xl font-bold tracking-tight leading-[1.1] max-w-3xl mx-auto animate-fade-up">
          Your team's AI knowledge,
          <span className="text-emerald-600"> versioned like code</span>
        </h1>
        <p className="mt-6 text-lg text-stone-600 max-w-2xl mx-auto leading-relaxed animate-fade-up">
          MarkWiki is a prompt wiki for the AI era — store your best prompts and
          model playbooks in Markdown, share them with the team, and roll back to
          any previous version the moment a model update breaks your flow.
        </p>
        <div className="mt-9 flex items-center justify-center gap-3 animate-fade-up">
          <button
            onClick={onEnter}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 text-white font-medium hover:bg-emerald-700 shadow-lg shadow-emerald-600/20 transition-all hover:shadow-xl hover:shadow-emerald-600/25 hover:-translate-y-0.5"
          >
            Build your prompt library
            <ArrowRight className="w-4 h-4" />
          </button>
          <a
            href="#features"
            className="px-6 py-3 rounded-xl bg-white border border-stone-200 text-stone-700 font-medium hover:bg-stone-100 transition-colors"
          >
            See features
          </a>
        </div>
        <p className="mt-4 text-xs text-stone-400 animate-fade-up">
          No signup needed — your workspace opens instantly.
        </p>
      </section>

      {/* Editor mockup */}
      <section className="max-w-5xl mx-auto px-6 pb-24">
        <div className="rounded-2xl bg-stone-900 shadow-2xl overflow-hidden">
          <div className="flex items-center gap-1.5 px-4 py-3 border-b border-stone-800">
            <span className="w-3 h-3 rounded-full bg-red-400" />
            <span className="w-3 h-3 rounded-full bg-amber-400" />
            <span className="w-3 h-3 rounded-full bg-emerald-400" />
            <span className="ml-3 text-xs text-stone-500 font-mono">markwiki — prompt-customer-support.md</span>
          </div>
          <div className="grid grid-cols-2 divide-x divide-stone-800 font-mono text-[13px] leading-relaxed">
            <div className="p-5 text-stone-300">
              <p><span className="text-stone-600">1</span>&nbsp;&nbsp;<span className="text-emerald-400"># Support Ticket Triage</span></p>
              <p><span className="text-stone-600">2</span>&nbsp;&nbsp;</p>
              <p><span className="text-stone-600">3</span>&nbsp;&nbsp;<span className="text-sky-400">**Model:**</span> gpt-4.1 · temp 0.2</p>
              <p><span className="text-stone-600">4</span>&nbsp;&nbsp;</p>
              <p><span className="text-stone-600">5</span>&nbsp;&nbsp;<span className="text-stone-500">You are a triage agent.</span></p>
              <p><span className="text-stone-600">6</span>&nbsp;&nbsp;<span className="text-stone-500">Classify the ticket into</span></p>
              <p><span className="text-stone-600">7</span>&nbsp;&nbsp;<span className="text-amber-300">- [x]</span> Bug report</p>
              <p><span className="text-stone-600">8</span>&nbsp;&nbsp;<span className="text-amber-300">- [x]</span> Billing issue</p>
              <p><span className="text-stone-600">9</span>&nbsp;&nbsp;<span className="text-amber-300">- [ ]</span> Feature request</p>
            </div>
            <div className="p-5 bg-stone-950/50">
              <p className="text-white text-xl font-bold border-b border-stone-800 pb-2">Support Ticket Triage</p>
              <p className="mt-3 text-stone-300"><strong className="text-white">Model:</strong> gpt-4.1 · temp 0.2</p>
              <p className="mt-2 text-stone-400 italic">You are a triage agent. Classify the ticket into:</p>
              <ul className="mt-2 space-y-1">
                <li className="flex items-center gap-2 text-stone-300">
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="line-through text-stone-500">Bug report</span>
                </li>
                <li className="flex items-center gap-2 text-stone-300">
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="line-through text-stone-500">Billing issue</span>
                </li>
                <li className="flex items-center gap-2 text-stone-400">
                  <span className="w-3.5 h-3.5 rounded-sm border border-stone-600 inline-block" />
                  Feature request
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-4 flex items-center justify-center gap-2 text-xs text-stone-400">
          <Bot className="w-3.5 h-3.5" />
          A shared home for prompts, system instructions, and model notes — versioned on every save.
        </div>
      </section>

      {/* Features */}
      <section id="features" className="max-w-6xl mx-auto px-6 pb-24">
        <div className="grid md:grid-cols-3 gap-6">
          {FEATURES.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="rounded-2xl bg-white border border-stone-200 p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-4">
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="font-semibold text-lg mb-2">{title}</h3>
              <p className="text-stone-600 text-sm leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <div className="rounded-3xl bg-stone-900 px-8 py-14 text-center">
          <h2 className="text-3xl font-bold text-white tracking-tight">Stop losing your best prompts in chat history</h2>
          <p className="mt-3 text-stone-400 max-w-xl mx-auto">
            Give every prompt a page, every save a version, and every teammate the same source of truth.
          </p>
          <button
            onClick={onEnter}
            className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-500 text-white font-medium hover:bg-emerald-400 transition-colors"
          >
            Open your prompt wiki
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      <footer className="border-t border-stone-200 py-8">
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-center gap-2 text-sm text-stone-500">
          <div className="w-5 h-5 rounded-md bg-emerald-600 flex items-center justify-center">
            <FileText className="w-3 h-3 text-white" />
          </div>
          MarkWiki — the AI knowledge &amp; prompt wiki.
        </div>
      </footer>
    </div>
  );
}
