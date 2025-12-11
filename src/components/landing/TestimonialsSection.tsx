import { motion } from 'framer-motion';
import { Quote, Star, TrendingUp, ArrowDownRight, ThumbsUp, Glasses, Scan, Eye, Sparkles } from 'lucide-react';

const testimonials = [
  {
    quote: "TryonAR transformed our sunglasses business. Within 3 months of implementation, our return rate dropped by 68% and customer satisfaction scores hit an all-time high.",
    author: "Sarah Chen",
    role: "E-commerce Director",
    company: "Fashion Forward",
    industry: "Fashion Industry Success Story",
    metrics: [
      { icon: TrendingUp, value: '+127%', label: 'conversion' },
      { icon: ArrowDownRight, value: '-68%', label: 'returns' },
      { icon: ThumbsUp, value: '4.9/5', label: 'satisfaction' },
    ],
  },
  {
    quote: "The virtual try-on experience has completely changed how our customers shop for eyewear online. The technology is seamless and the results speak for themselves.",
    author: "Michael Torres",
    role: "CTO",
    company: "OptiVision",
    industry: "Eyewear Innovation",
    metrics: [
      { icon: TrendingUp, value: '+156%', label: 'conversion' },
      { icon: ArrowDownRight, value: '-72%', label: 'returns' },
      { icon: ThumbsUp, value: '4.8/5', label: 'satisfaction' },
    ],
  },
];

const eyewearFeatures = [
  { icon: Scan, label: 'Face shape analysis' },
  { icon: Eye, label: 'Prescription lens preview' },
  { icon: Glasses, label: 'Real-time frame try-on' },
  { icon: Sparkles, label: 'Style recommendations' },
];

const TestimonialsSection = () => {
  return (
    <section className="py-20 bg-background" id="company">
      <div className="section-container">
        {/* Testimonials Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <h2 className="text-section-mobile md:text-section mb-4">
              What Our Customers Say
            </h2>
            <p className="text-body-lg text-muted-foreground max-w-2xl mx-auto">
              Real results from real businesses transforming their customer experience.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.author}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-card rounded-2xl p-6 md:p-8 border border-border card-hover"
              >
                {/* Industry Tag */}
                <span className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-medium mb-4">
                  {testimonial.industry}
                </span>

                {/* Quote */}
                <div className="relative mb-6">
                  <Quote size={32} className="text-primary/20 absolute -top-2 -left-2" />
                  <p className="text-foreground italic pl-6">{testimonial.quote}</p>
                </div>

                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} className="text-warning fill-warning" />
                  ))}
                </div>

                {/* Author */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-primary-foreground font-bold">
                    {testimonial.author.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.author}</p>
                    <p className="text-sm text-muted-foreground">
                      {testimonial.role}, {testimonial.company}
                    </p>
                  </div>
                </div>

                {/* Metrics */}
                <div className="flex flex-wrap gap-3">
                  {testimonial.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="flex items-center gap-2 bg-muted px-3 py-2 rounded-lg"
                    >
                      <metric.icon size={16} className="text-primary" />
                      <span className="font-semibold text-foreground">{metric.value}</span>
                      <span className="text-xs text-muted-foreground">{metric.label}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Eyewear Feature Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-3xl p-8 md:p-12"
        >
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                Try on glasses, sunglasses, and eyewear virtually
              </h3>
              <p className="text-muted-foreground mb-6">
                Our advanced face mapping technology lets customers see exactly how frames will look on their face, from any angle.
              </p>

              {/* Features */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                {eyewearFeatures.map((feature) => (
                  <div key={feature.label} className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <feature.icon size={18} className="text-primary" />
                    </div>
                    <span className="text-sm font-medium text-foreground">{feature.label}</span>
                  </div>
                ))}
              </div>

              {/* CTAs */}
              <div className="flex flex-wrap gap-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  className="btn-primary text-sm px-6 py-3"
                >
                  Eyewear AR
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  className="btn-secondary text-sm px-6 py-3"
                >
                  Live Demo
                </motion.button>
              </div>
            </div>

            {/* Visual */}
            <div className="relative">
              <div className="bg-card rounded-2xl p-6 shadow-xl border border-border">
                <div className="bg-gradient-to-br from-muted to-muted/50 rounded-xl h-48 flex items-center justify-center mb-4">
                  <span className="text-6xl">👓</span>
                </div>
                <div className="flex gap-2 justify-center">
                  {['👓', '🕶️', '🥽'].map((emoji, i) => (
                    <div
                      key={i}
                      className="w-12 h-12 bg-muted rounded-lg flex items-center justify-center cursor-pointer hover:bg-primary/10 transition-colors"
                    >
                      <span className="text-xl">{emoji}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 text-center"
        >
          <h3 className="text-xl md:text-2xl font-bold text-foreground mb-4">
            Don't see your industry? We've got you covered.
          </h3>
          <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
            Our flexible AR platform adapts to any product category. Contact us to discuss your specific needs.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="btn-primary"
          >
            Contact Sales
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
