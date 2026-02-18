export const metadata = {
  title: "ANR Rent & Travel",
  description: "Rental Mobil & Travel Bandung"
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body style={{ margin: 0, fontFamily: "Arial, sans-serif", background: "#f8fafc" }}>
        {children}
      </body>
    </html>
  );
}
