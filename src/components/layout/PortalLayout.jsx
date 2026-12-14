import PortalHeader from './PortalHeader';
import PortalFooter from './PortalFooter';
import TombolWhatsapp from './TombolWhatsapp';

const PortalLayout = ({ children, penuh = false }) => (
  <div className="min-h-screen flex flex-col bg-coklat-50">
    <PortalHeader />

    {penuh ? (
      <main className="flex-1 w-full">{children}</main>
    ) : (
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-6 py-8">{children}</main>
    )}

    <PortalFooter />
    <TombolWhatsapp />
  </div>
);

export default PortalLayout;