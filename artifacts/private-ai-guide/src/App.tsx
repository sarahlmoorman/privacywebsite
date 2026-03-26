import { ExternalLink, Shield, Server, Lock } from "lucide-react";

const tools = {
  proxies: [
    {
      name: "OpenRouter",
      url: "https://openrouter.ai/",
      description: "A unified interface for LLMs that routes your queries through a shared layer, helping blend your usage with others for partial anonymity.",
    },
    {
      name: "PayPerQ",
      url: "https://ppq.ai/",
      description: "Pay-per-query access to frontier AI models. Accepts Bitcoin payments, letting you avoid linking your identity to your AI usage.",
    },
    {
      name: "Routstr",
      url: "https://routstr.com/",
      description: "A privacy-focused proxy that bundles queries and supports Bitcoin payments — no credit card or personal information required.",
    },
  ],
  encrypted: [
    {
      name: "Maple AI",
      url: "https://trymaple.ai/",
      description: "Like Signal for AI chat. Your prompts are encrypted before leaving your device, processed in a trusted environment, and the response is encrypted back to you. No one can see your queries.",
    },
  ],
  local: [
    {
      name: "Ollama",
      url: "https://ollama.com/download",
      description: "Run open-source language models entirely on your own machine. No internet connection required once downloaded — your prompts never leave your computer.",
    },
    {
      name: "LM Studio",
      url: "https://lmstudio.ai/",
      description: "A desktop app for discovering, downloading, and running local LLMs. Features a polished interface and works completely offline.",
    },
  ],
};

function ToolCard({ name, url, description }: { name: string; url: string; description: string }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="group block rounded-xl border border-white/10 bg-white/5 p-6 transition-all duration-200 hover:border-indigo-500/50 hover:bg-white/10"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-white group-hover:text-indigo-400 transition-colors duration-200">
            {name}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-zinc-400">{description}</p>
        </div>
        <ExternalLink className="mt-1 h-4 w-4 shrink-0 text-zinc-500 group-hover:text-indigo-400 transition-colors duration-200" />
      </div>
    </a>
  );
}

function Section({
  icon,
  title,
  subtitle,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mb-16">
      <div className="mb-8 flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-600/20 text-indigo-400 ring-1 ring-indigo-500/30">
          {icon}
        </div>
        <div>
          <h2 className="text-2xl font-bold text-white">{title}</h2>
          <p className="mt-1 text-sm text-zinc-500">{subtitle}</p>
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{children}</div>
    </section>
  );
}

