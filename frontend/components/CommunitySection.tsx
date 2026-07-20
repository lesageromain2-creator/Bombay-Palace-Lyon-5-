import InstagramFeed from "@/components/InstagramFeed";
import GoogleReviewsCarousel from "@/components/GoogleReviewsCarousel";
import Reveal from "@/components/Reveal";

import brand from "@/content/brand.json";
import address from "@/content/address.json";
import reviews from "@/content/reviews.json";
import instagram from "@/content/instagram.json";

export default function CommunitySection() {
  const mapsQuery = encodeURIComponent(address.mapsQuery);
  const reviewsUrl = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`;
  const writeReviewUrl = reviewsUrl;

  return (
    <section className="py-24 bg-ivory spice-noise border-y border-primary/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <Reveal className="text-center mb-14">
          <p className="text-secondary text-sm font-semibold uppercase tracking-[0.25em] mb-3">
            Notre communauté
          </p>
          <h2 className="font-heading text-h1 text-primary">Ils parlent de nous</h2>
          <p className="text-dark/60 mt-3 max-w-2xl mx-auto">
            Retrouvez nos dernières publications et les avis de nos clients — le meilleur reflet de
            l&apos;expérience Bombay Palace.
          </p>
        </Reveal>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-10 items-start">
          {/* Instagram */}
          <Reveal className="order-2 lg:order-1">
            <InstagramFeed
              posts={instagram.posts}
              handle={instagram.handle}
              profileUrl={instagram.profileUrl}
            />
          </Reveal>

          {/* Avis Google */}
          <Reveal className="order-1 lg:order-2" delay={0.1}>
            <GoogleReviewsCarousel
              reviews={reviews}
              rating={brand.rating}
              count={brand.reviewCount}
              reviewsUrl={reviewsUrl}
              writeReviewUrl={writeReviewUrl}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
