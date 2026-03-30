import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calculator, TrendingUp, AlertCircle } from 'lucide-react';
import type { Lang } from '../App';

interface ROICalculatorProps {
  lang: Lang;
}

type Plan = 'starter' | 'business';

export default function ROICalculator({ lang }: ROICalculatorProps) {
  const [plan, setPlan] = useState<Plan>('starter');
  const [employees, setEmployees] = useState(5);
  const [hoursSaved, setHoursSaved] = useState(5);
  const [hourlyCost, setHourlyCost] = useState(35);
  const [months, setMonths] = useState(6);

  const planPrices: Record<Plan, number> = {
    starter: 750,
    business: 1450,
  };

  const planLabels: Record<Plan, { FR: string; EN: string }> = {
    starter: { FR: 'Starter (750€/mois)', EN: 'Starter (€750/mo)' },
    business: { FR: 'Business (1 450€/mois)', EN: 'Business (€1,450/mo)' },
  };

  const content = {
    title: { FR: 'Calculateur de ROI', EN: 'ROI Calculator' },
    subtitle: {
      FR: 'Estimez le retour sur investissement réel de vos automatisations avec Sparkflow',
      EN: 'Estimate the real ROI of your automations with Sparkflow'
    },
    disclaimer: {
      FR: 'Ces résultats sont des estimations basées sur les données fournies. Le ROI réel dépend de la complexité de vos processus et du nombre d\'automatisations déployées.',
      EN: 'These results are estimates based on the data provided. Actual ROI depends on your process complexity and the number of automations deployed.'
    },
    inputs: {
      plan: { FR: 'Formule Sparkflow', EN: 'Sparkflow plan' },
      employees: { FR: 'Nombre d\'employés concernés', EN: 'Number of affected employees' },
      hoursSaved: { FR: 'Heures manuelles économisées par employé/semaine', EN: 'Manual hours saved per employee/week' },
      hourlyCost: { FR: 'Coût horaire moyen d\'un employé (€)', EN: 'Average hourly employee cost (€)' },
      months: { FR: 'Nombre de mois', EN: 'Number of months' },
    },
    results: {
      title: { FR: 'Résultats estimés', EN: 'Estimated results' },
      hoursSavedMonth: { FR: 'Heures économisées/mois', EN: 'Hours saved/month' },
      monthlySavings: { FR: 'Économie mensuelle', EN: 'Monthly savings' },
      totalInvestment: { FR: 'Investissement total', EN: 'Total investment' },
      totalSavings: { FR: 'Économie totale', EN: 'Total savings' },
      netROI: { FR: 'ROI net', EN: 'Net ROI' },
      roiMultiple: { FR: 'ROI multiple', EN: 'ROI multiple' },
      ctaMessage: {
        FR: 'Envie de connaître votre ROI réel ? Réservez un appel pour obtenir une estimation personnalisée.',
        EN: 'Want to know your real ROI? Book a call to get a personalized estimate.'
      },
      ctaButton: {
        FR: 'Prendre rendez-vous',
        EN: 'Book a meeting'
      }
    },
    parametersTitle: { FR: 'Vos paramètres', EN: 'Your parameters' },
    importantNote: { FR: 'Note importante', EN: 'Important note' }
  };

  // Calculs
  const totalHoursSavedPerMonth = Math.round(employees * hoursSaved * 4.33);
  const monthlySavings = Math.round(totalHoursSavedPerMonth * hourlyCost);
  const totalInvestment = planPrices[plan] * months;
  const totalSavings = monthlySavings * months;
  const netROI = totalSavings - totalInvestment;
  const roiMultiple = totalInvestment > 0 ? totalSavings / totalInvestment : 0;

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
                  {(['starter', 'business'] as Plan[]).map((p) => (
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

              {/* Employees */}
              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  {content.inputs.employees[lang]}
                </label>
                <input
                  type="range"
                  min="1"
                  max="50"
                  step="1"
                  value={employees}
                  onChange={(e) => setEmployees(Number(e.target.value))}
                  className="w-full h-2 bg-border rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-spark"
                />
                <div className="text-right text-2xl font-bold text-spark mt-2">{employees}</div>
              </div>

              {/* Hours saved per employee/week */}
              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  {content.inputs.hoursSaved[lang]}
                </label>
                <input
                  type="range"
                  min="1"
                  max="20"
                  step="1"
                  value={hoursSaved}
                  onChange={(e) => setHoursSaved(Number(e.target.value))}
                  className="w-full h-2 bg-border rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-spark"
                />
                <div className="text-right text-2xl font-bold text-spark mt-2">{hoursSaved}h</div>
              </div>

              {/* Hourly cost */}
              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  {content.inputs.hourlyCost[lang]}
                </label>
                <input
                  type="range"
                  min="15"
                  max="100"
                  step="5"
                  value={hourlyCost}
                  onChange={(e) => setHourlyCost(Number(e.target.value))}
                  className="w-full h-2 bg-border rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-spark"
                />
                <div className="text-right text-2xl font-bold text-spark mt-2">{hourlyCost}€</div>
              </div>

              {/* Months */}
              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  {content.inputs.months[lang]}
                </label>
                <input
                  type="range"
                  min="1"
                  max="12"
                  step="1"
                  value={months}
                  onChange={(e) => setMonths(Number(e.target.value))}
                  className="w-full h-2 bg-border rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-spark"
                />
                <div className="text-right text-2xl font-bold text-spark mt-2">{months}</div>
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
                <span className="text-white/80 text-sm">{content.results.hoursSavedMonth[lang]}</span>
                <span className="text-2xl font-bold">{totalHoursSavedPerMonth.toLocaleString()}h</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b border-white/20">
                <span className="text-white/80 text-sm">{content.results.monthlySavings[lang]}</span>
                <span className="text-2xl font-bold">{monthlySavings.toLocaleString()}€</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b border-white/20">
                <span className="text-white/80 text-sm">{content.results.totalInvestment[lang]}</span>
                <span className="text-2xl font-bold">-{totalInvestment.toLocaleString()}€</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b border-white/20">
                <span className="text-white/80 text-sm">{content.results.totalSavings[lang]}</span>
                <span className="text-2xl font-bold">{totalSavings.toLocaleString()}€</span>
              </div>

              {/* Net ROI & Multiple */}
              <div className="flex justify-between items-center pb-3 border-b border-white/20">
                <span className="text-white/80 text-sm">{content.results.netROI[lang]}</span>
                <span className={`text-2xl font-bold ${netROI >= 0 ? 'text-emerald-300' : 'text-red-300'}`}>
                  {netROI >= 0 ? '+' : ''}{netROI.toLocaleString()}€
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
