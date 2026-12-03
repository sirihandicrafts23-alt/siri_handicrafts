export interface BlogSection {
  heading: string
  paragraphs: string[]
  quote?: string
}

export interface BlogGalleryImage {
  src: string
  alt: string
  caption?: string
}

export interface BlogExternalLink {
  url: string
  label: string
  sourceName: string
}

export interface Location {
  city: string
  state: string
  mapurl: string
  name: string
  district: string
}

export interface BlogPost {
  slug: string
  title: string
  subtitle: string
  category: string
  publishedAt: string
  readTime: string
  author: string
  coverImage: string
  galleryImages?: BlogGalleryImage[]
  externalLink?: BlogExternalLink
  summary: string
  highlights: string[]
  sections: BlogSection[]
  location?: Location
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "art-of-mental-health-seminar-mahamayee-mahila-mahavidyalaya",
    title:
      "Art of Mental Health: Emotional Wellness Seminar at Mahamayee Mahila Mahavidyalaya",
    subtitle:
      "Conducted by Amruta Srirangam under the Shaktishree Empowerment Cell in Brahmapur, in the esteemed presence of Chief Guest Dr. Sruti Mishra (Psychiatrist, MKCG Medical College), and featured on Nirikhyaka News.",
    category: "Media & Community",
    publishedAt: "November 30, 2026",
    readTime: "4 min read",
    author: "Amruta Srirangam • Siri Handicrafts Studio",
    coverImage: "/blog/mahamayee/mahamayee_workshop.webp",
    externalLink: {
      url: "https://nirikhyaka.com/2026/11/30/ମହାମାୟୀ-କଲେଜରେ-ଚିତ୍ରକଳା/",
      label: "Read Original News Report",
      sourceName: "Nirikhyaka News",
    },
    galleryImages: [
      {
        src: "/blog/mahamayee/save1.webp",
        alt: "Amruta Srirangam addressing students at the Art of Mental Health seminar at Mahamayee Mahila Mahavidyalaya, Brahmapur",
        caption:
          "Interactive art and emotional wellness session with students at Mahamayee Mahila Mahavidyalaya.",
      },
      {
        src: "/blog/mahamayee/save2.webp",
        alt: "Chief Guest Dr. Sruti Mishra and dignitaries during the Shaktishree Empowerment Cell programme in Brahmapur",
        caption:
          "Programme highlights in the presence of Chief Guest Dr. Sruti Mishra and the Shaktishree Empowerment Cell.",
      },
      {
        src: "/blog/mahamayee/save3.webp",
        alt: "Selfie with women of the future, finding their way to happiness through art.",
        caption:
          "A selfie with lovely Mahamayee school students, empowering themselves through art.",
      },
      {
        src: "/blog/mahamayee/save4.webp",
        alt: "A group picture with class and its head.",
        caption:
          "Concluding the event with a group picture and a good memory with all these little artists.",
      },
    ],
    summary:
      "Featured on Nirikhyaka News channel and website: On 30.11.2026, Amruta Srirangam conducted an emotional and mental health awareness seminar organized by the Shaktishree Empowerment Cell at Mahamayee Mahila Mahavidyalaya, Brahmapur, Ganjam—highlighting how expressive art nurtures emotional resilience among women and young girls.",
    highlights: [
      "Held on 30.11.2026 by the Shaktishree Empowerment Cell, Mahamayee Mahila Mahavidyalaya, Brahmapur, Ganjam",
      "Graced by Chief Guest Dr. Sruti Mishra, Psychiatrist, MKCG Medical College",
      "Art-led awareness session by Amruta Srirangam supporting mental well-being for women and girl students",
      "Published and telecast by Nirikhyaka News channel and website",
    ],
    sections: [
      {
        heading: "Art as a Pathway to Emotional Well-Being",
        paragraphs: [
          "On November 30, 2026, the Shaktishree Empowerment Cell of Mahamayee Mahila Mahavidyalaya in Brahmapur, Ganjam organized an emotional and mental health awareness programme titled 'Art of Mental Health.' Conducted by artist Amruta Srirangam of Siri Handicrafts, the seminar explored how creative expression serves as a calming and restorative outlet for women and young girl students.",
          "Through interactive visual demonstrations and open discussion, participants discovered how mindful brushwork, color expression, and creative focus help release everyday stress, process unspoken emotions, and build inner clarity.",
        ],
      },
      {
        heading: "Insights From Chief Guest Dr. Sruti Mishra",
        paragraphs: [
          "The seminar took place in the distinguished presence of Chief Guest Dr. Sruti Mishra, Psychiatrist at MKCG Medical College, who shared vital perspectives on emotional awareness, breaking stigma around mental health, and adopting healthy creative habits early in life.",
          "Bringing clinical psychiatric guidance together with hands-on artistic practice gave students both practical understanding of mental wellness and an accessible creative tool they can return to anytime.",
        ],
        quote:
          "Art gives unspoken emotions a gentle, constructive voice—empowering young women and girls to release stress and nurture lasting mental resilience.",
      },
      {
        heading: "Featured on Nirikhyaka News Channel & Website",
        paragraphs: [
          "Recognizing the positive impact of bringing art-driven mental health awareness to women's educational institutions in Ganjam, the event was covered and published by Nirikhyaka News channel and its official website.",
          "For Siri Handicrafts, this milestone reflects a mission that goes beyond studio commissions—using art as a meaningful medium to inspire mindfulness, confidence, and emotional well-being across the community.",
        ],
      },
    ],
    location: {
      city: "Brahmapur",
      state: "Odisha",
      name: "Mahamayee Mahila Mahavidyalaya",
      mapurl: "https://maps.app.goo.gl/t8qtz1f5LZDsTEoL8",
      district: "Ganjam",
    },
  },
  // ...keep your remaining blog posts below
]
//   {
//     slug: "caring-for-hand-painted-traditional-art",
//     title: "Caring for Hand-Painted Traditional Art in Indian Homes",
//     subtitle:
//       "Simple placement, lighting, and cleaning habits to preserve the brilliance of your handcrafted paintings for generations.",
//     category: "Art Care Guide",
//     publishedAt: "November 04, 2026",
//     readTime: "4 min read",
//     author: "Siri Handicrafts Studio",
//     coverImage: "/blog/art-care-guide.webp",
//     summary:
//       "Handcrafted paintings deserve thoughtful placement. Learn how to protect gold-accented wooden panels and canvas works from direct sunlight, monsoon humidity, and harsh cleaners.",
//     highlights: [
//       "Avoid direct afternoon sunlight and damp exterior walls",
//       "Dust gently using only a dry, soft microfiber cloth",
//       "Use warm 2700K–3000K spotlights to make gold detailing glow",
//     ],
//     sections: [
//       {
//         heading: "Choosing the Ideal Wall & Lighting",
//         paragraphs: [
//           "Hang hand-painted panels on interior walls away from harsh direct sunlight, which can gradually fade organic pigments over many years.",
//           "Warm accent lighting (2700K to 3000K) positioned slightly above the frame brings out the three-dimensional sheen of gold leaf and metallic brushwork.",
//         ],
//       },
//       {
//         heading: "Safe Dusting & Monsoon Precautions",
//         paragraphs: [
//           "Never spray glass cleaner, water, or chemical polishes directly onto a hand-painted surface. Instead, lightly brush away dust every few weeks with a clean, dry microfiber cloth or soft paintbrush.",
//           "During heavy monsoon months, ensure good room ventilation and keep wooden artworks slightly spaced from walls prone to dampness.",
//         ],
//         quote:
//           "A dry soft cloth and warm indoor lighting are all a well-sealed handcrafted painting needs to stay radiant.",
//       },
//     ],
//   },

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug)
}
