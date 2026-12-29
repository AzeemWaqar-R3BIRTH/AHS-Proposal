import { useState } from 'react';
import { AtelierIntro } from './components/AtelierIntro';
import { Header } from './components/Header';
import { ChaptersOneToThree } from './components/ChaptersOneToThree';
import { GrowthArchitecture } from './components/GrowthArchitecture';
import { ChaptersFiveToEight } from './components/ChaptersFiveToEight';
import { ConsultationModal } from './components/ConsultationModal';
import { toggleScopeAddOn } from './utils/proposalLogic';
import { generateProposalPdf } from './utils/pdfGenerator';

function shouldSkipIntroOnLoad(): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  return params.get('autostart') === '1';
}

export default function App() {
  const [introVisible, setIntroVisible] = useState<boolean>(
    () => !shouldSkipIntroOnLoad(),
  );
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([
    'lookbook-film',
  ]);
  const [bookingOpen, setBookingOpen] = useState<boolean>(false);
  const [pdfDownloaded, setPdfDownloaded] = useState<boolean>(false);

  const handleToggleAddOn = (id: string) => {
    setSelectedAddOns((prev) => toggleScopeAddOn(prev, id));
  };

  const handleDownloadPdf = () => {
    void generateProposalPdf(selectedAddOns).then(() => {
      setPdfDownloaded(true);
    });
  };

  const handleReplayIntro = () => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setIntroVisible(true);
  };

  return (
    <div className="min-h-screen bg-[#F5F4F1] text-[#141413]">
      {introVisible && (
        <AtelierIntro onComplete={() => setIntroVisible(false)} />
      )}

      <Header onOpenBooking={() => setBookingOpen(true)} />

      <main>
        <ChaptersOneToThree
          onDownloadPdf={handleDownloadPdf}
          onOpenBooking={() => setBookingOpen(true)}
        />
        <GrowthArchitecture />
        <ChaptersFiveToEight
          selectedAddOns={selectedAddOns}
          onToggleAddOn={handleToggleAddOn}
          onDownloadPdf={handleDownloadPdf}
          pdfDownloaded={pdfDownloaded}
          onOpenBooking={() => setBookingOpen(true)}
          onReplayIntro={handleReplayIntro}
        />
      </main>

      <ConsultationModal
        open={bookingOpen}
        onClose={() => setBookingOpen(false)}
        selectedAddOnCount={selectedAddOns.length}
      />
    </div>
  );
}
