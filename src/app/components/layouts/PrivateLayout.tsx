export default function PrivateLayout({ children }: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div>
      <header>Private Header</header>
      <main>{children}</main>
    </div>
  );
}