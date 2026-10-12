import type { Metadata } from "next";
import { Gallery } from "@/components/media/Gallery";
import { PageHeader } from "@/components/ui/headings";
import { wpImage } from "@/lib/images";

export const metadata: Metadata = {
  title: "Asanas and more…",
  description: "Photographs of Ashtanga postures and the landscapes of the Yukon and Bali, from Iain Grysak’s practice.",
  alternates: { canonical: "/asanas-and-more" },
};

/** Alt text is derived from the posture or place named in each original file name. */
const photos: [string, string][] = [
  ["Eka-Pada-Viparita-Dandasana", "Eka Pada Viparita Dandasana"],
  ["Yukon_Mountainscape_7", "Yukon mountainscape"],
  ["Eka-Pada-Koundinyasana-Behind", "Eka Pada Koundinyasana, from behind"],
  ["Yukon_Mountainscape_3", "Yukon mountainscape"],
  ["Kapilasana-Indoor", "Kapilasana, indoors"],
  ["Yukon_Mountainscape_1", "Yukon mountainscape"],
  ["Koundinyasana-Front", "Koundinyasana, from the front"],
  ["Yukon_River_1", "The Yukon River"],
  ["Marichyasana-A", "Marichyasana A"],
  ["Tombstonevalley", "Tombstone valley, Yukon"],
  ["Mulabandhasana-Indoor", "Mulabandhasana, indoors"],
  ["nature_uluwatu_bali_", "Coastline at Uluwatu, Bali"],
  ["Padangusthasana", "Padangusthasana"],
  ["Prasarita-Padottanasana-D", "Prasarita Padottanasana D"],
  ["Pungu-Kukutasana", "Pungu Kukkutasana"],
  ["Yukon_Valley", "A Yukon valley"],
  ["Yukon_Wild_Blueberries", "Wild blueberries in the Yukon"],
  ["Purna-Matsyendrasana", "Purna Matsyendrasana"],
  ["Rajakapotasana", "Rajakapotasana"],
  ["Samuel-glacier-1", "Samuel glacier"],
  ["Sayanasana", "Sayanasana"],
  ["Yukon_Wild_Mushroom", "A wild mushroom in the Yukon"],
  ["Yukon_Mountainscape_6", "Yukon mountainscape"],
  ["Urdhva-Mukha-Svanasana-Indoor", "Urdhva Mukha Svanasana, indoors"],
  ["Yukon_Emerald_Lake", "Emerald Lake, Yukon"],
  ["Vashisthasana", "Vasisthasana"],
  ["Yukon_Snowscape_1", "Yukon snowscape"],
  ["Yukon_Mountainscape_2", "Yukon mountainscape"],
  ["Viranchyasana", "Viranchyasana"],
  ["Yukon_Mountainscape_4", "Yukon mountainscape"],
  ["shroom", "A mushroom on the forest floor"],
];

const images = photos.map(([file, alt]) => ({ ...wpImage(`2020/05/${file}.jpg`), alt }));

export default function AsanasAndMorePage() {
  return (
    <>
      <PageHeader
        kicker="Media"
        title="Asanas and more…"
        lede="Postures from the Ashtanga series, alongside the landscapes of the Yukon and Bali. Select a photograph to see it larger."
      />
      <div className="container-site pb-24">
        <Gallery images={images} label="Photographs of asanas and landscapes" />
      </div>
    </>
  );
}
