import type { Metadata } from "next";
import { Gallery, type GalleryImage } from "@/components/media/Gallery";
import { PageIntro } from "@/components/ui/sections";
import { wpImage } from "@/lib/images";

export const metadata: Metadata = {
  title: "Asanas and more…",
  description: "Photographs of Ashtanga postures and the landscapes of the Yukon and Bali, from Iain Grysak’s practice.",
  alternates: { canonical: "/asanas-and-more" },
};

/**
 * Alt text is derived from the posture or place named in each original file name.
 * Portrait photographs take tall tiles and three landscapes take feature tiles;
 * the order is set so the 4-column (and 2-column) mosaic closes with no holes:
 * 24 single + 4 tall × 2 + 3 feature × 4 = 44 cells = 11 full rows of 4.
 */
const photos: [string, string, GalleryImage["span"]?][] = [
  ["Eka-Pada-Viparita-Dandasana", "Eka Pada Viparita Dandasana", "feature"],
  ["Yukon_Mountainscape_7", "Yukon mountainscape"],
  ["Eka-Pada-Koundinyasana-Behind", "Eka Pada Koundinyasana, from behind"],
  ["Yukon_Mountainscape_3", "Yukon mountainscape"],
  ["Kapilasana-Indoor", "Kapilasana, indoors"],
  ["Padangusthasana", "Padangusthasana", "tall"],
  ["Yukon_Mountainscape_1", "Yukon mountainscape"],
  ["Koundinyasana-Front", "Koundinyasana, from the front"],
  ["Yukon_River_1", "The Yukon River"],
  ["Marichyasana-A", "Marichyasana A"],
  ["Tombstonevalley", "Tombstone valley, Yukon"],
  ["Mulabandhasana-Indoor", "Mulabandhasana, indoors"],
  ["nature_uluwatu_bali_", "Coastline at Uluwatu, Bali", "feature"],
  ["Pungu-Kukutasana", "Pungu Kukkutasana", "tall"],
  ["Prasarita-Padottanasana-D", "Prasarita Padottanasana D"],
  ["Yukon_Valley", "A Yukon valley"],
  ["Purna-Matsyendrasana", "Purna Matsyendrasana"],
  ["Rajakapotasana", "Rajakapotasana"],
  ["Sayanasana", "Sayanasana", "tall"],
  ["Samuel-glacier-1", "Samuel glacier"],
  ["Yukon_Wild_Blueberries", "Wild blueberries in the Yukon"],
  ["Yukon_Wild_Mushroom", "A wild mushroom in the Yukon"],
  ["Yukon_Mountainscape_6", "Yukon mountainscape"],
  ["Viranchyasana", "Viranchyasana", "tall"],
  ["Yukon_Emerald_Lake", "Emerald Lake, Yukon", "feature"],
  ["Urdhva-Mukha-Svanasana-Indoor", "Urdhva Mukha Svanasana, indoors"],
  ["Vashisthasana", "Vasisthasana"],
  ["Yukon_Snowscape_1", "Yukon snowscape"],
  ["Yukon_Mountainscape_2", "Yukon mountainscape"],
  ["Yukon_Mountainscape_4", "Yukon mountainscape"],
  ["shroom", "A mushroom on the forest floor"],
];

const images = photos.map(([file, alt, span]) => ({ ...wpImage(`2020/05/${file}.jpg`), alt, span }));

export default function AsanasAndMorePage() {
  return (
    <>
      <PageIntro
        eyebrow="Media"
        title="Asanas and more…"
        lede="Postures from the Ashtanga series, alongside the landscapes of the Yukon and Bali. Select a photograph to see it larger."
      />
      <div className="wrap block-y-sm">
        <Gallery images={images} label="Photographs of asanas and landscapes" mosaic />
      </div>
    </>
  );
}
