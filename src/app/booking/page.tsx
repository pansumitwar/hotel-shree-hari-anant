import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { BookingForm } from "@/components/BookingForm";
import { IMAGES } from "@/lib/images";
import { createPageMetadata, PAGE_SEO } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata(PAGE_SEO.booking);

export default function BookingPage() {
  return (
    <>
      <PageHero
        image={IMAGES.bookingHero}
        title="Reserve Your Stay"
        subtitle="Submit your dates — our team confirms availability by phone, usually within a few hours."
      />

      <section className="py-20 md:py-28">
        <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white shadow-xl border border-midnight/5 p-8 md:p-12">
            <h2 className="font-display text-2xl text-midnight text-center mb-2">
              Reservation Request
            </h2>
            <p className="text-center text-warm-gray text-sm mb-8">
              No payment online — we&apos;ll call you to confirm rates and availability.
            </p>
            <BookingForm />
          </div>
        </div>
      </section>
    </>
  );
}
