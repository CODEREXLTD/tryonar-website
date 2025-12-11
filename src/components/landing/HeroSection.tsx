import { motion } from 'framer-motion';
import { Play, Eye, TrendingUp, RefreshCw, Zap, Camera, Maximize2 } from 'lucide-react';

interface HeroSectionProps {
  onOpenModal: () => void;
}

const HeroSection = ({ onOpenModal }: HeroSectionProps) => {
  const benefits = [
    { icon: TrendingUp, label: '94% Higher', sublabel: 'Conversion', color: 'text-success' },
    { icon: RefreshCw, label: '64% Fewer', sublabel: 'Returns', color: 'text-warning' },
    { icon: Zap, label: '3-Tap', sublabel: 'Setup', color: 'text-primary' },
  ];

  const platforms = ['Shopify', 'WooCommerce', 'Magento', 'BigCommerce'];

  return (
    <section className="min-h-screen pt-20 md:pt-24 pb-16 flex items-center bg-gradient-to-br from-muted/50 via-background to-accent/5">
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {/* Main Headline */}
            <div className="space-y-2">
              <h1 className="text-hero-mobile md:text-hero">
                <span className="text-foreground">AR for Everyone,</span>
                <br />
                <span className="gradient-text">Not Just Tech Giants</span>
              </h1>
            </div>

            {/* Subheadline */}
            <p className="text-body-lg text-muted-foreground max-w-xl">
              Transform your e-commerce store with 3-tap AR integration. Let customers try before they buy, 
              reduce returns by 64%, and boost conversions by 94% with our no-code AR solution.
            </p>

            {/* Benefits Row */}
            <div className="flex flex-wrap gap-6 md:gap-8">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={benefit.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className={`p-2 rounded-lg bg-muted ${benefit.color}`}>
                    <benefit.icon size={20} />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{benefit.label}</p>
                    <p className="text-sm text-muted-foreground">{benefit.sublabel}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                onClick={onOpenModal}
                className="btn-primary flex items-center justify-center gap-2"
              >
                <Play size={18} fill="currentColor" />
                Start Free Trial
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="btn-secondary flex items-center justify-center gap-2"
              >
                <Eye size={18} />
                Watch Demo
              </motion.button>
            </motion.div>

            {/* Trust Section */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="pt-6 border-t border-border"
            >
              <p className="text-sm text-muted-foreground mb-4">Trusted by leading brands worldwide</p>
              <div className="flex flex-wrap items-center gap-6 md:gap-8">
                {platforms.map((platform) => (
                  <span
                    key={platform}
                    className="text-muted-foreground/60 font-semibold text-sm md:text-base"
                  >
                    {platform}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column - AR Preview */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            {/* Floating Badges */}
            <motion.div
              animate={{ y: [-5, 5, -5] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-2 -right-2 md:top-4 md:right-4 z-10"
            >
              <div className="bg-success text-primary-foreground px-3 py-1.5 rounded-full text-sm font-semibold shadow-lg">
                +94% Conversion
              </div>
              <p className="text-xs text-muted-foreground mt-1 text-right">Live AR Preview</p>
            </motion.div>

            {/* Browser Mockup */}
            <div className="bg-card rounded-2xl shadow-xl border border-border overflow-hidden">
              {/* Browser Bar */}
              <div className="bg-muted px-4 py-3 flex items-center gap-2 border-b border-border">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-destructive/80" />
                  <div className="w-3 h-3 rounded-full bg-warning" />
                  <div className="w-3 h-3 rounded-full bg-success" />
                </div>
                <div className="flex-1 mx-4">
                  <div className="bg-background rounded px-3 py-1 text-xs text-muted-foreground">
                    tryonar.net/preview
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 relative">
                {/* AR Ready Badge */}
                <div className="absolute top-2 right-2">
                  <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-medium">
                    AR Ready
                  </span>
                </div>

                {/* Product Image Placeholder */}
                <div className="bg-gradient-to-br from-muted to-muted/50 rounded-xl h-48 md:h-64 flex items-center justify-center relative mb-4">
                  <div className="text-6xl">💍</div>
                  <button className="absolute top-2 left-2 p-1.5 bg-background/80 rounded-lg hover:bg-background transition-colors">
                    <Maximize2 size={16} className="text-muted-foreground" />
                  </button>
                </div>

                {/* Product Info */}
                <div className="space-y-3">
                  <div>
                    <h3 className="font-bold text-lg text-foreground">Diamond Ring</h3>
                    <p className="text-sm text-muted-foreground">Jewelry</p>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-semibold flex items-center justify-center gap-2"
                  >
                    <Camera size={18} />
                    Try in AR
                  </motion.button>
                </div>
              </div>
            </div>

            {/* Bottom Badge */}
            <motion.div
              animate={{ y: [5, -5, 5] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute -bottom-2 -left-2 md:bottom-8 md:left-0 z-10"
            >
              <div className="bg-warning text-primary-foreground px-3 py-1.5 rounded-full text-sm font-semibold shadow-lg">
                -64% Returns
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
