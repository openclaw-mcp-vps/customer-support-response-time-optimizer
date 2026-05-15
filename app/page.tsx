export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9] font-sans">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Customer Support
        </span>
        <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-5">
          Optimize Support Ticket Routing for{" "}
          <span className="text-[#58a6ff]">Faster Response Times</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Analyze ticket patterns, get real-time agent assignment recommendations, and cut your average response time — all from one dashboard.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Get Started — $13/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">Cancel anytime. No contracts.</p>

        {/* Stats */}
        <div className="mt-14 grid grid-cols-3 gap-6 border border-[#30363d] rounded-xl bg-[#161b22] p-6">
          <div>
            <div className="text-2xl font-bold text-[#58a6ff]">42%</div>
            <div className="text-xs text-[#8b949e] mt-1">Faster First Response</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-[#58a6ff]">3x</div>
            <div className="text-xs text-[#8b949e] mt-1">Better Agent Utilization</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-[#58a6ff]">98%</div>
            <div className="text-xs text-[#8b949e] mt-1">Routing Accuracy</div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-16">
        <div className="border border-[#30363d] rounded-xl bg-[#161b22] p-8 text-center">
          <div className="text-sm text-[#58a6ff] font-semibold uppercase tracking-widest mb-2">Pro Plan</div>
          <div className="text-5xl font-bold text-white mb-1">$13</div>
          <div className="text-[#8b949e] text-sm mb-6">/month</div>
          <ul className="text-left space-y-3 mb-8 text-sm text-[#c9d1d9]">
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Unlimited ticket analysis</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Real-time routing recommendations</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> API integrations (Zendesk, Intercom)</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Response time analytics dashboard</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Email support</li>
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors text-sm"
          >
            Subscribe Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <div className="border border-[#30363d] rounded-lg bg-[#161b22] p-5">
            <div className="font-semibold text-white mb-2">Which support platforms do you integrate with?</div>
            <div className="text-sm text-[#8b949e]">We currently support Zendesk, Intercom, and Freshdesk via REST APIs. More integrations are added regularly.</div>
          </div>
          <div className="border border-[#30363d] rounded-lg bg-[#161b22] p-5">
            <div className="font-semibold text-white mb-2">How does the routing recommendation work?</div>
            <div className="text-sm text-[#8b949e]">Our ML model analyzes ticket content, agent skill sets, current workload, and historical resolution times to suggest the best agent for each ticket in real time.</div>
          </div>
          <div className="border border-[#30363d] rounded-lg bg-[#161b22] p-5">
            <div className="font-semibold text-white mb-2">Can I cancel my subscription at any time?</div>
            <div className="text-sm text-[#8b949e]">Yes. You can cancel anytime from your billing portal. You'll retain access until the end of your billing period with no additional charges.</div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#30363d] text-center py-6 text-xs text-[#8b949e]">
        © {new Date().getFullYear()} Support Optimizer. All rights reserved.
      </footer>
    </main>
  );
}
