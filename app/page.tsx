export default function Page() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-xs text-[#58a6ff] uppercase tracking-widest">
          API Monitoring
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Debug webhook delivery failures{" "}
          <span className="text-[#58a6ff]">instantly</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Capture failed webhook deliveries, analyze failure reasons, and get actionable debugging insights — so you spend less time guessing and more time shipping.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block px-8 py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-semibold text-base hover:bg-[#79b8ff] transition-colors"
        >
          Get Started — $12/mo
        </a>
        <p className="mt-4 text-sm text-[#6e7681]">No credit card required to try. Cancel anytime.</p>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl mb-2">🔍</div>
            <h3 className="font-semibold text-white mb-1">Capture Failures</h3>
            <p className="text-sm text-[#8b949e]">Proxy your webhook endpoints to automatically capture every failed delivery with full request and response details.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl mb-2">⚡</div>
            <h3 className="font-semibold text-white mb-1">Instant Analysis</h3>
            <p className="text-sm text-[#8b949e]">Get detailed error analysis — status codes, timeouts, payload issues — surfaced in a clean dashboard.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl mb-2">🔄</div>
            <h3 className="font-semibold text-white mb-1">Retry & Resolve</h3>
            <p className="text-sm text-[#8b949e]">Replay failed webhooks with one click and track resolution status across all your integrations.</p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center">
          <p className="text-sm text-[#58a6ff] uppercase tracking-widest mb-2">Pro</p>
          <p className="text-5xl font-bold text-white mb-1">$12</p>
          <p className="text-[#8b949e] mb-6">per month</p>
          <ul className="text-sm text-[#c9d1d9] space-y-3 mb-8 text-left">
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Unlimited webhook proxies</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> 30-day failure history</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Real-time failure alerts</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> One-click retry</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Detailed error analysis</li>
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-semibold hover:bg-[#79b8ff] transition-colors"
          >
            Start Debugging
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">How does the webhook proxy work?</h3>
            <p className="text-sm text-[#8b949e]">You point your webhook sender to our proxy URL. We forward the request to your real endpoint and capture any failures — including the full payload, headers, and error response — for you to inspect.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Which webhook providers are supported?</h3>
            <p className="text-sm text-[#8b949e]">Any HTTP-based webhook works — Stripe, GitHub, Shopify, Twilio, and custom integrations. If it sends an HTTP POST, we can capture and debug it.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Is my webhook data secure?</h3>
            <p className="text-sm text-[#8b949e]">Yes. All data is encrypted in transit and at rest. You can configure data retention policies and delete captured payloads at any time from your dashboard.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#21262d] py-8 text-center text-sm text-[#6e7681]">
        &copy; {new Date().getFullYear()} Webhook Failure Debugger. All rights reserved.
      </footer>
    </main>
  )
}
