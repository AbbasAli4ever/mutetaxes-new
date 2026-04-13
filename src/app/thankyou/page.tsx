const bookingSummaryItems = [
  { icon: "/phone-call.svg", alt: "Phone call", text: "30-minute strategy call" },
  { icon: "/message-email.svg", alt: "Email", text: "Confirmation sent to your email" },
  { icon: "/solar-card-line-duotone.svg", alt: "No card needed", text: "Free. No credit card. No obligation." },
  { icon: "/video.svg", alt: "Video", text: "Video call — link in your confirmation" },
];

export default function ThankYouPage() {
  return (
    <div className="bg-neutral-950 flex flex-col min-h-screen w-full relative overflow-x-hidden selection:bg-[#C8FF3E] selection:text-black">

      {/* Background Decorations */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-screen h-[55vh] [background:radial-gradient(60%_80%_at_50%_100%,rgba(200,255,62,0.18)_0%,rgba(200,255,62,0.00)_80%)]" />
        <div className="absolute top-[-20%] right-[-10%] w-[50vw] h-[50vh] [background:radial-gradient(50%_50%_at_50%_50%,rgba(200,255,62,0.1)_0%,rgba(200,255,62,0)_70%)]" />
      </div>

      {/* Navigation */}
      <header className="sticky top-0 w-full flex items-center justify-between px-6 xl:px-20 py-4 z-50 bg-[#0a0a0ad9] border-b border-[#ffffff1a] backdrop-blur-md">
        <img
          className="w-[120px] xl:w-[162px] h-auto"
          alt="MuteTaxes"
          src="/logo.svg"
        />
        <a
          href="/"
          className="inline-flex items-center justify-center bg-[#C8FF3E] hover:bg-[#B8EF2E] text-neutral-950 font-bold px-4 py-2 rounded-xl text-xs xl:text-sm transition-all"
        >
          Back To Home
        </a>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center gap-8 px-4 py-12 xl:py-20 z-10 w-full max-w-4xl mx-auto">

        {/* Success Icon */}
        <img
          className="w-16 h-16 xl:w-20 xl:h-20"
          alt="Success"
          src="/Frame 2147224802.svg"
        />

        {/* Text Content */}
        <div className="space-y-4 text-center">
          <h1 className="text-[#F5F5F0] text-3xl md:text-5xl xl:text-6xl font-semibold font-[family-name:var(--font-playfair)] leading-tight tracking-tight">
            You&apos;re All Set. <br className="hidden md:block" /> See You on the Call
          </h1>
          <p className="text-[#D1D1D1] text-sm md:text-lg max-w-2xl mx-auto leading-relaxed opacity-90">
            A confirmation email is on its way to your inbox. One of our tax
            strategists will be ready for you prepared with insights specific to
            your business.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-row items-center gap-3 w-full xl:justify-center">
          <a
            href="https://api.whatsapp.com/send?phone=85293458948&text=Hi%20MuteTaxes%2C%20I%20just%20booked%20a%20call%20and%20had%20a%20quick%20question."
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto h-9 sm:h-14 px-3 sm:px-8 bg-[#C8FF3E] hover:bg-[#B8EF2E] text-black font-bold text-[11px] sm:text-base rounded-lg shadow-lg whitespace-nowrap inline-flex items-center justify-center"
          >
            Message Us on Whatsapp
          </a>
          <a
            href="/"
            className="w-full sm:w-auto h-9 sm:h-14 px-3 sm:px-8 border border-[#C8FF3E] text-[#C8FF3E] hover:bg-[#c8ff3e10] font-bold text-[11px] sm:text-base rounded-[8px] whitespace-nowrap inline-flex items-center justify-center"
          >
            Back to Home Page
          </a>
        </div>

        {/* Booking Summary Card */}
        <div className="w-full max-w-xl bg-white/5 border border-white/10 backdrop-blur-xl rounded-[2rem] overflow-hidden shadow-2xl">
          <div className="p-8 space-y-6">
            <h2 className="text-[#F5F5F0] text-xl xl:text-2xl font-semibold text-center">
              Your Booking Summary
            </h2>
            <div className="space-y-4">
              {bookingSummaryItems.map((item, index) => (
                <div key={index} className="flex items-center gap-4 group">
                  <div className="p-2 bg-white/5 rounded-lg transition-colors">
                    <img className="w-6 h-6" alt={item.alt} src={item.icon} />
                  </div>
                  <span className="text-[#D1D1D1] text-sm md:text-base">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full px-6 xl:px-20 py-10 border-t border-white/5 z-20 flex flex-row items-center justify-between gap-6">
        <img
          className="w-[130px] xl:w-[160px] h-auto"
          alt="MuteTaxes Logo"
          src="/logo.svg"
        />
        <p className="text-white/50 text-[8px] font-medium tracking-wide xl:text-white xl:text-right xl:font-[family-name:var(--font-dm-sans)] xl:text-sm xl:font-normal xl:leading-6">
          © 2026 MuteTaxes. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
