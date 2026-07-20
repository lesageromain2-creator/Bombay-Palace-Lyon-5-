import type { Metadata } from "next";
import BuffetPricing from "@/components/BuffetPricing";
import MenuList from "@/components/MenuList";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Le buffet & la carte",
  description:
    "Buffet indien à volonté dès 14,90 € le midi. Currys, tandoori, samoussas, biryani, palak paneer et desserts — la carte du Bombay Palace, Lyon 5.",
};

export default function MenuPage() {
  return (
    <>
      <PageHeader
        kicker="Buffet à volonté & carte"
        title="La table du Bombay Palace"
        subtitle="Qualité avant quantité : des currys mijotés maison, un four tandoor et un large buffet renouvelé à chaque service."
        image="/images/gallery-official-01.png"
      />
      <BuffetPricing withCta={false} />
      <MenuList />
    </>
  );
}
