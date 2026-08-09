// /* eslint-disable @next/next/no-img-element */
// import type { Metadata } from "next";
// import SiteHeader from "@/components/SiteHeader";
// import SiteFooter from "@/components/SiteFooter";
// import { connectDB } from "@/lib/mongodb";
// import { GalleryImage } from "@/models/GalleryImage";
// import { site } from "@/lib/content";

// export const metadata: Metadata = {
//   title: "Gallery — Malgudi's Naati Style Hotel, BTM 2nd Stage",
//   description:
//     "Photo gallery of Malgudi's Naati Style Hotel, BTM 2nd Stage, Bengaluru.",
// };

// // Always read fresh from MongoDB (admin may have just uploaded)
// export const dynamic = "force-dynamic";

// type Item = { id: string; title: string; createdAt: string };

// async function getImages(): Promise<{ items: Item[]; error: boolean }> {
//   try {
//     await connectDB();
//     const docs = await GalleryImage.find({}, { data: 0 })
//       .sort({ createdAt: -1 })
//       .lean();
//     return {
//       items: docs.map((d: any) => ({
//         id: String(d._id),
//         title: d.title ?? "",
//         createdAt: new Date(d.createdAt).toLocaleDateString("en-IN", {
//           day: "numeric",
//           month: "short",
//           year: "numeric",
//         }),
//       })),
//       error: false,
//     };
//   } catch {
//     return { items: [], error: true };
//   }
// }

// export default async function GalleryPage() {
//   const { items, error } = await getImages();

//   return (
//     <>
//       <SiteHeader />

//       <main>
//         {/* page hero band */}
//         <section className="leaf-texture relative bg-leaf-deep py-16 text-center text-rice">
//           <div className="relative mx-auto max-w-3xl px-6">
//             <p className="section-eyebrow !text-turmeric">Gallery</p>
//             <h1 className="mb-4 font-display text-[clamp(2rem,4.4vw,3.2rem)] font-normal leading-tight">
//               Moments from Malgudi&apos;s
//             </h1>
//             <p className="text-rice/75">{site.tagline}</p>
//           </div>
//         </section>
//         <div className="kolam-edge" />

//         <section className="py-16 max-sm:py-10">
//           <div className="mx-auto max-w-6xl px-6">
//             {error ? (
//               <div className="mx-auto max-w-lg rounded-3xl border border-kumkum/30 bg-white p-10 text-center shadow-card">
//                 <h2 className="mb-2 font-display text-xl">
//                   Gallery is unavailable right now
//                 </h2>
//                 <p className="text-ink-soft">
//                   We couldn&apos;t load the photos. Please check back shortly.
//                 </p>
//               </div>
//             ) : items.length === 0 ? (
//               <div className="mx-auto max-w-lg rounded-3xl border border-leaf-deep/10 bg-white p-10 text-center shadow-card">
//                 <h2 className="mb-2 font-display text-xl">No photos yet</h2>
//                 <p className="text-ink-soft">
//                   Photos will appear here soon — check back shortly.
//                 </p>
//               </div>
//             ) : (
//               <div className="columns-3 gap-5 max-md:columns-2 max-sm:columns-1 [&>*]:mb-5">
//                 {items.map((img) => (
//                   <figure
//                     key={img.id}
//                     className="break-inside-avoid overflow-hidden rounded-3xl border border-leaf-deep/10 bg-white shadow-card transition hover:shadow-cardlg"
//                   >
//                     <img
//                       src={`/api/gallery/${img.id}`}
//                       alt={img.title || "Malgudi's Naati Style Hotel photo"}
//                       loading="lazy"
//                       className="w-full object-cover"
//                     />
//                     {img.title && (
//                       <figcaption className="flex items-center justify-between gap-3 px-4 py-3 text-sm">
//                         <span className="font-medium">{img.title}</span>
//                         <span className="text-xs text-ink-soft">
//                           {img.createdAt}
//                         </span>
//                       </figcaption>
//                     )}
//                   </figure>
//                 ))}
//               </div>
//             )}
//           </div>
//         </section>
//       </main>

//       <SiteFooter />
//     </>
//   );
// }















///////////


"use client";

/* eslint-disable @next/next/no-img-element */
/**
 * DEMO GALLERY — for client presentation.
 * The MongoDB-backed version is commented out; demo dishes below are
 * hardcoded (Unsplash). To go live again, restore the DB version and
 * remove the demoDishes array.
 */
import { useState } from "react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { site } from "@/lib/content";

type Dish = {
  src: string;
  title: string;
  type: "veg" | "nonveg";
};

