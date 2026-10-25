import React, { useState } from 'react';
import { X, Upload, CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { ARTISTS_DATA } from '../data/artists';
import type { ConsultationFormData, ConsultationLead } from '../types';

interface BookingConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSaveLead: (lead: ConsultationLead) => void;
  initialData?: Partial<ConsultationFormData>;
}

export const BookingConsultationModal: React.FC<BookingConsultationModalProps> = ({
  isOpen,
  onClose,
  onSaveLead,
  initialData,
}) => {
  const [formData, setFormData] = useState<ConsultationFormData>({
    fullName: initialData?.fullName || '',
    phone: initialData?.phone || '',
    email: initialData?.email || '',
    preferredContact: initialData?.preferredContact || 'Text',
    tattooType: initialData?.tattooType || 'New Custom Piece',
    style: initialData?.style || 'Black & Grey Realism',
    preferredArtist: initialData?.preferredArtist || 'No Preference (Studio Recommendation)',
    placement: initialData?.placement || 'Outer Forearm',
    approxSize: initialData?.approxSize || 'Medium (4 - 7 inches)',
    colorType: initialData?.colorType || 'Black & Grey',
    conceptDescription: initialData?.conceptDescription || '',
    preferredDays: ['Friday', 'Saturday'],
    referenceImages: [
      'https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?auto=format&fit=crop&w=400&q=80',
    ],
    consentGiven: false,
  });

  const [formStep, setFormStep] = useState(1);
  const [submittedLeadId, setSubmittedLeadId] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleDayToggle = (day: string) => {
    setFormData((prev) => ({
      ...prev,
      preferredDays: prev.preferredDays.includes(day)
        ? prev.preferredDays.filter((d) => d !== day)
        : [...prev.preferredDays, day],
    }));
  };

  const handleSimulateAddImage = () => {
    if (formData.referenceImages.length >= 4) return;
    const sampleImages = [
      'https://images.unsplash.com/photo-1590246814883-578336338a9e?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1562962230-16e4623d36e6?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1568515045052-f9a854d70bfd?auto=format&fit=crop&w=400&q=80',
    ];
    const nextImg = sampleImages[formData.referenceImages.length % sampleImages.length];
    setFormData((prev) => ({
      ...prev,
      referenceImages: [...prev.referenceImages, nextImg],
    }));
  };

  const handleRemoveImage = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      referenceImages: prev.referenceImages.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.phone || !formData.email || !formData.consentGiven) {
      alert('Please fill in your name, contact details, and agree to the consultation consent.');
      return;
    }

    // Smart Lead Routing algorithm
    const refCode = `INK-${Math.floor(1000 + Math.random() * 9000)}`;
    const isLarge = formData.approxSize.includes('Large');
    const isCoverUp = formData.tattooType === 'Cover-Up';
    const urgency = isLarge || isCoverUp ? 'High' : 'Standard';
    const routingTag = `${formData.style.split(' ')[0]}_${formData.placement.split(' ')[0]}_${urgency}`;

    const newLead: ConsultationLead = {
      ...formData,
      id: refCode,
      submittedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'New',
      urgencyScore: urgency,
      routingTag,
    };

    onSaveLead(newLead);
    setSubmittedLeadId(refCode);

    // Fire celebratory confetti
    try {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#A82424', '#F1EDE5', '#8E8A84'],
      });
    } catch {
      // safe fallback
    }
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-[#0B0B0B]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-fade-in"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-w-3xl w-full bg-[#141414] border border-[#F1EDE5]/20 rounded-xl overflow-hidden shadow-2xl relative my-8"
      >
        {/* Modal Top Header */}
        <div className="p-6 bg-[#181818] border-b border-[#F1EDE5]/10 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-[#A82424] mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Studio Consultation Intake</span>
            </div>
            <h3 className="font-['Syne'] font-extrabold text-xl sm:text-2xl text-[#F1EDE5] tracking-tight">
              Request Your Tattoo Session
            </h3>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded bg-[#222222] text-[#8E8A84] hover:text-[#F1EDE5] flex items-center justify-center transition-colors"
            aria-label="Close Booking"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Multi-step Breadcrumbs */}
        {!submittedLeadId && (
          <div className="grid grid-cols-3 border-b border-[#F1EDE5]/10 text-center text-xs font-mono">
            <button
              onClick={() => setFormStep(1)}
              className={`py-3 transition-colors border-b-2 ${
                formStep === 1
                  ? 'border-[#A82424] text-[#F1EDE5] bg-[#1A1A1A] font-semibold'
                  : 'border-transparent text-[#8E8A84]'
              }`}
            >
              01 · Contact & Type
            </button>
            <button
              onClick={() => setFormStep(2)}
              className={`py-3 transition-colors border-b-2 ${
                formStep === 2
                  ? 'border-[#A82424] text-[#F1EDE5] bg-[#1A1A1A] font-semibold'
                  : 'border-transparent text-[#8E8A84]'
              }`}
            >
              02 · Art & Anatomy
            </button>
            <button
              onClick={() => setFormStep(3)}
              className={`py-3 transition-colors border-b-2 ${
                formStep === 3
                  ? 'border-[#A82424] text-[#F1EDE5] bg-[#1A1A1A] font-semibold'
                  : 'border-transparent text-[#8E8A84]'
              }`}
            >
              03 · References & Review
            </button>
          </div>
        )}

        {/* Content Container */}
        <div className="p-6 sm:p-8 max-h-[75vh] overflow-y-auto">
          {submittedLeadId ? (
            /* Confirmation Screen */
            <div className="text-center py-8 space-y-6 animate-fade-in">
              <div className="w-16 h-16 rounded-full bg-green-500/20 border border-green-500/40 text-green-400 mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div>
                <span className="text-xs font-mono text-[#8E8A84] uppercase tracking-widest block mb-1">
                  Reference Intake Code
                </span>
                <span className="font-['Syne'] font-extrabold text-3xl text-[#F1EDE5] tracking-widest">
                  #{submittedLeadId}
                </span>
              </div>

              <div className="max-w-md mx-auto p-4 rounded bg-[#0E0E0E] border border-[#F1EDE5]/10 text-xs font-mono text-[#B3AFA8] text-left space-y-2">
                <p className="text-[#F1EDE5] font-semibold">Thank you, {formData.fullName}.</p>
                <p>
                  Your project brief has been logged into INKSTINCT's Lead Management System and routed to{' '}
                  <strong className="text-[#F1EDE5]">{formData.preferredArtist}</strong>.
                </p>
                <p className="text-[11px] text-[#8E8A84]">
                  You will receive a confirmation message via {formData.preferredContact} ({formData.phone}) within 24 to 48 business hours to confirm stencil scheduling and deposit details.
                </p>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  onClick={onClose}
                  className="w-full sm:w-auto px-8 py-3.5 bg-[#A82424] hover:bg-[#C42B2B] text-[#F1EDE5] font-mono text-xs uppercase tracking-wider font-semibold rounded"
                >
                  Done & Return to Studio
                </button>
                <a
                  href="tel:4633283180"
                  className="w-full sm:w-auto px-6 py-3.5 bg-[#1C1C1C] hover:bg-[#262626] border border-[#F1EDE5]/15 text-[#F1EDE5] font-mono text-xs uppercase tracking-wider rounded"
                >
                  Call Shop (463) 328-3180
                </a>
              </div>
            </div>
          ) : (
            /* Multi-step Form */
            <form onSubmit={handleSubmit} className="space-y-6">
              {formStep === 1 && (
                <div className="space-y-4 animate-fade-in">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono text-[#D6D1C7] mb-1.5">
                        Full Name <span className="text-[#A82424]">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        placeholder="Marcus Vance"
                        className="w-full p-3 rounded bg-[#0E0E0E] border border-[#F1EDE5]/15 text-[#F1EDE5] text-xs font-mono focus:border-[#A82424] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-[#D6D1C7] mb-1.5">
                        Phone Number (SMS Preferred) <span className="text-[#A82424]">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="(317) 555-0199"
                        className="w-full p-3 rounded bg-[#0E0E0E] border border-[#F1EDE5]/15 text-[#F1EDE5] text-xs font-mono focus:border-[#A82424] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono text-[#D6D1C7] mb-1.5">
                        Email Address <span className="text-[#A82424]">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="marcus@example.com"
                        className="w-full p-3 rounded bg-[#0E0E0E] border border-[#F1EDE5]/15 text-[#F1EDE5] text-xs font-mono focus:border-[#A82424] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-[#D6D1C7] mb-1.5">
                        Preferred Contact Method
                      </label>
                      <div className="flex gap-2">
                        {(['Text', 'Phone', 'Email'] as const).map((method) => (
                          <button
                            key={method}
                            type="button"
                            onClick={() => setFormData({ ...formData, preferredContact: method })}
                            className={`flex-1 py-2.5 text-xs font-mono rounded border ${
                              formData.preferredContact === method
                                ? 'bg-[#F1EDE5] text-[#0B0B0B] font-bold border-[#F1EDE5]'
                                : 'bg-[#0E0E0E] text-[#8E8A84] border-[#F1EDE5]/10'
                            }`}
                          >
                            {method}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-[#D6D1C7] mb-1.5">
                      Type of Work:
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {(
                        [
                          'New Custom Piece',
                          'Cover-Up',
                          'Touch-Up / Extension',
                          'Piercing Consultation',
                        ] as const
                      ).map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setFormData({ ...formData, tattooType: type })}
                          className={`p-2.5 text-xs font-mono rounded border text-left ${
                            formData.tattooType === type
                              ? 'bg-[#1C1C1C] text-[#F1EDE5] border-[#A82424] font-semibold'
                              : 'bg-[#0E0E0E] text-[#8E8A84] border-[#F1EDE5]/10'
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex justify-end pt-4 border-t border-[#F1EDE5]/10">
                    <button
                      type="button"
                      onClick={() => setFormStep(2)}
                      className="px-6 py-3 rounded bg-[#A82424] hover:bg-[#C42B2B] text-[#F1EDE5] font-mono text-xs uppercase tracking-wider font-semibold"
                    >
                      Next: Style & Anatomy →
                    </button>
                  </div>
                </div>
              )}

              {formStep === 2 && (
                <div className="space-y-4 animate-fade-in">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono text-[#D6D1C7] mb-1.5">
                        Tattoo Aesthetic Style:
                      </label>
                      <select
                        value={formData.style}
                        onChange={(e) => setFormData({ ...formData, style: e.target.value })}
                        className="w-full p-3 rounded bg-[#0E0E0E] border border-[#F1EDE5]/15 text-[#F1EDE5] text-xs font-mono"
                      >
                        <option value="Black & Grey Realism">Black & Grey Realism</option>
                        <option value="Color Neo-Traditional">Color Neo-Traditional</option>
                        <option value="Fine Line / Single Needle">Fine Line / Single Needle</option>
                        <option value="American Traditional">American Traditional</option>
                        <option value="Dark Lettering & Script">Dark Lettering & Script</option>
                        <option value="Portrait Realism">Portrait Realism</option>
                        <option value="Cover-Up Project">Cover-Up Project</option>
                        <option value="Curated Piercing Setup">Curated Piercing Setup</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-[#D6D1C7] mb-1.5">
                        Preferred Artist:
                      </label>
                      <select
                        value={formData.preferredArtist}
                        onChange={(e) => setFormData({ ...formData, preferredArtist: e.target.value })}
                        className="w-full p-3 rounded bg-[#0E0E0E] border border-[#F1EDE5]/15 text-[#F1EDE5] text-xs font-mono"
                      >
                        <option value="No Preference (Studio Recommendation)">
                          No Preference (Recommend best artist for this style)
                        </option>
                        {ARTISTS_DATA.map((a) => (
                          <option key={a.id} value={a.name}>
                            {a.name} ({a.specialties[0]})
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-mono text-[#D6D1C7] mb-1.5">
                        Placement:
                      </label>
                      <input
                        type="text"
                        value={formData.placement}
                        onChange={(e) => setFormData({ ...formData, placement: e.target.value })}
                        placeholder="e.g. Outer Forearm, Calf, Ribs"
                        className="w-full p-3 rounded bg-[#0E0E0E] border border-[#F1EDE5]/15 text-[#F1EDE5] text-xs font-mono"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-[#D6D1C7] mb-1.5">
                        Approximate Size:
                      </label>
                      <select
                        value={formData.approxSize}
                        onChange={(e) => setFormData({ ...formData, approxSize: e.target.value })}
                        className="w-full p-3 rounded bg-[#0E0E0E] border border-[#F1EDE5]/15 text-[#F1EDE5] text-xs font-mono"
                      >
                        <option value="Small (1 - 3 inches)">Small (1 - 3 inches)</option>
                        <option value="Medium (4 - 7 inches)">Medium (4 - 7 inches)</option>
                        <option value="Large (8 - 12 inches)">Large (8 - 12 inches)</option>
                        <option value="Full Sleeve / Back Piece">Full Sleeve / Back Piece</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-[#D6D1C7] mb-1.5">
                        Color Tone:
                      </label>
                      <select
                        value={formData.colorType}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            colorType: e.target.value as 'Black & Grey' | 'Full Color' | 'Not Sure Yet',
                          })
                        }
                        className="w-full p-3 rounded bg-[#0E0E0E] border border-[#F1EDE5]/15 text-[#F1EDE5] text-xs font-mono"
                      >
                        <option value="Black & Grey">Black & Grey</option>
                        <option value="Full Color">Full Color</option>
                        <option value="Not Sure Yet">Not Sure Yet</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-[#D6D1C7] mb-1.5">
                      Describe Your Concept & Story:
                    </label>
                    <textarea
                      rows={3}
                      value={formData.conceptDescription}
                      onChange={(e) => setFormData({ ...formData, conceptDescription: e.target.value })}
                      placeholder="Detail elements, reference moods, emotional meaning, or specific details you'd like your artist to integrate..."
                      className="w-full p-3 rounded bg-[#0E0E0E] border border-[#F1EDE5]/15 text-[#F1EDE5] text-xs font-mono focus:border-[#A82424] focus:outline-none"
                    />
                  </div>

                  <div className="flex justify-between pt-4 border-t border-[#F1EDE5]/10">
                    <button
                      type="button"
                      onClick={() => setFormStep(1)}
                      className="px-4 py-2.5 text-xs font-mono text-[#8E8A84] hover:text-[#F1EDE5]"
                    >
                      ← Back
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormStep(3)}
                      className="px-6 py-3 rounded bg-[#A82424] hover:bg-[#C42B2B] text-[#F1EDE5] font-mono text-xs uppercase tracking-wider font-semibold"
                    >
                      Next: References & Submit →
                    </button>
                  </div>
                </div>
              )}

              {formStep === 3 && (
                <div className="space-y-4 animate-fade-in">
                  {/* Reference Image Dropzone */}
                  <div>
                    <label className="block text-xs font-mono text-[#D6D1C7] mb-1.5">
                      Reference Inspiration Images (Upload up to 4 images):
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {formData.referenceImages.map((imgUrl, i) => (
                        <div key={i} className="relative aspect-square rounded bg-[#0E0E0E] border border-[#F1EDE5]/20 overflow-hidden group">
                          <img src={imgUrl} alt={`Reference ${i + 1}`} className="w-full h-full object-cover" />
                          <button
                            type="button"
                            onClick={() => handleRemoveImage(i)}
                            className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-red-600/80 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}

                      {formData.referenceImages.length < 4 && (
                        <button
                          type="button"
                          onClick={handleSimulateAddImage}
                          className="aspect-square rounded bg-[#0E0E0E] border-2 border-dashed border-[#F1EDE5]/20 hover:border-[#A82424] flex flex-col items-center justify-center text-[#8E8A84] hover:text-[#F1EDE5] transition-colors p-2 text-center"
                        >
                          <Upload className="w-5 h-5 mb-1 text-[#A82424]" />
                          <span className="text-[10px] font-mono">+ Add Reference</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Preferred Appointment Days */}
                  <div>
                    <label className="block text-xs font-mono text-[#D6D1C7] mb-1.5">
                      Preferred Studio Days:
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday (Walk-Ins)'].map((day) => (
                        <button
                          key={day}
                          type="button"
                          onClick={() => handleDayToggle(day)}
                          className={`px-3 py-1.5 text-xs font-mono rounded border ${
                            formData.preferredDays.includes(day)
                              ? 'bg-[#1C1C1C] text-[#F1EDE5] border-[#A82424]'
                              : 'bg-[#0E0E0E] text-[#8E8A84] border-[#F1EDE5]/10'
                          }`}
                        >
                          {day}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* ID & Age Verification Protocol Notice (No sensitive ID collected in public demo) */}
                  <div className="p-3.5 rounded bg-[#161616] border border-[#F1EDE5]/10 text-[11px] font-mono text-[#8E8A84] space-y-1">
                    <div className="flex items-center gap-1.5 text-[#F1EDE5] font-semibold">
                      <ShieldCheck className="w-4 h-4 text-green-500" />
                      <span>Indiana State Compliance & ID Policy</span>
                    </div>
                    <p>
                      Inkstinct strictly adheres to Indiana code. Valid government photo ID (18+) is verified in-studio prior to tattooing. No sensitive government documents are stored over public demo forms.
                    </p>
                  </div>

                  {/* Consent Checkbox */}
                  <div className="pt-2">
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        required
                        checked={formData.consentGiven}
                        onChange={(e) => setFormData({ ...formData, consentGiven: e.target.checked })}
                        className="mt-0.5 w-4 h-4 rounded bg-[#0E0E0E] border-[#F1EDE5]/20 text-[#A82424] focus:ring-0"
                      />
                      <span className="text-xs font-mono text-[#B3AFA8]">
                        I understand that custom tattoo consultations require deposit confirmation to secure calendar dates, and quotes provided are subject to in-person skin evaluation.
                      </span>
                    </label>
                  </div>

                  {/* Submit Actions */}
                  <div className="flex justify-between pt-4 border-t border-[#F1EDE5]/10">
                    <button
                      type="button"
                      onClick={() => setFormStep(2)}
                      className="px-4 py-2.5 text-xs font-mono text-[#8E8A84] hover:text-[#F1EDE5]"
                    >
                      ← Back
                    </button>
                    <button
                      type="submit"
                      className="px-8 py-3.5 rounded bg-[#A82424] hover:bg-[#C42B2B] text-[#F1EDE5] font-mono text-xs uppercase tracking-widest font-semibold shadow-xl shadow-[#A82424]/30"
                    >
                      Submit Consultation Request
                    </button>
                  </div>
                </div>
              )}
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
