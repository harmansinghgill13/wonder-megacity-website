import { Helmet } from "react-helmet-async";
import PageLayout from "@/components/layout/PageLayout";
import { PageTransition } from "@/components/animations/PageTransition";
import { Reveal } from "@/components/animations/Reveal";

const terms = [
  {
    id: 1,
    text: "3BHK Flat booking राशि 10% है बाकी 90% loan हो या स्वयं दे सकते है — 100% पैसा प्राप्त होने के बाद ही रजिस्ट्री होगी।",
    en: "The booking amount for 3BHK Flat is 10%. The remaining 90% can be paid via loan or self-funding. Registration will be done only after 100% payment is received.",
  },
  {
    id: 2,
    text: "किराया flat की रजिस्ट्री होने के बाद 03 साल तक दिया जाएगा।",
    en: "Rental income will be provided for 03 years after the flat's registration.",
  },
  {
    id: 3,
    text: "कोई भी वाद विवाद का न्यायालय क्षेत्र अलवर रहेगा।",
    en: "The jurisdiction for any dispute shall be the court of Alwar.",
  },
  {
    id: 4,
    text: "3BHK Flat की कुल कीमत 31,00,000/- रुपए है।",
    en: "The total price of the 3BHK Flat is ₹31,00,000/- (Thirty-One Lakh Rupees).",
  },
  {
    id: 5,
    text: "Flat कीमत के अलावा अन्य खर्चे अलग है — जैसे रजिस्ट्री, बिजली मीटर, सोसाइटी मेंटेनेंस, सिक्योरिटी... आदि।",
    en: "Charges other than the flat price are separate — such as registration, electricity meter, society maintenance, security, etc.",
  },
  {
    id: 6,
    text: "Flat बुकिंग करने के बाद उसका स्क्रीन शॉट मेल पर या दिए गए नंबर पर WhatsApp करे।",
    en: "After completing the flat booking, please send a screenshot via email or WhatsApp to the provided number.",
  },
];

export default function TermsAndConditions() {
  return (
    <>
      <Helmet>
        <title>Terms &amp; Conditions | Wonder Mega City Alwar</title>
        <meta
          name="description"
          content="Read the terms and conditions for booking a flat at Wonder Mega City Alwar."
        />
      </Helmet>

      <PageLayout
        title="Terms & Conditions"
        subtitle="Please read all terms carefully before proceeding with your booking"
      >
        <PageTransition>
          <section className="section-padding bg-background px-4">
            <div className="container-custom max-w-3xl mx-auto">

              {/* Intro card */}
              <Reveal direction="up" delay={0.05}>
                <div className="bg-amber-50 border border-amber-200 rounded-2xl px-6 py-5 mb-10 flex gap-4 items-start">
                  <span className="text-2xl mt-0.5">📋</span>
                  <div>
                    <p className="font-bold text-amber-800 text-base mb-1">Wonder Mega City — Booking Terms</p>
                    <p className="text-amber-700 text-sm leading-relaxed">
                      The following terms and conditions apply to all bookings made for units at Wonder Mega City, Alwar.
                      By proceeding with a booking, you agree to abide by these terms.
                    </p>
                  </div>
                </div>
              </Reveal>

              {/* Terms list */}
              <ol className="space-y-6">
                {terms.map(({ id, text, en }, i) => (
                  <Reveal key={id} direction="up" delay={0.05 * (i + 1)}>
                    <li className="flex gap-5 items-start bg-white border border-gray-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow">
                      {/* Number badge */}
                      <span className="flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-amber-600 to-orange-500 text-white font-black text-sm flex items-center justify-center shadow-md shadow-amber-100">
                        {id}
                      </span>
                      <div className="space-y-1.5">
                        {/* Hindi */}
                        <p className="text-gray-800 font-semibold text-base leading-relaxed" style={{ fontFamily: "'Poppins', sans-serif" }}>
                          {text}
                        </p>
                        {/* English translation */}
                        <p className="text-gray-500 text-sm leading-relaxed border-t border-gray-100 pt-1.5">
                          {en}
                        </p>
                      </div>
                    </li>
                  </Reveal>
                ))}
              </ol>

              {/* Footer note */}
              <Reveal direction="up" delay={0.4}>
                <div className="mt-10 bg-gray-50 border border-gray-200 rounded-2xl px-6 py-5 text-center">
                  <p className="text-gray-500 text-sm leading-relaxed">
                    For any queries regarding these terms, please contact us at{" "}
                    <a href="tel:9928054031" className="text-amber-700 font-semibold hover:underline">
                      +91 99280 54031
                    </a>{" "}
                    or{" "}
                    <a href="https://wa.me/919928054031" target="_blank" rel="noopener noreferrer" className="text-green-600 font-semibold hover:underline">
                      WhatsApp
                    </a>.
                  </p>
                  <p className="text-xs text-gray-400 mt-2">
                    Last updated: May 2026 &nbsp;|&nbsp; Wonder Mega City, Alwar
                  </p>
                </div>
              </Reveal>

            </div>
          </section>
        </PageTransition>
      </PageLayout>
    </>
  );
}
