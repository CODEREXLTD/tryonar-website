import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, ArrowLeft, Check, Loader2, AlertCircle, ExternalLink } from 'lucide-react';

interface TrialModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface FormData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  businessName: string;
  platform: string;
  storeUrl: string;
  apiKey: string;
}

const platforms = ['Shopify', 'WooCommerce', 'Magento', 'BigCommerce'];

const steps = [
  { id: 1, label: 'Account Setup' },
  { id: 2, label: 'Business Info' },
  { id: 3, label: 'Platform Integration' },
];

const TrialModal = ({ isOpen, onClose }: TrialModalProps) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [accessToken, setAccessToken] = useState('');
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    businessName: '',
    platform: 'Shopify',
    storeUrl: '',
    apiKey: '',
  });

  const validatePassword = (password: string) => {
    const hasUpperCase = /[A-Z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    const hasMinLength = password.length >= 8;
    return hasUpperCase && hasNumber && hasSpecialChar && hasMinLength;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setError('');
  };

  const handleStep1Submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword) {
      setError('Please fill in all fields');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (!validatePassword(formData.password)) {
      setError('Password must be at least 8 characters with 1 uppercase, 1 number, and 1 special character');
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch('https://api.tryonar.net/api/v1/auth/user/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password,
          role: 'admin',
          status: 'pending',
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Registration failed');
      }

      setAccessToken(data.access_token);
      localStorage.setItem('tryonar_token', data.access_token);
      setCurrentStep(2);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  const handleStep2Submit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.businessName) {
      setError('Please enter your business name');
      return;
    }

    setCurrentStep(3);
  };

  const handleStep3Submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (formData.platform !== 'Shopify') {
      setError('Currently only Shopify integration is available. Please select Shopify.');
      return;
    }

    if (!formData.storeUrl || !formData.apiKey) {
      setError('Please fill in all Shopify details');
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch('https://api.tryonar.net/api/v1/stores', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify({
          name: formData.businessName,
          platform: 'shopify',
          domain: formData.storeUrl,
          logoUrl: '/logos/shopify.svg',
          credentials: [
            {
              keyName: 'admin_api_token',
              keyValue: formData.apiKey,
            },
          ],
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Store connection failed');
      }

      // Success - redirect after delay
      setTimeout(() => {
        window.location.href = 'https://dashboard.tryonar.net/signin';
      }, 2000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    setCurrentStep(1);
    setFormData({
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      businessName: '',
      platform: 'Shopify',
      storeUrl: '',
      apiKey: '',
    });
    setError('');
    setAccessToken('');
    onClose();
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
      setError('');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/50 backdrop-blur-sm"
          onClick={handleClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3 }}
            className="relative w-full max-w-lg bg-card rounded-2xl shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
          >
            {/* Progress Bar */}
            <div className="h-1 bg-muted">
              <motion.div
                className="h-full bg-primary"
                initial={{ width: '33%' }}
                animate={{ width: `${(currentStep / 3) * 100}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>

            {/* Close Button */}
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 p-2 rounded-lg hover:bg-muted transition-colors"
              aria-label="Close modal"
            >
              <X size={20} className="text-muted-foreground" />
            </button>

            {/* Content */}
            <div className="p-8">
              {/* Step Indicator */}
              <div className="flex items-center justify-center gap-2 mb-6">
                {steps.map((step, index) => (
                  <div key={step.id} className="flex items-center">
                    <div className="flex flex-col items-center">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                          currentStep > step.id
                            ? 'bg-primary text-primary-foreground'
                            : currentStep === step.id
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-muted text-muted-foreground'
                        }`}
                      >
                        {currentStep > step.id ? <Check size={16} /> : step.id}
                      </div>
                      <span
                        className={`text-xs mt-1 ${
                          currentStep >= step.id ? 'text-primary font-medium' : 'text-muted-foreground'
                        }`}
                      >
                        {step.label}
                      </span>
                    </div>
                    {index < steps.length - 1 && (
                      <div
                        className={`w-8 h-1 rounded mx-1 mt-[-16px] ${
                          currentStep > step.id ? 'bg-primary' : 'bg-muted'
                        }`}
                      />
                    )}
                  </div>
                ))}
              </div>

              <AnimatePresence mode="wait">
                {currentStep === 1 && (
                  <motion.form
                    key="step1"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.3 }}
                    onSubmit={handleStep1Submit}
                    className="space-y-6"
                  >
                    <div className="text-center mb-6">
                      <h2 id="modal-title" className="text-2xl font-bold text-foreground">
                        Create your account
                      </h2>
                      <p className="text-muted-foreground mt-1">Start your free trial today</p>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-foreground mb-1.5">
                          Full Name
                        </label>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          value={formData.name}
                          onChange={handleInputChange}
                          className="input-field"
                          placeholder="John Doe"
                          required
                        />
                      </div>

                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-foreground mb-1.5">
                          Email
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className="input-field"
                          placeholder="you@company.com"
                          required
                        />
                      </div>

                      <div>
                        <label htmlFor="password" className="block text-sm font-medium text-foreground mb-1.5">
                          Password
                        </label>
                        <input
                          id="password"
                          name="password"
                          type="password"
                          value={formData.password}
                          onChange={handleInputChange}
                          className="input-field"
                          placeholder="Min 8 chars, 1 uppercase, 1 number, 1 special"
                          required
                        />
                      </div>

                      <div>
                        <label htmlFor="confirmPassword" className="block text-sm font-medium text-foreground mb-1.5">
                          Confirm Password
                        </label>
                        <input
                          id="confirmPassword"
                          name="confirmPassword"
                          type="password"
                          value={formData.confirmPassword}
                          onChange={handleInputChange}
                          className="input-field"
                          placeholder="Re-enter your password"
                          required
                        />
                      </div>
                    </div>

                    {error && (
                      <div className="flex items-center gap-2 text-destructive text-sm">
                        <AlertCircle size={16} />
                        {error}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={isLoading}
                      className="btn-primary w-full flex items-center justify-center gap-2"
                    >
                      {isLoading ? (
                        <Loader2 size={20} className="animate-spin" />
                      ) : (
                        <>
                          Continue
                          <ArrowRight size={18} />
                        </>
                      )}
                    </button>
                  </motion.form>
                )}

                {currentStep === 2 && (
                  <motion.form
                    key="step2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    onSubmit={handleStep2Submit}
                    className="space-y-6"
                  >
                    <div className="text-center mb-6">
                      <h2 className="text-2xl font-bold text-foreground">Business Information</h2>
                      <p className="text-muted-foreground mt-1">Tell us about your business</p>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <label htmlFor="businessName" className="block text-sm font-medium text-foreground mb-1.5">
                          Business Name
                        </label>
                        <input
                          id="businessName"
                          name="businessName"
                          type="text"
                          value={formData.businessName}
                          onChange={handleInputChange}
                          className="input-field"
                          placeholder="Your Store Name"
                          required
                        />
                      </div>
                    </div>

                    {error && (
                      <div className="flex items-center gap-2 text-destructive text-sm">
                        <AlertCircle size={16} />
                        {error}
                      </div>
                    )}

                    <div className="flex gap-3">
                      <button
                        type="button"
                        onClick={handleBack}
                        className="btn-secondary flex items-center justify-center gap-2"
                      >
                        <ArrowLeft size={18} />
                        Back
                      </button>
                      <button type="submit" className="btn-primary flex-1 flex items-center justify-center gap-2">
                        Continue
                        <ArrowRight size={18} />
                      </button>
                    </div>
                  </motion.form>
                )}

                {currentStep === 3 && (
                  <motion.form
                    key="step3"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    onSubmit={handleStep3Submit}
                    className="space-y-6"
                  >
                    <div className="text-center mb-6">
                      <h2 className="text-2xl font-bold text-foreground">Connect your store</h2>
                      <p className="text-muted-foreground mt-1">Link your e-commerce platform</p>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <label htmlFor="platform" className="block text-sm font-medium text-foreground mb-1.5">
                          Platform
                        </label>
                        <select
                          id="platform"
                          name="platform"
                          value={formData.platform}
                          onChange={handleInputChange}
                          className="input-field"
                        >
                          {platforms.map((p) => (
                            <option key={p} value={p}>
                              {p}
                            </option>
                          ))}
                        </select>
                      </div>

                      {formData.platform === 'Shopify' ? (
                        <>
                          <div>
                            <label htmlFor="storeUrl" className="block text-sm font-medium text-foreground mb-1.5">
                              Store URL
                            </label>
                            <input
                              id="storeUrl"
                              name="storeUrl"
                              type="text"
                              value={formData.storeUrl}
                              onChange={handleInputChange}
                              className="input-field"
                              placeholder="mystore.myshopify.com"
                            />
                          </div>

                          <div>
                            <label htmlFor="apiKey" className="block text-sm font-medium text-foreground mb-1.5">
                              Admin API Key
                            </label>
                            <input
                              id="apiKey"
                              name="apiKey"
                              type="text"
                              value={formData.apiKey}
                              onChange={handleInputChange}
                              className="input-field"
                              placeholder="shpat_..."
                            />
                            <a
                              href="https://shopify.dev/docs/api/admin-rest"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-sm text-primary hover:underline mt-2"
                            >
                              How to get your Shopify Admin API key
                              <ExternalLink size={14} />
                            </a>
                          </div>
                        </>
                      ) : (
                        <div className="bg-warning/10 border border-warning/30 rounded-lg p-4 text-sm text-warning">
                          Coming soon – Shopify integration is available now. Please select Shopify for instant setup.
                        </div>
                      )}
                    </div>

                    {error && (
                      <div className="flex items-center gap-2 text-destructive text-sm">
                        <AlertCircle size={16} />
                        {error}
                      </div>
                    )}

                    <div className="flex gap-3">
                      <button
                        type="button"
                        onClick={handleBack}
                        className="btn-secondary flex items-center justify-center gap-2"
                      >
                        <ArrowLeft size={18} />
                        Back
                      </button>
                      <button
                        type="submit"
                        disabled={isLoading}
                        className="btn-primary flex-1 flex items-center justify-center gap-2"
                      >
                        {isLoading ? <Loader2 size={20} className="animate-spin" /> : 'Complete Setup'}
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default TrialModal;