const demoDishes: Dish[] = [
  {
    src: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=800&q=80",
    title: "Donne Chicken Biryani",
    type: "nonveg",
  },
  {
    src: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=800&q=80",
    title: "Paneer Butter Masala",
    type: "veg",
  },
  {
    src: "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=800&q=80",
    title: "Naati Style Chicken Gravy",
    type: "nonveg",
  },
  {
    src: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=800&q=80",
    title: "Masala Dosa Platter",
    type: "veg",
  },
  {
    src: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=800&q=80",
    title: "Butter Chicken",
    type: "nonveg",
  },
  {
    src: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&q=80",
    title: "Crispy Samosas",
    type: "veg",
  },
  {
    src: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800&q=80",
    title: "Mutton Curry with Naan",
    type: "nonveg",
  },
  {
    src: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=800&q=80",
    title: "Pav Bhaji",
    type: "veg",
  },
  {
    src: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=800&q=80",
    title: "Seekh Kebabs",
    type: "nonveg",
  },
  {
    src: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=800&q=80",
    title: "South Indian Veg Thali",
    type: "veg",
  },
];

/** Indian menu-style veg / non-veg mark */
function FoodMark({ type }: { type: "veg" | "nonveg" }) {
  const color = type === "veg" ? "#1E7A2E" : "#8B2E12";
  return (
    <span
      className="grid h-[18px] w-[18px] flex-shrink-0 place-items-center rounded-[3px] border-2 bg-white"
      style={{ borderColor: color }}
      aria-label={type === "veg" ? "Vegetarian" : "Non-vegetarian"}
      title={type === "veg" ? "Veg" : "Non-Veg"}
    >
      {type === "veg" ? (
        <span
          className="h-[8px] w-[8px] rounded-full"
          style={{ background: color }}
        />
      ) : (
        <span
          className="h-0 w-0"
          style={{
            borderLeft: "5px solid transparent",
            borderRight: "5px solid transparent",
            borderBottom: `9px solid ${color}`,
          }}
        />
      )}
    </span>
  );
}

const FILTERS = [
  { key: "all", label: "All Dishes" },
  { key: "veg", label: "Veg" },
  { key: "nonveg", label: "Non-Veg" },
] as const;

export default function GalleryPage() {
  const [filter, setFilter] = useState<"all" | "veg" | "nonveg">("all");

  const items =
    filter === "all" ? demoDishes : demoDishes.filter((d) => d.type === filter);

  return (
    <>
      <SiteHeader />

      <main>
        {/* page hero band */}
        <section className="leaf-texture relative bg-leaf-deep py-16 text-center text-rice">
          <div className="relative mx-auto max-w-3xl px-6">
            <p className="section-eyebrow !text-turmeric">Gallery</p>
            <h1 className="mb-4 font-display text-[clamp(2rem,4.4vw,3.2rem)] font-normal leading-tight">
              Moments from Malgudi&apos;s
            </h1>
            <p className="text-rice/75">{site.tagline}</p>
          </div>
        </section>
        <div className="kolam-edge" />

        <section className="py-16 max-sm:py-10">
          <div className="mx-auto max-w-6xl px-6">
            {/* veg / non-veg filter tabs */}
            <div className="mb-10 flex flex-wrap items-center justify-center gap-3">
              {FILTERS.map((f) => (
                <button
                  key={f.key}
                  onClick={() => setFilter(f.key)}
                  className={`inline-flex items-center gap-2 rounded-full border-2 px-5 py-2.5 text-sm font-semibold transition ${
                    filter === f.key
                      ? "border-leaf-deep bg-leaf-deep text-rice"
                      : "border-leaf-deep/25 bg-white text-leaf-deep hover:border-turmeric"
                  }`}
                >
                  {f.key !== "all" && (
                    <FoodMark type={f.key as "veg" | "nonveg"} />
                  )}
                  {f.label}
                </button>
              ))}
            </div>

            {/* dish grid */}
            <div className="grid grid-cols-3 gap-6 max-md:grid-cols-2 max-sm:grid-cols-1">
              {items.map((dish) => (
                <figure
                  key={dish.src}
                  className="group overflow-hidden rounded-3xl border border-leaf-deep/10 bg-white shadow-card transition hover:-translate-y-1.5 hover:shadow-cardlg"
                >
                  <div className="overflow-hidden">
                    <img
                      src={dish.src}
                      alt={dish.title}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                  </div>
                  <figcaption className="flex items-center justify-between gap-3 px-4 py-3.5">
                    <span className="flex items-center gap-2.5 font-medium">
                      <FoodMark type={dish.type} />
                      {dish.title}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-1 text-[0.68rem] font-bold uppercase tracking-wider ${
                        dish.type === "veg"
                          ? "bg-[#1E7A2E]/10 text-[#1E7A2E]"
                          : "bg-[#8B2E12]/10 text-[#8B2E12]"
                      }`}
                    >
                      {dish.type === "veg" ? "Veg" : "Non-Veg"}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
