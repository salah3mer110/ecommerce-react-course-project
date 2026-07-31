function AuthLayout({ title, subtitle, children }) {
  return (
    <div className="min-h-screen flex items-center justify-center p-gutter bg-background">
      <main className="w-full max-w-7xl flex min-h-[700px] bg-surface-container-lowest rounded-xl overflow-hidden shadow-level2 border border-outline-variant">
        <div className="hidden md:flex md:w-1/2 relative overflow-hidden bg-primary items-center justify-center p-xl">
          <div className="absolute inset-0 z-0 opacity-20">
            <div className="absolute top-0 -left-1/4 w-full h-full bg-primary-fixed-dim rounded-full blur-[120px]" />
            <div className="absolute bottom-0 -right-1/4 w-full h-full bg-primary-container rounded-full blur-[120px]" />
          </div>
          <div className="relative z-10 flex w-full flex-col items-start gap-md text-on-primary">
            <h1 className="text-display-lg">ShopEase</h1>
            <p className="text-body-lg w-full opacity-90">
              A curated shopping experience designed for the modern minimalist.
              Join our community and discover quality products delivered with
              sophisticated ease.
            </p>
          </div>
        </div>

        <div className="flex w-full flex-col justify-center bg-white p-md md:w-1/2 md:p-xl">
          <div className="mb-lg">
            <h2 className="text-display-lg-mobile text-on-surface mb-xs">
              {title}
            </h2>
            <p className="text-body-md text-on-surface-variant">{subtitle}</p>
          </div>
          {children}
        </div>
      </main>
    </div>
  );
}

export default AuthLayout;
