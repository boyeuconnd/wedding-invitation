import GlobalContext from "./context";
import "./globals.css";
import Sublayout from "./subLayout";
import Disk from "./component/disk";

export default function RootLayout({ children }) {
  return (
    <html lang="vi">
      <body>
        <GlobalContext>
          <Disk />
          <Sublayout>{children}</Sublayout>
        </GlobalContext>
      </body>
    </html>
  );
}
