import { FydyHeader } from "@/components/FydyHeader";
import { Seo } from "@/components/Seo";
import mapsPin from "@/assets/google-maps-pin.png";

const indiaMapsUrl =
  "https://www.google.com/maps/search/?api=1&query=Table+Space+Godrej+Center+Indiranagar+Bengaluru&query_place_id=ChIJl1-6U7QXrjsR20KsjmuToVE";

export default function Addresses() {
  return (
    <div className="min-h-screen bg-white text-[#201e1f]">
      <Seo
        title="Addresses — Fuzzy Dynamics"
        description="Office addresses for Fuzzy Dynamics (FYDY). Find our Bengaluru office on Google Maps."
        path="/addresses"
      />
      <FydyHeader />
      <main className="mx-auto max-w-3xl px-4 pt-28 pb-20 sm:px-8 sm:pt-32">
        <h1 className="mb-10 text-4xl font-medium tracking-tight sm:mb-14 sm:text-5xl">Addresses</h1>
        <dl className="divide-y divide-neutral-200">
          <div className="grid gap-2 py-6 sm:grid-cols-[8rem_1fr] sm:py-8">
            <dt className="font-semibold">US</dt>
            <dd className="text-neutral-600">Coming soon</dd>
          </div>
          <div className="grid gap-2 py-6 sm:grid-cols-[8rem_1fr] sm:py-8">
            <dt className="font-semibold">India</dt>
            <dd>
              <address className="font-serif text-lg not-italic leading-relaxed">
                Floor 2, Tablespace, Godrej, Old Madras Road, 560038
                <br />
                Indiranagar, Bengaluru, Karnataka
              </address>
              <a
                href={indiaMapsUrl}
                className="mt-3 inline-flex items-center gap-2 text-sm font-medium underline decoration-neutral-400 underline-offset-4 hover:decoration-current"
              >
                <img src={mapsPin} alt="" width={20} height={20} />
                Open in Google Maps
              </a>
            </dd>
          </div>
          <div className="grid gap-2 py-6 sm:grid-cols-[8rem_1fr] sm:py-8">
            <dt className="font-semibold">UK</dt>
            <dd className="text-neutral-600">Coming soon</dd>
          </div>
        </dl>
      </main>
    </div>
  );
}
