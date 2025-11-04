export const metadata = {
  title: "Hamzat Muhsin | Frontend Developer",
  description: "Portfolio of Hamzat Muhsin - Frontend Developer",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}