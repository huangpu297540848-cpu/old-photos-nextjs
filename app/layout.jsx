export const metadata = {
  title: "Old Photo Identification",
  description: "Help for working out who is in an unlabelled family photo.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ font: "16px/1.6 system-ui, sans-serif" }}>{children}</body>
    </html>
  );
}
