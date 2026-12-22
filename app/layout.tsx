export const metadata = {
  title: 'Discord Verification',
  description: 'Verify your Discord account',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, background: '#1e1f22', color: 'white' }}>
        {children}
      </body>
    </html>
  );
}
