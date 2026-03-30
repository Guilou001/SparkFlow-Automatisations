import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calculator, TrendingUp, AlertCircle } from 'lucide-react';
import type { Lang } from '../App';

interface ROICalculatorProps {
  lang: Lang;
}

type Plan = 'accelerator' | 'growth';

export default function ROICalculator({ lang }: ROICalculatorProps) {
  const [prospects, setProspects] = useState(1000);
  const [replyRate, setReplyRate] = useState(6);
  const [meetingRate, setMeetingRate] = useState(50);
  const [closeRate, setCloseRate] = useState(20);
  const [dealValue, setDealValue] = useState(5000);
  const [plan, setPlan] = useState<Plan>('growth');

  const planPrices: Record<Plan, number> = {
    accelerator: 1500,
    growth: 2500,
  };

  const planLabels: Record<Plan, { FR: string; EN: string }> = {
    accelerator: { FR: 'Pipeline Accelerator, 1 500€/mois', EN: 'Pipeline Accelerator, €1,500/mo' },
    growth: { FR: 'Growth Engine, 2 500€/mois', EN: 'Growth Engine, €2,500/mo' },
  };

  const content = {
    title: { FR: 'Calculateur de ROI', EN: 'ROI Calculator' },
    subtitle: {
      FR: 'Estimez le retour sur investissement réel de votre stratégie d\'outbound avec Sparkflow',
      EN: 'Estimate the real ROI of your outbound strategy with Sparkflow'
    },
    disclaimer: {
      FR: 'Les résultats sont des estimations basées sur les moyennes du marché. Votre ROI réel dépendra de nombreux facteurs : qualité de votre offre, pertinence du ciblage, qualité des messages, timing, et contexte de marché.',
      EN: 'Results are estimates based on market averages. Your actual ROI will depend on many factors: offer quality, targeting relevance, message quality, timing, and market context.'
    },
    inputs: {
      prospects: { FR: 'Prospects contactés par mois', EN: 'Prospects contacted per month' },
      replyRate: { FR: 'Taux de réponse estimé (%)', EN: 'Estimated reply rate (%)' },
      meetingRate: { FR: 'Réponses → RDV (%)', EN: 'Replies → Meetings (%)' },
      closeRate: { FR: 'RDV → Clients (%)', EN: 'Meetings → Clients (%)' },
      dealValue: { FR: 'Valeur moyenne d\'un client (€)', EN: 'Average deal value (€)' },
      plan: { FR: 'Formule Sparkflow', EN: 'Sparkflow plan' },
    },
    results: {
      title: { FR: 'Résultats estimés par mois', EN: 'Estimated monthly results' },
      replies: { FR: 'Réponses positives', EN: 'Positive replies' },
      meetings: { FR: 'Rendez-vous qualifiés', EN: 'Qualified meetings' },
      clients: { FR: 'Nouveaux clients', EN: 'New clients' },
      revenue: { FR: 'Revenu potentiel généré', EN: 'Potential revenue generated' },
      investment: { FR: 'Investissement Sparkflow', EN: 'Sparkflow investment' },
      netProfit: { FR: 'Bénéfice net estimé', EN: 'Estimated net profit' },
      roiMultiple: { FR: 'Retour sur investissement', EN: 'Return on investment' },
      ctaMessage: {
        FR: 'Envie de connaître votre ROI réel ? Réservez un appel pour obtenir une estimation personnalisée.',
        EN: 'Want to know your real ROI? Book a call to get a personalized estimate.'
      },
      ctaButton: {
        FR: 'Prendre rendez-vous',
        EN: 'Book a meeting'
      }
    },
    ranges: {
      replyRate: { FR: 'Moyenne marché : 3-10%', EN: 'Market average: 3-10%' },
      meetingRate: { FR: 'Moyenne marché : 30-70%', EN: 'Market average: 30-70%' },
      closeRate: { FR: 'Moyenne marché : 10-30%', EN: 'Market average: 10-30%' },
    },
    parametersTitle: { FR: 'Vos paramètres', EN: 'Your parameters' },
    importantNote: { FR: 'Note importante', EN: 'Important note' }
  };

  // Calculs
  const replies = Math.round(prospects * (replyRate / 100));
  const meetings = Math.round(replies * (meetingRate / 100));
  const clients = Math.round(meetings * (closeRate / 100));
  const revenue = clients * dealValue;
  const investment = planPrices[plan];
  const netProfit = revenue - investment;
  const roiMultiple = investment > 0 ? revenue / investment : 0;

  return (
    <section id="roi-calculator" className="py-24 lg:py-32 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-spark-light border border-spark/20 mb-6">
            <Calculator className="w-4 h-4 text-spark" />
            <span className="text-sm font-medium text-spark">ROI Calculator</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight leading-tight mb-4">
            {content.title[lang]}
          </h2>
          <p className="text-text-muted text-lg leading-relaxed max-w-3xl mx-auto">
            {content.subtitle[lang]}
          </p>
        </motion.div>

        {/* Calculator */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Inputs */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-surface rounded-2xl p-8 border border-border"
          >
            <h3 className="text-xl font-bold mb-6">{content.parametersTitle[lang]}</h3>
            <div className="space-y-6">
              {/* Plan selector */}
              <div>
                <label className="block text-sm font-medium text-text mb-3">
                  {content.inputs.plan[lang]}
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {(['accelerator', 'growth'] as Plan[]).map((p) => (
                    <button
                      key={p}
                      onClick={() => setPlan(p)}
                      className={`px-3 py-3 rounded-lg text-xs font-semibold border transition-all ${
                        plan === p
                          ? 'bg-spark text-white border-spark shadow-sm'
                          : 'bg-white text-text-muted border-border hover:border-spark/30'
                      }`}
                    >
                      {planLabels[p][lang]}
                    </button>
                  ))}
                </div>
              </div>

              {/* Prospects */}
              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  {content.inputs.prospects[lang]}
                </label>
                <input
                  type="range"
                  min="100"
                  max="5000"
                  step="100"
                  value={prospects}
                  onChange={(e) => setProspects(Number(e.target.value))}
                  className="w-full h-2 bg-border rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-spark"
                />
                <div className="text-right text-2xl font-bold text-spark mt-2">{prospects.toLocaleString()}</div>
              </div>

              {/* Reply Rate */}
              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  {content.inputs.replyRate[lang]}
                </label>
                <input
                  type="range"
                  min="1"
                  max="15"
                  step="0.5"
                  value={replyRate}
                  onChange={(e) => setReplyRate(Number(e.target.value))}
                  className="w-full h-2 bg-border rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-spark"
                />
                <div className="flex justify-between items-center mt-2">
                  <span className="text-xs text-text-muted">{content.ranges.replyRate[lang]}</span>
                  <span className="text-2xl font-bold text-spark">{replyRate}%</span>
                </div>
              </div>

              {/* Meeting Rate */}
              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  {content.inputs.meetingRate[lang]}
                </label>
                <input
                  type="range"
                  min="10"
                  max="100"
                  step="5"
                  value={meetingRate}
                  onChange={(e) => setMeetingRate(Number(e.target.value))}
                  className="w-full h-2 bg-border rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-spark"
                />
                <div className="flex justify-between items-center mt-2">
                  <span className="text-xs text-text-muted">{content.ranges.meetingRate[lang]}</span>
                  <span className="text-2xl font-bold text-spark">{meetingRate}%</span>
                </div>
              </div>

              {/* Close Rate */}
              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  {content.inputs.closeRate[lang]}
                </label>
                <input
                  type="range"
                  min="5"
                  max="50"
                  step="5"
                  value={closeRate}
                  onChange={(e) => setCloseRate(Number(e.target.value))}
                  className="w-full h-2 bg-border rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-spark"
                />
                <div className="flex justify-between items-center mt-2">
                  <span className="text-xs text-text-muted">{content.ranges.closeRate[lang]}</span>
                  <span className="text-2xl font-bold text-spark">{closeRate}%</span>
                </div>
              </div>

              {/* Deal Value */}
              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  {content.inputs.dealValue[lang]}
                </label>
                <input
                  type="number"
                  min="500"
                  max="100000"
                  step="500"
                  value={dealValue}
                  onChange={(e) => setDealValue(Number(e.target.value))}
                  className="w-full px-4 py-3 rounded-lg border border-border bg-white text-text font-bold text-xl focus:outline-none focus:ring-2 focus:ring-spark"
                />
              </div>
            </div>
          </motion.div>

          {/* Results */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-spark to-spark-hover rounded-2xl p-8 text-white"
          >
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <TrendingUp className="w-6 h-6" />
              {content.results.title[lang]}
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center pb-3 border-b border-white/20">
                <span className="text-white/80 text-sm">{content.results.replies[lang]}</span>
                <span className="text-2xl font-bold">{replies}</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b border-white/20">
                <span className="text-white/80 text-sm">{content.results.meetings[lang]}</span>
                <span className="text-2xl font-bold">{meetings}</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b border-white/20">
                <span className="text-white/80 text-sm">{content.results.clients[lang]}</span>
                <span className="text-2xl font-bold">{clients}</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b border-white/20">
                <span className="text-white/80 text-sm">{content.results.revenue[lang]}</span>
                <span className="text-2xl font-bold">{revenue.toLocaleString()}€</span>
              </div>

              {/* Investment & ROI */}
              <div className="flex justify-between items-center pb-3 border-b border-white/20">
                <span className="text-white/80 text-sm">{content.results.investment[lang]}</span>
                <span className="text-2xl font-bold">-{investment.toLocaleString()}€</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b border-white/20">
                <span className="text-white/80 text-sm">{content.results.netProfit[lang]}</span>
                <span className={`text-2xl font-bold ${netProfit >= 0 ? 'text-emerald-300' : 'text-red-300'}`}>
                  {netProfit >= 0 ? '+' : ''}{netProfit.toLocaleString()}€
                </span>
              </div>
              <div className="flex justify-between items-center pb-4">
                <span className="text-white font-semibold">{content.results.roiMultiple[lang]}</span>
                <span className={`text-3xl font-black ${roiMultiple >= 1 ? 'text-emerald-300' : 'text-red-300'}`}>
                  {roiMultiple.toFixed(1)}x
                </span>
              </div>

              <div className="bg-white/10 rounded-xl p-5">
                <p className="text-white/90 text-sm mb-4 text-center leading-relaxed">
                  {content.results.ctaMessage[lang]}
                </p>
                <a
                  href="https://cal.com/sparkflow/decouverte"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full bg-white text-spark hover:bg-gray-100 px-6 py-3 rounded-lg font-bold text-center transition-colors"
                >
                  {content.results.ctaButton[lang]}
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Disclaimer */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 flex items-start gap-3 p-6 bg-amber-50 border border-amber-200 rounded-xl"
        >
          <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-amber-900 leading-relaxed">
            <span className="font-semibold">{content.importantNote[lang]} :</span> {content.disclaimer[lang]}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