function App() {
  return (
    <div className="min-h-screen bg-black font-sans text-white">
      <div className="mx-auto max-w-5xl px-6 py-20">

        {/* Header */}
        <header className="mb-20 text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-indigo-400">
            Privacy Guide
          </div>
          <h1 className="text-5xl font-bold leading-tight tracking-tight text-white sm:text-6xl">
            How to Use AI{" "}
            <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
              More Privately
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-zinc-400">
            Prompts you enter into ChatGPT, Claude, or other proprietary models are routinely
            logged and used as training data. You cannot verify how your data is stored, used,
            or protected — and there is real risk of government pressure on AI companies to
            hand over user conversations.
          </p>
          <p className="mx-auto mt-4 max-w-2xl text-base text-zinc-500">
            Here are three approaches to regain control over your AI interactions.
          </p>
        </header>

        {/* Risk callout */}
        <div className="mb-16 rounded-xl border border-red-500/20 bg-red-500/5 p-6">
          <div className="flex gap-4">
            <Shield className="mt-0.5 h-5 w-5 shrink-0 text-red-400" />
            <div>
              <h3 className="font-semibold text-red-300">The Privacy Risk</h3>
              <p className="mt-1 text-sm leading-relaxed text-zinc-400">
                You can never be sure a prompt entered into a proprietary AI service will remain
                private. Training pipelines are opaque, and authoritarian governments have
                pressured tech companies to hand over user data in the past. The alternatives
                below offer varying degrees of protection.
              </p>
            </div>
          </div>
        </div>

        {/* Proxies */}
        <Section
          icon={<Server className="h-6 w-6" />}
          title="Proxies"
          subtitle="Partial anonymity while still accessing frontier models"
        >
          {tools.proxies.map((tool) => (
            <ToolCard key={tool.name} {...tool} />
          ))}
        </Section>

        {/* Proxy explanation */}
        <div className="mb-16 rounded-xl border border-white/5 bg-white/3 p-6">
          <p className="text-sm leading-relaxed text-zinc-400">
            <span className="font-medium text-zinc-300">How proxies work:</span> A proxy is a
            middle layer that sits between you and the AI model. Instead of sending prompts
            directly to ChatGPT, proxies bundle your queries with those of other users, helping
            you blend into the crowd. Tools like PayPerQ and Routstr let you pay in Bitcoin,
            avoiding any payment method tied to your identity.
          </p>
        </div>

        {/* Encrypted Chatbots */}
        <Section
          icon={<Lock className="h-6 w-6" />}
          title="Encrypted Chatbots"
          subtitle="End-to-end encrypted AI interactions — no one can read your prompts"
        >
          {tools.encrypted.map((tool) => (
            <ToolCard key={tool.name} {...tool} />
          ))}
        </Section>

        {/* Encrypted explanation */}
        <div className="mb-16 rounded-xl border border-white/5 bg-white/3 p-6">
          <p className="text-sm leading-relaxed text-zinc-400">
            <span className="font-medium text-zinc-300">How encrypted chatbots work:</span>{" "}
            Similar to how Signal encrypts messages, these services encrypt your prompts before
            sending them. They are decrypted only inside a trusted environment, processed by
            AI, and the response is encrypted before being sent back. No intermediary can read
            your queries.
          </p>
        </div>

        {/* Local LLMs */}
        <Section
          icon={
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0H3" />
            </svg>
          }
          title="Run an LLM Locally"
          subtitle="Maximum privacy — your queries never leave your device"
        >
          {tools.local.map((tool) => (
            <ToolCard key={tool.name} {...tool} />
          ))}
        </Section>

        {/* Local explanation */}
        <div className="mb-16 rounded-xl border border-white/5 bg-white/3 p-6">
          <p className="text-sm leading-relaxed text-zinc-400">
            <span className="font-medium text-zinc-300">How local LLMs work:</span> Running AI
            locally means the model operates entirely on your own device — you can even use it
            without an internet connection. This offers the highest degree of privacy since no
            queries ever leave your computer. The trade-off is that personal hardware can only
            run smaller, less capable models than cloud services.
          </p>
        </div>

        {/* Comparison table */}
        <section className="mb-16">
          <h2 className="mb-6 text-2xl font-bold text-white">Comparing the Approaches</h2>
          <div className="overflow-hidden rounded-xl border border-white/10">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/10 bg-white/5">
                  <th className="px-6 py-4 text-left font-semibold text-zinc-300">Approach</th>
                  <th className="px-6 py-4 text-left font-semibold text-zinc-300">Privacy Level</th>
                  <th className="px-6 py-4 text-left font-semibold text-zinc-300">Model Quality</th>
                  <th className="px-6 py-4 text-left font-semibold text-zinc-300">Ease of Use</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                <tr className="bg-transparent hover:bg-white/3 transition-colors">
                  <td className="px-6 py-4 font-medium text-white">Proxies</td>
                  <td className="px-6 py-4 text-zinc-400">Partial</td>
                  <td className="px-6 py-4 text-green-400">Frontier models</td>
                  <td className="px-6 py-4 text-green-400">Easy</td>
                </tr>
                <tr className="bg-transparent hover:bg-white/3 transition-colors">
                  <td className="px-6 py-4 font-medium text-white">Encrypted Chatbots</td>
                  <td className="px-6 py-4 text-green-400">Strong</td>
                  <td className="px-6 py-4 text-green-400">Frontier models</td>
                  <td className="px-6 py-4 text-green-400">Easy</td>
                </tr>
                <tr className="bg-transparent hover:bg-white/3 transition-colors">
                  <td className="px-6 py-4 font-medium text-white">Local LLMs</td>
                  <td className="px-6 py-4 text-indigo-400">Maximum</td>
                  <td className="px-6 py-4 text-yellow-400">Smaller models</td>
                  <td className="px-6 py-4 text-yellow-400">Moderate</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-white/10 pt-10 text-center">
          <p className="text-sm text-zinc-600">
            Your privacy is worth protecting. Choose the approach that fits your needs.
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;
