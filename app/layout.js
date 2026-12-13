import "./globals.css";

export const metadata = {
  title: "LUMIÈRE BEAUTY STUDIO",
  description: "Luxury beauty, hair and bridal services.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
