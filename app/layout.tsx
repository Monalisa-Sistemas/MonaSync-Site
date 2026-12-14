import "./style.css";
import "./responsive.css";
import "./download.css";
export const metadata = { title: "MonaSync — Do caixa à gestão", icons: { icon: "./icon_512.png" } };
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
