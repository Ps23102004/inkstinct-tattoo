import React, { useState } from 'react';
import { X, Shield, ToggleLeft, ToggleRight } from 'lucide-react';
import type { ConsultationLead, StudioStatus } from '../types';
import { FLASH_DROPS_DATA } from '../data/flashDrops';

interface OwnerCMSModalProps {
  isOpen: boolean;
  onClose: () => void;
  leads: ConsultationLead[];
  studioStatus: StudioStatus;
  onUpdateStudioStatus: (newStatus: Partial<StudioStatus>) => void;
}

export const OwnerCMSModal: React.FC<OwnerCMSModalProps> = ({
  isOpen,
  onClose,
  leads,
  studioStatus,
  onUpdateStudioStatus,
}) => {
  const [activeTab, setActiveTab] = useState<'leads' | 'walkin' | 'flash' | 'hours'>('leads');
  const [announcementText, setAnnouncementText] = useState(studioStatus.announcement);

  if (!isOpen) return null;

  const handleToggleWalkIns = () => {
    const nextActive = !studioStatus.walkInsActive;
    onUpdateStudioStatus({
      walkInsActive: nextActive,
      walkInMessage: nextActive
        ? 'Walk-Ins Welcome Today · Chairs Open'
        : 'Walk-Ins Closed · Chairs At Full Capacity',
    });
  };

  const handleSaveAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateStudioStatus({ announcement: announcementText });
    alert('Studio announcement updated.');
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-[#0B0B0B]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-fade-in"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-w-4xl w-full bg-[#141414] border border-[#F1EDE5]/20 rounded-xl overflow-hidden shadow-2xl relative my-8"
      >
        {/* Header */}
        <div className="p-6 bg-[#181818] border-b border-[#F1EDE5]/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded bg-[#A82424]/20 border border-[#A82424] text-[#A82424] flex items-center justify-center">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-['Syne'] font-extrabold text-xl text-[#F1EDE5]">
                  INKSTINCT Studio Manager
                </h3>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#A82424]/30 text-[#F1EDE5] uppercase">
                  Owner Portal
                </span>
              </div>
              <p className="text-xs font-mono text-[#8E8A84]">
                Manage incoming leads, walk-in status, and flash drops
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded bg-[#222222] text-[#8E8A84] hover:text-[#F1EDE5] flex items-center justify-center"
            aria-label="Close CMS"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="grid grid-cols-4 border-b border-[#F1EDE5]/10 text-xs font-mono text-center">
          <button
            onClick={() => setActiveTab('leads')}
            className={`py-3 transition-colors border-b-2 flex items-center justify-center gap-2 ${
              activeTab === 'leads'
                ? 'border-[#A82424] text-[#F1EDE5] bg-[#1A1A1A] font-semibold'
                : 'border-transparent text-[#8E8A84]'
            }`}
          >
            <span>Leads ({leads.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('walkin')}
            className={`py-3 transition-colors border-b-2 ${
              activeTab === 'walkin'
                ? 'border-[#A82424] text-[#F1EDE5] bg-[#1A1A1A] font-semibold'
                : 'border-transparent text-[#8E8A84]'
            }`}
          >
            Walk-In Controls
          </button>
          <button
            onClick={() => setActiveTab('flash')}
            className={`py-3 transition-colors border-b-2 ${
              activeTab === 'flash'
                ? 'border-[#A82424] text-[#F1EDE5] bg-[#1A1A1A] font-semibold'
                : 'border-transparent text-[#8E8A84]'
            }`}
          >
            Flash Drops
          </button>
          <button
            onClick={() => setActiveTab('hours')}
            className={`py-3 transition-colors border-b-2 ${
              activeTab === 'hours'
                ? 'border-[#A82424] text-[#F1EDE5] bg-[#1A1A1A] font-semibold'
                : 'border-transparent text-[#8E8A84]'
            }`}
          >
            Shop Notice
          </button>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8 max-h-[70vh] overflow-y-auto">
          {/* Tab 1: Leads */}
          {activeTab === 'leads' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-[#8E8A84]">
                  Incoming consultation submissions from website funnel
                </span>
                <span className="text-xs font-mono text-green-400">
                  {leads.length} Active Records
                </span>
              </div>

              {leads.length === 0 ? (
                <div className="text-center py-12 rounded bg-[#0E0E0E] border border-dashed border-[#F1EDE5]/15 text-xs font-mono text-[#8E8A84]">
                  No consultation leads submitted in this session yet. Submit a test consultation via the
                  "Request Tattoo" button to see real-time lead capture here.
                </div>
              ) : (
                <div className="space-y-3">
                  {leads.map((lead) => (
                    <div
                      key={lead.id}
                      className="p-4 rounded bg-[#0E0E0E] border border-[#F1EDE5]/10 space-y-2 text-xs font-mono"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-[#F1EDE5] text-sm">{lead.fullName}</span>
                          <span className="text-[10px] px-2 py-0.5 rounded bg-[#1C1C1C] text-[#A82424]">
                            #{lead.id}
                          </span>
                        </div>
                        <span className="text-[10px] text-[#8E8A84]">{lead.submittedAt}</span>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] text-[#B3AFA8]">
                        <div>Phone: <span className="text-[#F1EDE5]">{lead.phone}</span></div>
                        <div>Contact: <span className="text-[#F1EDE5]">{lead.preferredContact}</span></div>
                        <div>Artist: <span className="text-[#F1EDE5]">{lead.preferredArtist}</span></div>
                        <div>Urgency: <span className="text-amber-400 font-semibold">{lead.urgencyScore}</span></div>
                      </div>

                      <div className="pt-2 border-t border-[#F1EDE5]/5 text-[11px] text-[#8E8A84]">
                        <span>Concept: {lead.conceptDescription}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Tab 2: Walk-In Controls */}
          {activeTab === 'walkin' && (
            <div className="space-y-6">
              <div className="p-6 rounded bg-[#0E0E0E] border border-[#F1EDE5]/10 flex items-center justify-between">
                <div>
                  <h4 className="font-['Syne'] font-bold text-lg text-[#F1EDE5]">
                    Studio Walk-In Light
                  </h4>
                  <p className="text-xs font-mono text-[#8E8A84] mt-1">
                    Toggling this updates the live banner, hero status pill, and mobile sticky bar in real time.
                  </p>
                </div>

                <button
                  onClick={handleToggleWalkIns}
                  className="flex items-center gap-2 p-2 text-xs font-mono"
                >
                  {studioStatus.walkInsActive ? (
                    <span className="flex items-center gap-2 text-green-400 font-bold">
                      <ToggleRight className="w-10 h-10 text-green-500" />
                      <span>OPEN TODAY</span>
                    </span>
                  ) : (
                    <span className="flex items-center gap-2 text-red-400 font-bold">
                      <ToggleLeft className="w-10 h-10 text-red-500" />
                      <span>FULL / CLOSED</span>
                    </span>
                  )}
                </button>
              </div>

              <div className="p-4 rounded bg-[#161616] text-xs font-mono text-[#8E8A84]">
                Current Broadcast Message: <strong className="text-[#F1EDE5]">{studioStatus.walkInMessage}</strong>
              </div>
            </div>
          )}

          {/* Tab 3: Flash Drops */}
          {activeTab === 'flash' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-[#8E8A84]">Active Flash Designs on Website</span>
                <span className="text-xs font-mono text-[#F1EDE5]">4 Sheets Live</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {FLASH_DROPS_DATA.map((f) => (
                  <div key={f.id} className="p-4 rounded bg-[#0E0E0E] border border-[#F1EDE5]/10 flex gap-4">
                    <img src={f.imageUrl} alt={f.title} className="w-14 h-14 rounded object-cover" />
                    <div className="text-xs font-mono">
                      <h5 className="font-bold text-[#F1EDE5]">{f.title}</h5>
                      <span className="text-[#8E8A84] text-[11px] block">{f.artist} · {f.style}</span>
                      <span className="text-green-400 text-[10px] block mt-1">● Status: {f.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 4: Shop Notice */}
          {activeTab === 'hours' && (
            <form onSubmit={handleSaveAnnouncement} className="space-y-4">
              <div>
                <label className="block text-xs font-mono text-[#D6D1C7] mb-2">
                  Studio Banner Announcement:
                </label>
                <textarea
                  rows={3}
                  value={announcementText}
                  onChange={(e) => setAnnouncementText(e.target.value)}
                  className="w-full p-3 rounded bg-[#0E0E0E] border border-[#F1EDE5]/15 text-[#F1EDE5] text-xs font-mono"
                />
              </div>

              <button
                type="submit"
                className="px-6 py-2.5 rounded bg-[#A82424] text-[#F1EDE5] text-xs font-mono uppercase font-semibold"
              >
                Save Announcement
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
