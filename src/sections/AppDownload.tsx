import { motion } from "framer-motion";

export default function AppDownload() {
  return (
    <section className="py-12 gradient-purple-teal animate-gradient-shift relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
        <img src="https://ecocash.co.zw/storage/2025/08/get-a-loan.jpg" alt="" className="absolute inset-0 w-full h-full object-cover opacity-[0.04]" />
      </div>

      <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row items-center gap-8">

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex-1 text-center lg:text-left"
          >
            <span className="inline-block text-[11px] font-bold uppercase tracking-wider bg-white/20 text-white px-3 py-1 rounded-full mb-4">
              Mobile App
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
              Download the App<br className="hidden sm:block" /> Anywhere, Anytime
            </h2>
            <p className="text-sm text-white/75 mb-6 max-w-[420px] mx-auto lg:mx-0 leading-relaxed">
              Get a loan, track repayments, pay bills, and send money — all from the EcoCash mobile app.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <a href="https://apps.apple.com/zw/app/ecocash-super-app/id6760653620" className="cursor-pointer">
                <img src="https://ecocash.co.zw/storage/2025/07/EcoCash-Apple-Image-.png" alt="Download on the App Store" className="h-11 mx-auto sm:mx-0" />
              </a>
              <a href="https://play.google.com/store/apps/details?id=com.ecocash.superapp" className="cursor-pointer">
                <img src="https://ecocash.co.zw/storage/2025/07/EcoCash-Playstore-Image-.png" alt="Get it on Google Play" className="h-11 mx-auto sm:mx-0" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="flex-1 flex justify-center"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-white/10 rounded-[32px] blur-2xl scale-90" />
              <img
                src="https://ecocash.co.zw/storage/2025/08/get-a-loan.jpg"
                alt="EcoCash App on mobile"
                className="relative w-[200px] sm:w-[220px] rounded-[28px] shadow-2xl"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}