import HeaderPendaftar from "./HeaderPendaftar";
import PortalFooter from "../layout/PortalFooter";
import TombolWhatsapp from "../layout/TombolWhatsapp";

export default function LayoutPendaftar({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      <HeaderPendaftar />
      <main className="flex-1">{children}</main>
      <PortalFooter />
      <TombolWhatsapp />
    </div>
  );
}