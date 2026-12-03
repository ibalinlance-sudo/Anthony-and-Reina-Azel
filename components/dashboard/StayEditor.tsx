"use client";
import { defaultWedding, type Hotel, type Wedding } from "@/lib/wedding";
import { Area, Card, ObjectList, PhotoGrid, Section, Text } from "./fields";
import { SlotEditor } from "./OpeningEditor";

type Up = (fn: (d: Wedding) => void) => void;
type Acc = Wedding["accommodation"];

/** Dashboard → Where to Stay: the section's wording and the list of recommended hotels. */
export default function StayEditor({ c, up, connected }: { c: Wedding; up: Up; connected: boolean }) {
  const a: Acc = { ...defaultWedding.accommodation, ...c.accommodation };
  const set = (patch: Partial<Acc>) => up((d) => { d.accommodation = { ...defaultWedding.accommodation, ...d.accommodation, ...patch }; });
  const setHotel = (i: number, patch: Partial<Hotel>) => set({ hotels: a.hotels.map((h, k) => (k === i ? { ...h, ...patch } : h)) });

  return (
    <Section id="stay" title="Where to Stay" desc="Hotels you recommend to guests travelling in. The section hides itself when no hotel is shown.">
      <Card title="Banner photo">
        <p className="db-hint">The couple photo at the top of the section. Add a <b>portrait</b> photo for phones and a <b>landscape</b> one for computers. Remove both to show the title without a photo.</p>
        <SlotEditor c={c} slot="stay" up={up} connected={connected} />
      </Card>
      <Card title="Wording">
        <Text label="Small line above the title" value={a.eyebrow} onChange={(v) => set({ eyebrow: v })} hint="Leave empty to hide it." />
        <Text label="Title" value={a.title} onChange={(v) => set({ title: v })} />
        <Area label="Introduction" value={a.intro} onChange={(v) => set({ intro: v })} hint="Leave empty to hide it." />
        <Area label="Note under the hotels" value={a.note} onChange={(v) => set({ note: v })} hint="Leave empty to hide it." />
      </Card>
      <Card title="Hotels">
        <ObjectList<Hotel> label="Hotels" items={a.hotels} addLabel="Add hotel" onChange={(v) => set({ hotels: v })}
          make={() => ({ name: "", address: "", mapUrl: "", note: "", images: [], hidden: false })}
          titleOf={(it) => it.name} subOf={(it) => (it.hidden ? "hidden" : it.address)}
          fields={[
            { key: "name", label: "Hotel name" }, { key: "address", label: "Address / area" },
            { key: "mapUrl", label: "Google Maps link", wide: true }, { key: "note", label: "Short description", type: "area" },
          ]}
          extra={(it, i) => (
            <>
              <PhotoGrid label="Photos (slideshow)" items={it.images ?? []} enabled={connected} prefer="landscape"
                onChange={(v) => setHotel(i, { images: v })} hint="Landscape photos work best. They crossfade one after another." />
              <label className="db-check">
                <input type="checkbox" checked={!it.hidden} onChange={(e) => setHotel(i, { hidden: !e.target.checked })} />
                <span>Show this hotel on the site</span>
              </label>
            </>
          )} />
      </Card>
    </Section>
  );
}
