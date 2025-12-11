import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertCircle, RefreshCw, TrendingDown, Code2, TrendingUp, BarChart3 } from 'lucide-react';

const tabs = [
  {
    id: 'returns',
    icon: RefreshCw,
    title: '30% Return Rate',
    stat: '30%',
    subtitle: 'The Hidden Cost of Uncertainty',
    color: 'text-destructive',
    bgColor: 'bg-destructive/10',
    content: {
      description: 'Fashion and eyewear see the highest return rates due to poor fit visualization. Customers can\'t truly experience products before buying.',
      keyStat: 'Average return rate for fashion/eyewear',
      problems: [
        'Size and fit uncertainty drives returns',
        'Color perception varies on different screens',
        'Material texture impossible to judge online',
        'Costly return shipping and processing',
      ],
      impacts: [
        { label: 'Lost Revenue', value: 'High', color: 'text-destructive' },
        { label: 'Customer Satisfaction', value: 'Low', color: 'text-warning' },
        { label: 'Operational Costs', value: 'Rising', color: 'text-destructive' },
      ],
    },
  },
  {
    id: 'conversion',
    icon: TrendingDown,
    title: 'Low Conversion',
    stat: '2.86%',
    subtitle: 'Static Images Fall Short',
    color: 'text-warning',
    bgColor: 'bg-warning/10',
    content: {
      description: 'Static product images fail to engage customers and drive purchase decisions. Shoppers need interactive experiences to build confidence.',
      keyStat: 'Average e-commerce conversion rate',
      problems: [
        'Limited product interaction reduces engagement',
        'Lack of scale and context understanding',
        'Difficulty imagining product in real environment',
        'Missing emotional connection with products',
      ],
      impacts: [
        { label: 'Lost Revenue', value: 'High', color: 'text-destructive' },
        { label: 'Customer Satisfaction', value: 'Low', color: 'text-warning' },
        { label: 'Operational Costs', value: 'Rising', color: 'text-destructive' },
      ],
    },
  },
  {
    id: 'complexity',
    icon: Code2,
    title: 'Dev Complexity',
    stat: '6-12mo',
    subtitle: 'Technical Implementation Barriers',
    color: 'text-accent',
    bgColor: 'bg-accent/10',
    content: {
      description: 'Implementing AR requires significant technical resources and development time. Most teams lack AR expertise and infrastructure.',
      keyStat: 'Months typical AR development time',
      problems: [
        'Specialized AR development skills required',
        'Complex 3D model optimization and hosting',
        'Cross-platform compatibility challenges',
        'Ongoing maintenance and updates needed',
      ],
      impacts: [
        { label: 'Lost Revenue', value: 'High', color: 'text-destructive' },
        { label: 'Customer Satisfaction', value: 'Low', color: 'text-warning' },
        { label: 'Operational Costs', value: 'Rising', color: 'text-destructive' },
      ],
    },
  },
];

const ProblemSection = () => {
  const [activeTab, setActiveTab] = useState('returns');
  const activeContent = tabs.find((t) => t.id === activeTab)!;

  return (
    <section className="py-20 bg-background" id="product">
      <div className="section-container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-destructive/10 text-destructive px-4 py-2 rounded-full text-sm font-medium mb-6">
            <AlertCircle size={16} />
            The Reality Check
          </div>
          <h2 className="text-section-mobile md:text-section mb-4">
            E-commerce's Biggest Challenge
          </h2>
          <p className="text-body-lg text-muted-foreground max-w-2xl mx-auto">
            Online shoppers can't truly experience products before buying, leading to high return rates and lost conversions.
          </p>
        </motion.div>

        {/* Tabs Layout */}
        <div className="grid lg:grid-cols-[340px_1fr] gap-8">
          {/* Tab Buttons */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-4"
          >
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`tab-button ${
                  activeTab === tab.id ? 'tab-button-active' : 'tab-button-inactive'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${tab.bgColor}`}>
                      <tab.icon size={20} className={tab.color} />
                    </div>
                    <div className="text-left">
                      <p className={`font-semibold ${activeTab === tab.id ? 'text-destructive' : 'text-foreground'}`}>
                        {tab.title}
                      </p>
                      <p className="text-sm text-muted-foreground">{tab.subtitle}</p>
                    </div>
                  </div>
                  <span className="text-xl font-bold text-muted-foreground">{tab.stat}</span>
                </div>
              </button>
            ))}
          </motion.div>

          {/* Tab Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="bg-card rounded-2xl border border-border p-6 md:p-8"
            >
              {/* Content Header */}
              <div className="flex items-start justify-between mb-6">
                <h3 className="text-2xl font-bold text-foreground">{activeContent.title}</h3>
                <span className="text-4xl md:text-5xl font-bold text-muted-foreground/30">
                  {activeContent.content.keyStat.includes('30') ? '30%' : activeContent.stat}
                </span>
              </div>

              {/* Description */}
              <p className="text-muted-foreground mb-6">{activeContent.content.description}</p>

              {/* Key Stat */}
              <div className="flex items-center gap-2 text-destructive mb-8">
                <TrendingUp size={18} />
                <span className="font-medium">{activeContent.content.keyStat}</span>
              </div>

              {/* Problems Grid */}
              <div className="grid sm:grid-cols-2 gap-4 mb-8">
                {activeContent.content.problems.map((problem, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="p-1 rounded-full bg-destructive/10 mt-0.5">
                      <AlertCircle size={14} className="text-destructive" />
                    </div>
                    <span className="text-sm text-muted-foreground">{problem}</span>
                  </div>
                ))}
              </div>

              {/* Business Impact */}
              <div className="bg-muted rounded-xl p-4">
                <div className="flex items-center gap-2 mb-4">
                  <BarChart3 size={18} className="text-foreground" />
                  <span className="font-semibold text-foreground">Business Impact</span>
                </div>
                <div className="space-y-3">
                  {activeContent.content.impacts.map((impact, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">{impact.label}</span>
                      <span className={`text-sm font-semibold ${impact.color}`}>{impact.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
