/** Built-in sections. Sections created from the admin portal are plain strings (their Firestore id). */
export type GalleryCategory = "events" | "felicitations" | "trips" | "competitions"

/** Order of the built-in sections on the Gallery page. */
export const builtInCategories: GalleryCategory[] = ["events", "felicitations", "trips", "competitions"]

export interface GalleryImage {
    src: string
    alt: string
}

export interface GalleryItem {
    slug: string
    title: string
    category: GalleryCategory | (string & {})
    /** Display name for sections created in the admin portal */
    categoryLabel?: string
    date: string
    location?: string
    description: string
    shortDescription: string
    participants?: string
    thumbnail: string
    thumbnailRotate?: number
    thumbnailHeaderStyle?: any
    images: GalleryImage[]
    videoUrl?: string
    studentQuote?: {
        text: string
        author: string
    }
    gradient: string
    icon: string
}

export const galleryItems: GalleryItem[] = [
    // ── Events & Workshops ─────────────────────────
    {
        slug: "sports-day",
        title: "Sports Day",
        category: "events",
        date: "August 2024",
        location: "Savardhat Village Ground",
        description:
            "Our inaugural Sports Day brought the entire village together. Students competed in races, tug-of-war, kabaddi, and relay events. It was more than competition — it was about building teamwork, discipline, and sportsmanship. Teachers and parents cheered from the sidelines as young athletes discovered their strength.",
        shortDescription:
            "A day of sportsmanship and teamwork across village grounds.",
        participants: "30+ students",
        thumbnail: "/ppes/events/sports_day/s2.jpg",
        images: [

            { src: "/ppes/events/sports_day/s2.jpg", alt: "Students competing on the field" },
            { src: "/ppes/events/sports_day/s3.jpg", alt: "Group celebration at Sports Day" },
        ],
        studentQuote: {
            text: "I never knew running could feel so good when your friends are cheering for you.",
            author: "Student, 8th Standard",
        },
        gradient: "from-green-500 to-emerald-700",
        icon: "🏅",
    },
    // {
    //     slug: "cultural-event",
    //     title: "Cultural Event",
    //     category: "events",
    //     date: "September 2024",
    //     location: "Savardhat Community Hall",
    //     description:
    //         "An evening dedicated to celebrating our roots. Students performed traditional Goan folk dances, sang Konkani songs, enacted short plays about village life, and showcased their oratory skills. The stage was theirs — and they owned it with pride and grace.",
    //     shortDescription:
    //         "Celebrating roots through folk dance, music, and drama.",
    //     thumbnail: "/ppes/events/my_health_my_growth/mhmg10.jpg",
    //     images: [
    //         { src: "/ppes/events/my_health_my_growth/mhmg12.jpg", alt: "Traditional dance performance" },
    //         { src: "/ppes/events/my_health_my_growth/mhmg13.jpg", alt: "Students singing Konkani songs" },
    //         { src: "/ppes/events/my_health_my_growth/mhmg14.jpg", alt: "Drama skit about village life" },
    //         { src: "/ppes/events/my_health_my_growth/mhmg15.jpg", alt: "Audience enjoying the show" },
    //     ],
    //     studentQuote: {
    //         text: "Performing in front of everyone made me realize I can do things I never imagined.",
    //         author: "Student, 9th Standard",
    //     },
    //     gradient: "from-purple-500 to-indigo-700",
    //     icon: "🎭",
    // },
    {
        slug: "healthcare-camp",
        title: "Healthcare Camp",
        category: "events",
        date: "September 2024",
        location: "Savardhat Village",
        description:
            "Dr. Amita Suryawanshi led a health awareness session covering hygiene, nutrition, and preventive care. Students learned about basic first aid, the importance of clean water, and how simple habits can transform health outcomes. Villagers were also invited, making it a community-wide event.",
        shortDescription:
            "Health awareness session led by Dr. Amita Suryawanshi.",
        thumbnail: "/ppes/events/my_health_my_growth/mhmg1.jpg",
        images: [
            { src: "/ppes/events/my_health_my_growth/mhmg2.jpg", alt: "Dr. Amita addressing students" },
            { src: "/ppes/events/my_health_my_growth/mhmg3.jpg", alt: "Students and parents" },
            { src: "/ppes/events/my_health_my_growth/mhmg4.jpg", alt: "Event poster" },
            { src: "/ppes/events/my_health_my_growth/mhmg5.jpg", alt: "The core team" },
            { src: "/ppes/events/my_health_my_growth/mhmg6.jpg", alt: "A token of thanks to Dr. Amita" },
            { src: "/ppes/events/my_health_my_growth/mhmg7.jpg", alt: "Prize for a student" },
            { src: "/ppes/events/my_health_my_growth/mhmg8.jpg", alt: "Prize for a parent" },
            { src: "/ppes/events/my_health_my_growth/mhmg9.jpg", alt: "Thanking Vasant Sir" },
            { src: "/ppes/events/my_health_my_growth/mhmg10.jpg", alt: "PPES, one family" },
            { src: "/ppes/events/my_health_my_growth/mhmg11.jpg", alt: "Closing ceremony" },
            { src: "/ppes/events/my_health_my_growth/mhmg13.jpg", alt: "Health check-up station" },
            { src: "/ppes/events/my_health_my_growth/mhmg14.jpg", alt: "Dr. Amita addressing students" },
            { src: "/ppes/events/my_health_my_growth/mhmg15.jpg", alt: "Vasant Sir, Priti Teacher and Nitin Sir thanking Dr. Amita" },
            { src: "/ppes/events/my_health_my_growth/mhmg16.jpg", alt: "Prize for a student" },
            { src: "/ppes/events/my_health_my_growth/mhmg17.jpg", alt: "Prize for a student" },
            { src: "/ppes/events/my_health_my_growth/mhmg18.jpg", alt: "Guidance from Priti Teacher" }
        ],
        studentQuote: {
            text: "We learned that staying healthy starts with small decisions every day.",
            author: "Student, 7th Standard",
        },
        gradient: "from-rose-500 to-red-700",
        icon: "🏥",
    },
    {
        slug: "robotics-workshop",
        title: "Robotics Workshop",
        category: "events",
        date: "11 January 2026",
        location: "Savardhat, Bicholim",
        description:
            "Prarambha Path Evening School (PPES), Savardhat, Bicholim, conducted a hands-on Robotics Workshop for its students on 11 January 2026. The workshop was conducted by Shri Bhikaji Gawade, assisted by Shri Jaganath Palyekar, initiated by Sansrujan Information Technology and supported & powered by Qurious Mind Infotainment Pvt. Ltd., Vasco, Goa. Students were introduced to the basics of robotics through an interactive talk, followed by a practical session where they built a robot and learned the concept of gearing. For many students, this was their first exposure to robotics, making the experience both exciting and inspiring. The session concluded with guidance on future opportunities in robotics and technology, motivating students to explore new learning paths. The workshop was coordinated by Shri Anish Bhiva Naik (Founding Member, PPES) and Shri Prathamesh Shinde. Students need access to future technologies, and such workshops help transform curiosity into confidence.",
        shortDescription:
            "Students built their first robot and learned the concept of gearing.",
        thumbnail: "/ppes/events/ml_ai_workshop/m1.jpg",
        images: [
            { src: "/ppes/events/ml_ai_workshop/m2.jpg", alt: "Students exploring robotics concepts" },
            { src: "/ppes/events/ml_ai_workshop/m3.jpg", alt: "Hands-on building session" },
            { src: "/ppes/events/ml_ai_workshop/m4.jpg", alt: "Group discussion on robotics applications" },
            { src: "/ppes/events/ml_ai_workshop/m5.jpg", alt: "Hands-on robotics activity" },
            { src: "/ppes/events/ml_ai_workshop/m6.jpg", alt: "Students working on robots" },
            { src: "/ppes/events/ml_ai_workshop/m7.jpg", alt: "Workshop session in progress" },
            { src: "/ppes/events/ml_ai_workshop/m9.jpg", alt: "Robotics concepts being explained" },
            { src: "/ppes/events/ml_ai_workshop/m10.jpg", alt: "Students learning about gearing" },
            { src: "/ppes/events/ml_ai_workshop/m11.jpg", alt: "Team problem-solving" },
            { src: "/ppes/events/ml_ai_workshop/m12.jpg", alt: "Building the robot" },
            { src: "/ppes/events/ml_ai_workshop/m13.jpg", alt: "Collaborative learning session" },
            { src: "/ppes/events/ml_ai_workshop/m14.jpg", alt: "Guided practice on robotics tools" },
            { src: "/ppes/events/ml_ai_workshop/m15.jpg", alt: "Students presenting findings" },
            { src: "/ppes/events/ml_ai_workshop/m16.jpg", alt: "Real-world robotics applications" },
            { src: "/ppes/events/ml_ai_workshop/m17.jpg", alt: "Instructor-led demonstration" },
            { src: "/ppes/events/ml_ai_workshop/m18.jpg", alt: "Group learning activity" },
            { src: "/ppes/events/ml_ai_workshop/m19.jpg", alt: "Students engaged in workshop" },
            { src: "/ppes/events/ml_ai_workshop/m20.jpg", alt: "Exploring how gears work" },
            { src: "/ppes/events/ml_ai_workshop/m21.jpg", alt: "Workshop highlights" },
            { src: "/ppes/events/ml_ai_workshop/m22.jpg", alt: "Technology exploration" },
            { src: "/ppes/events/ml_ai_workshop/m23.jpg", alt: "Students at robotics workshop" },
            { src: "/ppes/events/ml_ai_workshop/m24.jpg", alt: "Learning robotics fundamentals" },
            { src: "/ppes/events/ml_ai_workshop/m25.jpg", alt: "Interactive session moment" },
            { src: "/ppes/events/ml_ai_workshop/m26.jpg", alt: "Workshop discussion" },
            { src: "/ppes/events/ml_ai_workshop/m27.jpg", alt: "Students experimenting with gears" },
            { src: "/ppes/events/ml_ai_workshop/m28.jpg", alt: "Collaborative robot building" },
            { src: "/ppes/events/ml_ai_workshop/m29.jpg", alt: "Group photo at workshop" },
            { src: "/ppes/events/ml_ai_workshop/m30.jpg", alt: "Final workshop session" },
            { src: "/ppes/events/ml_ai_workshop/m31.jpg", alt: "Students with instructor" },
            { src: "/ppes/events/ml_ai_workshop/m32.jpg", alt: "Robotics workshop wrap-up" },
            { src: "/ppes/events/ml_ai_workshop/m33.jpg", alt: "Technology and learning" },
            { src: "/ppes/events/ml_ai_workshop/m34.jpg", alt: "Knowledge sharing session" },
            { src: "/ppes/events/ml_ai_workshop/m35.jpg", alt: "Workshop closing moment" },
        ],
        gradient: "from-cyan-500 to-blue-700",
        icon: "🤖",
    },

    // ── Felicitations ─────────────────────────────
    {
        slug: "10th-std-felicitation",
        title: "Felicitation of 10th Std Batch",
        category: "felicitations",
        date: "14 June 2026",
        location: "Prarambha Path Evening School",
        description:
            "A proud beginning and a memorable milestone. We celebrated the dedication, hard work and achievements of our 10th Std students at our very first felicitation programme. This felicitation was not just an event, but a recognition of perseverance and dreams turning into reality. We thank Sir Subhash Pal for being our Chief Guest. Your success is an inspiration to many. Keep shining and reaching new heights! Heartiest congratulations to all our achievers, and many more milestones to come.",
        shortDescription:
            "Our very first felicitation programme, honouring the 10th Std batch.",
        thumbnail: "/ppes/events/felicitation_10th/f1.jpg",
        images: [
            { src: "/ppes/events/felicitation_10th/f1.jpg", alt: "Our 10th Std achievers with their certificates" },
            { src: "/ppes/events/felicitation_10th/f2.jpg", alt: "Our 10th Std achievers" },
            { src: "/ppes/events/felicitation_10th/f3.jpg", alt: "Lighting the lamp" },
            { src: "/ppes/events/felicitation_10th/f4.jpg", alt: "Lighting the lamp" },
            { src: "/ppes/events/felicitation_10th/f5.jpg", alt: "Lighting the lamp" },
            { src: "/ppes/events/felicitation_10th/f6.jpg", alt: "Lighting the lamp" },
            { src: "/ppes/events/felicitation_10th/f7.jpg", alt: "Lighting the lamp" },
            { src: "/ppes/events/felicitation_10th/f8.jpg", alt: "Welcome song" },
            { src: "/ppes/events/felicitation_10th/f9.jpg", alt: "Compering the programme" },
            { src: "/ppes/events/felicitation_10th/f10.jpg", alt: "Compering the programme" },
            { src: "/ppes/events/felicitation_10th/f11.jpg", alt: "Compering the programme" },
            { src: "/ppes/events/felicitation_10th/f12.jpg", alt: "Compering the programme" },
            { src: "/ppes/events/felicitation_10th/f13.jpg", alt: "Welcome address" },
            { src: "/ppes/events/felicitation_10th/f14.jpg", alt: "Welcome address" },
            { src: "/ppes/events/felicitation_10th/f15.jpg", alt: "Welcome address" },
            { src: "/ppes/events/felicitation_10th/f16.jpg", alt: "Welcome address" },
            { src: "/ppes/events/felicitation_10th/f17.jpg", alt: "Dignitaries on stage" },
            { src: "/ppes/events/felicitation_10th/f18.jpg", alt: "Address from the stage" },
            { src: "/ppes/events/felicitation_10th/f19.jpg", alt: "Dignitaries on stage" },
            { src: "/ppes/events/felicitation_10th/f20.jpg", alt: "Dignitaries on stage" },
            { src: "/ppes/events/felicitation_10th/f21.jpg", alt: "Dignitaries on stage" },
            { src: "/ppes/events/felicitation_10th/f22.jpg", alt: "Dignitaries on stage" },
            { src: "/ppes/events/felicitation_10th/f23.jpg", alt: "Dignitaries on stage" },
            { src: "/ppes/events/felicitation_10th/f24.jpg", alt: "Dignitaries on stage" },
            { src: "/ppes/events/felicitation_10th/f25.jpg", alt: "Dignitaries on stage" },
            { src: "/ppes/events/felicitation_10th/f26.jpg", alt: "Address to the students" },
            { src: "/ppes/events/felicitation_10th/f27.jpg", alt: "Words of encouragement" },
            { src: "/ppes/events/felicitation_10th/f28.jpg", alt: "Address to the students" },
            { src: "/ppes/events/felicitation_10th/f29.jpg", alt: "Address to the students" },
            { src: "/ppes/events/felicitation_10th/f30.jpg", alt: "Address to the students" },
            { src: "/ppes/events/felicitation_10th/f31.jpg", alt: "Address to the students" },
            { src: "/ppes/events/felicitation_10th/f32.jpg", alt: "Welcoming our guests" },
            { src: "/ppes/events/felicitation_10th/f33.jpg", alt: "Welcoming our guests" },
            { src: "/ppes/events/felicitation_10th/f34.jpg", alt: "On stage" },
            { src: "/ppes/events/felicitation_10th/f35.jpg", alt: "Welcoming our guests" },
            { src: "/ppes/events/felicitation_10th/f36.jpg", alt: "Welcoming our guests" },
            { src: "/ppes/events/felicitation_10th/f37.jpg", alt: "Welcoming our guests" },
            { src: "/ppes/events/felicitation_10th/f38.jpg", alt: "Welcoming our guests" },
            { src: "/ppes/events/felicitation_10th/f39.jpg", alt: "Welcoming our guests" },
            { src: "/ppes/events/felicitation_10th/f40.jpg", alt: "Felicitating a student" },
            { src: "/ppes/events/felicitation_10th/f41.jpg", alt: "Felicitating a student" },
            { src: "/ppes/events/felicitation_10th/f42.jpg", alt: "Felicitating a student" },
            { src: "/ppes/events/felicitation_10th/f43.jpg", alt: "Felicitating a student" },
            { src: "/ppes/events/felicitation_10th/f44.jpg", alt: "Felicitating a student" },
            { src: "/ppes/events/felicitation_10th/f45.jpg", alt: "Felicitating a student" },
            { src: "/ppes/events/felicitation_10th/f46.jpg", alt: "Felicitating a student" },
            { src: "/ppes/events/felicitation_10th/f47.jpg", alt: "Felicitating a student" },
            { src: "/ppes/events/felicitation_10th/f48.jpg", alt: "Felicitating a student" },
            { src: "/ppes/events/felicitation_10th/f49.jpg", alt: "Felicitating a student" },
            { src: "/ppes/events/felicitation_10th/f50.jpg", alt: "Felicitating a student" },
            { src: "/ppes/events/felicitation_10th/f51.jpg", alt: "Felicitating a student" },
            { src: "/ppes/events/felicitation_10th/f52.jpg", alt: "Felicitating a student" },
            { src: "/ppes/events/felicitation_10th/f53.jpg", alt: "Felicitating a student" },
            { src: "/ppes/events/felicitation_10th/f54.jpg", alt: "Students and parents in the audience" },
            { src: "/ppes/events/felicitation_10th/f55.jpg", alt: "Students in the audience" },
            { src: "/ppes/events/felicitation_10th/f56.jpg", alt: "Parents and guests" },
            { src: "/ppes/events/felicitation_10th/f57.jpg", alt: "Moments with our guests" },
            { src: "/ppes/events/felicitation_10th/f58.jpg", alt: "In the audience" },
            { src: "/ppes/events/felicitation_10th/f59.jpg", alt: "In the audience" },
            { src: "/ppes/events/felicitation_10th/f60.jpg", alt: "In the audience" },
            { src: "/ppes/events/felicitation_10th/f61.jpg", alt: "In the audience" },
            { src: "/ppes/events/felicitation_10th/f62.jpg", alt: "In the audience" },
            { src: "/ppes/events/felicitation_10th/f63.jpg", alt: "In the audience" },
            { src: "/ppes/events/felicitation_10th/f64.jpg", alt: "In the audience" },
            { src: "/ppes/events/felicitation_10th/f65.jpg", alt: "The proud batch with their awards" },
            { src: "/ppes/events/felicitation_10th/f66.jpg", alt: "Everyone together" },
            { src: "/ppes/events/felicitation_10th/f67.jpg", alt: "The PPES family" },
            { src: "/ppes/events/felicitation_10th/f68.jpg", alt: "The proud batch" },
            { src: "/ppes/events/felicitation_10th/f69.jpg", alt: "The proud batch" },
            { src: "/ppes/events/felicitation_10th/f70.jpg", alt: "The proud batch" },
        ],
        gradient: "from-amber-500 to-orange-700",
        icon: "🎓",
    },

    // ── Trips ─────────────────────────────────────
    {
        slug: "panjim-museum-trip",
        title: "Panjim Museum Trip",
        category: "trips",
        date: "October 2024",
        location: "Panjim, Goa",
        description:
            "Students visited Miramar Beach, the Goa Science Centre, Yog Path, and the State Museum in Panjim. For many, this was their first trip outside the village. They explored Goa's history, touched science exhibits, walked along the sea, and returned with stories that changed how they see their own world.",
        shortDescription:
            "Exploring Panjim — Miramar, Science Centre, Museum, and more.",
        thumbnail: "/ppes/trips/panjim_trip/p1.jpg",
        images: [
            { src: "/ppes/trips/panjim_trip/p1.jpg", alt: "" },
            { src: "/ppes/trips/panjim_trip/p2.jpg", alt: "" },
            { src: "/ppes/trips/panjim_trip/p3.jpg", alt: "" },
            { src: "/ppes/trips/panjim_trip/p4.jpg", alt: "" },
            { src: "/ppes/trips/panjim_trip/p5.jpg", alt: "" },
            { src: "/ppes/trips/panjim_trip/p6.jpg", alt: "" },
            { src: "/ppes/trips/panjim_trip/p7.jpg", alt: "" },
            { src: "/ppes/trips/panjim_trip/p8.jpg", alt: "" },
            { src: "/ppes/trips/panjim_trip/p9.jpg", alt: "" },
            { src: "/ppes/trips/panjim_trip/p10.jpg", alt: "" },
            { src: "/ppes/trips/panjim_trip/p11.jpg", alt: "" },
            { src: "/ppes/trips/panjim_trip/p12.jpg", alt: "" },
            { src: "/ppes/trips/panjim_trip/p13.jpg", alt: "" },
            { src: "/ppes/trips/panjim_trip/p14.jpg", alt: "" },
            { src: "/ppes/trips/panjim_trip/p15.jpg", alt: "" },
            { src: "/ppes/trips/panjim_trip/p16.jpg", alt: "" },
            { src: "/ppes/trips/panjim_trip/p17.jpg", alt: "" },
            { src: "/ppes/trips/panjim_trip/p18.jpg", alt: "" },
            { src: "/ppes/trips/panjim_trip/p19.jpg", alt: "" },
            { src: "/ppes/trips/panjim_trip/p20.jpg", alt: "" },
        ],
        studentQuote: {
            text: "There was so much to learn in our own area, but today it felt different and more beautiful.",
            author: "Student, Panjim Field Trip",
        },
        gradient: "from-amber-500 to-orange-700",
        icon: "🚌",
    },
    {
        slug: "nature-hunt-trip",
        title: "Nature Hunt Trip",
        category: "trips",
        date: "November 2024",
        location: "Savardhat Forest Area",
        description:
            "An environmental awareness walk through the village's natural landscape. Students identified local plant species, learned about biodiversity, discussed deforestation impacts, and documented their findings. The trip reinforced the idea that education can happen anywhere — especially in nature.",
        shortDescription:
            "Discovering biodiversity and environmental awareness in our own backyard.",
        thumbnail: "/ppes/trips/nature_hunt/n1.jpeg",
        images: [
            { src: "/ppes/trips/nature_hunt/n1.jpeg", alt: "Nature Hunt beginning" },
            { src: "/ppes/trips/nature_hunt/n2.jpeg", alt: "Students on the forest trail" },
            { src: "/ppes/trips/nature_hunt/n3.jpeg", alt: "Identifying local plant species" },
            { src: "/ppes/trips/nature_hunt/n4.jpeg", alt: "Stream crossing adventure" },
            { src: "/ppes/trips/nature_hunt/n5.jpeg", alt: "Group reflection session outdoors" },
            { src: "/ppes/trips/nature_hunt/n6.jpeg", alt: "Exploring forest biodiversity" },
            { src: "/ppes/trips/nature_hunt/n7.jpeg", alt: "Documenting nature findings" },
            { src: "/ppes/trips/nature_hunt/n8.jpeg", alt: "Students in the forest" },
            { src: "/ppes/trips/nature_hunt/n9.jpeg", alt: "Nature observation activity" },
            { src: "/ppes/trips/nature_hunt/n10.jpeg", alt: "Group photo at nature hunt" },
        ],
        studentQuote: {
            text: "I walk past these trees every day, but today I actually saw them for the first time.",
            author: "Student, 8th Standard",
        },
        gradient: "from-green-600 to-teal-800",
        icon: "🌿",
    },

    // ── Competitions ──────────────────────────────
    {
        slug: "painting-competition",
        title: "Prarambh — Path in Savardhat",
        category: "competitions",
        date: "October 2024",
        location: "Savardhat Village School",
        description: "",
        shortDescription:
            "Prarambh — the beginning of creativity and expression at Savardhat.",
        participants: "35+ students",
        thumbnail: "/ppes/shiksha_sarvarthi/IMG-20240615-WA0006.jpg",
        images: [
            { src: "/ppes/shiksha_sarvarthi/IMG-20240615-WA0010.jpg", alt: "" },
            { src: "/ppes/shiksha_sarvarthi/IMG-20240615-WA0024.jpg", alt: "" },
            { src: "/ppes/shiksha_sarvarthi/IMG-20240615-WA0026.jpg", alt: "" },
        ],
        gradient: "from-pink-500 to-fuchsia-700",
        icon: "🎨",
    },

]

export const categoryLabels: Record<string, string> = {
    all: "All",
    events: "Events & Workshops",
    felicitations: "Felicitations",
    trips: "Trips",
    competitions: "Competitions",
}

export function getGalleryItem(slug: string): GalleryItem | undefined {
    return galleryItems.find((item) => item.slug === slug)
}

export function getGalleryItemsByCategory(
    category: GalleryCategory | "all"
): GalleryItem[] {
    if (category === "all") return galleryItems
    return galleryItems.filter((item) => item.category === category)
}
