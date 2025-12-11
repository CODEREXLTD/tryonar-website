import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Store, Sparkles, TrendingUp, ArrowDownRight } from 'lucide-react';

const stats = [
  { icon: Store, value: 10000, suffix: '+', label: 'Active Stores' },
  { icon: Sparkles, value: 50, suffix: 'M+', label: 'AR Interactions' },
  { icon: TrendingUp, value: 94, suffix: '%', label: 'Avg Conversion Lift' },
  { icon: ArrowDownRight, value: 64, suffix: '%', label: 'Return Reduction' },
];

const AnimatedCounter = ({ value, suffix }: { value: number; suffix: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;

    const duration = 2000;
    const steps = 60;
    const stepValue = value / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += stepValue;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}{suffix}
    </span>
  );
};

const StatsSection = () => {
  return (
    <section className="py-20 bg-muted">
      <div className="section-container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-section-mobile md:text-section mb-4">
            Trusted by Industry Leaders
          </h2>
          <p className="text-body-lg text-muted-foreground max-w-2xl mx-auto">
            Join thousands of successful stores. See how leading e-commerce brands are transforming their customer experience with TryonAR.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="bg-card rounded-2xl p-6 border border-border text-center card-hover"
            >
              <div className="inline-flex p-3 rounded-xl bg-primary/10 mb-4">
                <stat.icon size={28} className="text-primary" />
              </div>
              <p className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="text-muted-foreground font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
