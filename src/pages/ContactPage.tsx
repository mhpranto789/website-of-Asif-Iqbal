import React, { useState, useEffect } from 'react';
import { Language, EnquiryCategory, ContactFormData } from '../types';
import { translations } from '../data/translations';
import { assetConfig } from '../data/assetConfig';
import { Send, Copy, Check, Mail, AlertCircle, Info } from 'lucide-react';
import { ScrollSection, ScrollReveal } from '../components/ScrollReveal';

interface ContactPageProps {
  initialCategory?: EnquiryCategory;
  language: Language;
}

export const ContactPage: React.FC<ContactPageProps> = ({ initialCategory = 'business', language }) => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    organisation: '',
    enquiryType: initialCategory,
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [copiedDraft, setCopiedDraft] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionSuccess, setSubmissionSuccess] = useState(false);
  const [generatedDraftText, setGeneratedDraftText] = useState<string | null>(null);

  const t = translations[language].contact;

  // Sync category if navigated with pre-selection
  useEffect(() => {
    if (initialCategory) {
      setFormData((prev) => ({ ...prev, enquiryType: initialCategory }));
    }
  }, [initialCategory]);

  const validate = (): boolean => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) {
      errs.name = t.errors.nameRequired;
    }
    if (!formData.email.trim() || !formData.email.includes('@')) {
      errs.email = t.errors.emailInvalid;
    }
    if (!formData.message.trim()) {
      errs.message = t.errors.messageRequired;
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const generateDraft = () => {
    const categoryLabel = t.categories[formData.enquiryType];
    return [
      `TO: ${assetConfig.recipientEmail}`,
      `SUBJECT: Inquiry: ${categoryLabel} — ${formData.name}`,
      `----------------------------------------------------`,
      `NAME: ${formData.name}`,
      `EMAIL: ${formData.email}`,
      `ORGANISATION: ${formData.organisation || 'N/A'}`,
      `ENQUIRY CATEGORY: ${categoryLabel}`,
      `DATE: ${new Date().toLocaleDateString()}`,
      `----------------------------------------------------`,
      `MESSAGE:`,
      formData.message,
    ].join('\n');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const draft = generateDraft();
    setGeneratedDraftText(draft);

    if (assetConfig.contactEndpointUrl) {
      setIsSubmitting(true);
      try {
        const res = await fetch(assetConfig.contactEndpointUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        });
        if (res.ok) {
          setSubmissionSuccess(true);
        } else {
          setErrors({ submit: `${t.errors.networkError} (Draft generated below for manual copy/sending).` });
          setSubmissionSuccess(true);
        }
      } catch {
        setErrors({ submit: `${t.errors.networkError} (Draft generated below for manual copy/sending).` });
        setSubmissionSuccess(true);
      } finally {
        setIsSubmitting(false);
      }
    } else {
      setSubmissionSuccess(true);
    }
  };

  const handleCopyDraft = () => {
    if (!generatedDraftText) {
      const draft = generateDraft();
      setGeneratedDraftText(draft);
      navigator.clipboard.writeText(draft);
    } else {
      navigator.clipboard.writeText(generatedDraftText);
    }
    setCopiedDraft(true);
    setTimeout(() => setCopiedDraft(false), 3000);
  };

  const handleOpenMailClient = () => {
    const categoryLabel = t.categories[formData.enquiryType];
    const subject = encodeURIComponent(`Inquiry: ${categoryLabel} — ${formData.name}`);
    const body = encodeURIComponent(
      `From: ${formData.name}\nOrganisation: ${formData.organisation || 'N/A'}\nEmail: ${formData.email}\nCategory: ${categoryLabel}\n\nMessage:\n${formData.message}`
    );
    window.location.href = `mailto:${assetConfig.recipientEmail}?subject=${subject}&body=${body}`;
  };

  const handleClear = () => {
    setFormData({
      name: '',
      email: '',
      organisation: '',
      enquiryType: 'business',
      message: '',
    });
    setErrors({});
    setSubmissionSuccess(false);
    setGeneratedDraftText(null);
  };

  const inputBase =
    'w-full bg-[#FAFAF8] border p-3.5 text-sm text-[#141413] placeholder:text-[#8A8882] focus:outline-none focus:border-[#A67C37] transition-colors';

  return (
    <div className="bg-[#FAFAF8] text-[#141413] space-y-12 sm:space-y-16 lg:space-y-20 py-10 sm:py-14 lg:py-20 pb-20 sm:pb-28">
      {/* Header */}
      <ScrollSection className="max-w-[1280px] mx-auto px-4 sm:px-8">
        <div className="max-w-3xl space-y-4 sm:space-y-5 pb-8 sm:pb-10 border-b border-[#E8E6E1]">
          <div className="text-[11px] uppercase tracking-[0.22em] text-[#A67C37] font-medium">
            {language === 'en' ? 'Correspondence Desk' : 'সরাসরি যোগাযোগ'}
          </div>
          <h1 className="font-display text-[34px] sm:text-5xl lg:text-[56px] font-medium text-[#141413] tracking-[-0.02em] leading-[1.08]">
            {t.title}
          </h1>
          <p className="text-sm sm:text-base text-[#575550] leading-relaxed max-w-2xl">
            {t.subtitle}
          </p>
        </div>
      </ScrollSection>

      {/* Main Form Section */}
      <ScrollSection className="max-w-[1280px] mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          {/* Left Form (7 cols) */}
          <ScrollReveal className="lg:col-span-7 bg-white border border-[#E8E6E1] p-5 sm:p-10 space-y-6 sm:space-y-8">
            {!assetConfig.contactEndpointUrl && (
              <div className="p-4 bg-[#F3F2EE] border border-[#E8E6E1] flex items-start gap-3 text-xs text-[#575550]">
                <Info className="w-4 h-4 text-[#A67C37] shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <span className="font-semibold text-[#141413] block">
                    {t.previewNoticeTitle}
                  </span>
                  <p className="leading-relaxed">
                    {t.previewNoticeText}
                  </p>
                </div>
              </div>
            )}

            {errors.submit && (
              <div className="p-4 bg-[#F9ECEA] border border-[#D8A59E] text-xs text-[#8C2F23] flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errors.submit}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Category Select */}
              <div className="space-y-2">
                <label className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#575550] block">
                  {t.labels.category}
                </label>
                <select
                  value={formData.enquiryType}
                  onChange={(e) => setFormData({ ...formData, enquiryType: e.target.value as EnquiryCategory })}
                  className={`${inputBase} border-[#DCD9D2]`}
                >
                  <option value="business">{t.categories.business}</option>
                  <option value="speaking">{t.categories.speaking}</option>
                  <option value="creative">{t.categories.creative}</option>
                  <option value="media">{t.categories.media}</option>
                  <option value="other">{t.categories.other}</option>
                </select>
              </div>

              {/* Name & Email Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#575550] block">
                    {t.labels.name} *
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => {
                      setFormData({ ...formData, name: e.target.value });
                      if (errors.name) setErrors({ ...errors, name: '' });
                    }}
                    placeholder={t.placeholders.name}
                    className={`${inputBase} ${errors.name ? 'border-[#A63A2B]' : 'border-[#DCD9D2]'}`}
                  />
                  {errors.name && <span className="text-xs text-[#A63A2B]">{errors.name}</span>}
                </div>

                <div className="space-y-2">
                  <label className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#575550] block">
                    {t.labels.email} *
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => {
                      setFormData({ ...formData, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: '' });
                    }}
                    placeholder={t.placeholders.email}
                    className={`${inputBase} ${errors.email ? 'border-[#A63A2B]' : 'border-[#DCD9D2]'}`}
                  />
                  {errors.email && <span className="text-xs text-[#A63A2B]">{errors.email}</span>}
                </div>
              </div>

              {/* Organisation */}
              <div className="space-y-2">
                <label className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#575550] block">
                  {t.labels.organisation}
                </label>
                <input
                  type="text"
                  value={formData.organisation}
                  onChange={(e) => setFormData({ ...formData, organisation: e.target.value })}
                  placeholder={t.placeholders.organisation}
                  className={`${inputBase} border-[#DCD9D2]`}
                />
              </div>

              {/* Message */}
              <div className="space-y-2">
                <label className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#575550] block">
                  {t.labels.message} *
                </label>
                <textarea
                  rows={6}
                  value={formData.message}
                  onChange={(e) => {
                    setFormData({ ...formData, message: e.target.value });
                    if (errors.message) setErrors({ ...errors, message: '' });
                  }}
                  placeholder={t.placeholders.message}
                  className={`${inputBase} resize-y ${errors.message ? 'border-[#A63A2B]' : 'border-[#DCD9D2]'}`}
                />
                {errors.message && <span className="text-xs text-[#A63A2B]">{errors.message}</span>}
              </div>

              {/* Form Actions */}
              <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-5">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary w-full sm:w-auto"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>
                    {assetConfig.contactEndpointUrl ? t.labels.submitProduction : t.labels.submitPreview}
                  </span>
                </button>

                {(formData.name || formData.message) && (
                  <button
                    type="button"
                    onClick={handleClear}
                    className="min-h-[44px] px-2 text-xs uppercase tracking-[0.14em] text-[#6E6C66] hover:text-[#141413] font-medium cursor-pointer transition-colors"
                  >
                    {t.labels.clearForm}
                  </button>
                )}
              </div>
            </form>

            {/* Generated Draft Drawer */}
            {submissionSuccess && generatedDraftText && (
              <div className="p-4 sm:p-6 bg-[#121211] text-[#FAFAF8] space-y-4 border border-[#262522]">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#262522] pb-3.5">
                  <span className="text-xs uppercase tracking-[0.16em] text-[#C9A461] font-medium">
                    {t.success.draftGenerated}
                  </span>
                  <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
                    <button
                      type="button"
                      onClick={handleCopyDraft}
                      className="flex-1 sm:flex-none min-h-[42px] px-3 py-2 bg-[#FAFAF8] text-[#141413] text-xs font-medium hover:bg-[#E8E6E1] inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                    >
                      {copiedDraft ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#A67C37]" />
                          <span>{t.labels.draftCopied}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>{t.labels.copyDraft}</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={handleOpenMailClient}
                      className="flex-1 sm:flex-none min-h-[42px] px-3 py-2 bg-[#C9A461] text-[#141413] text-xs font-semibold hover:bg-[#D6B476] inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>{t.labels.openEmailClient}</span>
                    </button>
                  </div>
                </div>

                <pre className="font-sans tabular-nums text-xs text-[#D6D3CD] whitespace-pre-wrap bg-[#1B1A18] border border-[#262522] p-3.5 sm:p-4 overflow-x-auto leading-relaxed">
                  {generatedDraftText}
                </pre>
              </div>
            )}
          </ScrollReveal>

          {/* Right Directory (5 cols) */}
          <ScrollReveal delay={0.1} className="lg:col-span-5 space-y-5 sm:space-y-6">
            <div className="p-5 sm:p-9 bg-[#121211] text-[#FAFAF8] border border-[#262522] space-y-5 sm:space-y-6">
              <div className="space-y-1.5">
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#C9A461] font-medium block">
                  {language === 'en' ? 'Office Directory' : 'সরাসরি মাধ্যম'}
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#FAFAF8]">
                  {language === 'en' ? 'Where to Direct Inquiries' : 'নির্দিষ্ট বিষয়ভিত্তিক যোগাযোগ'}
                </h2>
              </div>

              <div className="divide-y divide-[#262522] text-xs text-[#A5A29B]">
                <div className="py-4 first:pt-0">
                  <span className="font-medium text-[#FAFAF8] block pb-1">
                    {language === 'en' ? 'Enterprise Consulting' : 'প্রাতিষ্ঠানিক রূপান্তর'}
                  </span>
                  <p className="leading-relaxed">
                    {language === 'en'
                      ? 'Executive transformation briefs through Achieve Consulting.'
                      : 'অ্যাচিভ কনসাল্টিংয়ের মাধ্যমে শীর্ষ ব্যবস্থাপনা পরামর্শ।'}
                  </p>
                </div>

                <div className="py-4">
                  <span className="font-medium text-[#FAFAF8] block pb-1">
                    {language === 'en' ? 'Speaking & Keynotes' : 'বক্তৃতা ও কি-নোট'}
                  </span>
                  <p className="leading-relaxed">
                    {language === 'en'
                      ? 'University lectures, corporate retreats, and industry summits.'
                      : 'বিশ্ববিদ্যালয় সেমিনার ও জাতীয় সম্মেলন।'}
                  </p>
                </div>

                <div className="py-4">
                  <span className="font-medium text-[#FAFAF8] block pb-1">
                    {language === 'en' ? 'Songwriting & Music' : 'গীতিরচনা ও প্রযোজনা'}
                  </span>
                  <p className="leading-relaxed">
                    {language === 'en'
                      ? 'Collaborations with composers, artists, and Gaanchill releases.'
                      : 'গানচিল মিউজিক ও নতুন গানের প্রযোজনা।'}
                  </p>
                </div>

                <div className="pt-4">
                  <span className="font-medium text-[#FAFAF8] block pb-1">
                    {language === 'en' ? 'Artisan Craft & ASIX' : 'ঐতিহ্যবাহী কারুশিল্প'}
                  </span>
                  <p className="leading-relaxed">
                    {language === 'en'
                      ? 'International buyer inquiries for authentic Bangladeshi handlooms.'
                      : 'আন্তর্জাতিক ক্রেতা ও দেশীয় পণ্যের রপ্তানি বাজার।'}
                  </p>
                </div>
              </div>
            </div>

            <div className="p-5 sm:p-7 bg-[#F3F2EE] border border-[#E8E6E1] space-y-2 text-xs text-[#575550]">
              <span className="font-semibold text-[#141413] uppercase tracking-[0.16em] block">
                {language === 'en' ? 'Confidentiality & Response' : 'গোপনীয়তা ও উত্তর'}
              </span>
              <p className="leading-relaxed">
                {language === 'en'
                  ? 'All inquiries are reviewed thoughtfully. Commercial briefs remain confidential under standard executive discretion.'
                  : 'সকল বার্তা গুরুত্বের সাথে পর্যালোচনা করা হয়। প্রাতিষ্ঠানিক তথ্যের পূর্ণ গোপনীয়তা বজায় রাখা হয়।'}
              </p>
            </div>
          </ScrollReveal>
        </div>
      </ScrollSection>
    </div>
  );
};
