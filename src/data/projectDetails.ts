// Conflict resolved
export interface ProjectDetail {
    id: string;
    title: string;
    tagline: string;
    timeline: string;
    role: string;
    team: string;
    status: string;
    overview: string;
    features?: string[];
    whyBuilt?: string[];
    techStack: { name: string; icon: string; isDarkIcon?: boolean; lightIcon?: string }[];
    impact?: string[];
    futurePlans?: string[];
    image?: string;
    github: string;
    liveLink?: string;
    downloadLink?: string;
    ctaLabel?: string;
    screenshots?: string[];
    category: 'personal' | 'freelance';
}

export const projectDetails: Record<string, ProjectDetail> = {
    "shonen": {
        id: "shonen",
        title: "Shonen",
        tagline: "A full-stack marketplace for manga and collectibles built with React, Node.js, and MongoDB, featuring multi-role dashboards.",
        timeline: "2 months",
        role: "Full Stack Developer",
        team: "Solo",
        status: "Live",
        overview: "Shonen is a multi-vendor marketplace for manga, comics, and collectibles. Built to explore MERN stack development, it integrates custom merchant workflows, payment flows, and authentication.",
        features: [
            "Browse and purchase manga, comics, and action figures.",
            "Access dedicated dashboards customized for customers, admins, or sellers.",
            "Search items and filter products by category.",
            "List items and manage store inventory as a merchant.",
            "Open and resolve transaction disputes directly on the platform.",
            "Synchronize your cart and wishlist across devices.",
            "Log in securely using role-based JWT authentication."
        ],
        whyBuilt: [
            "To build a complete MERN stack application from scratch.",
            "To learn multi-role authorization and dashboard routing.",
            "To implement payment gateways and Cloudinary asset management.",
            "To create a storefront for the collectible community."
        ],
        techStack: [
            { name: "React", icon: "https://ik.imagekit.io/shubhampathak/portfolio/icons/react-original.svg" },
            { name: "Redux", icon: "https://ik.imagekit.io/shubhampathak/portfolio/icons/redux-original.svg" },
            { name: "Node.js", icon: "https://ik.imagekit.io/shubhampathak/portfolio/icons/nodejs-original.svg" },
            { name: "Express.js", icon: "https://ik.imagekit.io/shubhampathak/portfolio/express.png?tr=f-auto,lo-true" },
            { name: "MongoDB", icon: "https://ik.imagekit.io/shubhampathak/portfolio/icons/mongodb-original.svg" },
            { name: "Tailwind CSS", icon: "https://ik.imagekit.io/shubhampathak/portfolio/icons/tailwindcss-original.svg" },
            { name: "Razorpay", icon: "https://ik.imagekit.io/shubhampathak/portfolio/icons/razorpay.png" },
            { name: "Firebase", icon: "https://ik.imagekit.io/shubhampathak/portfolio/firebase_auth.png?tr=f-auto,lo-true" }
        ],
        impact: [
            "Architected a scalable multi-vendor system with real-time inventory management.",
            "Implemented a secure Razorpay payment flow with automated order tracking.",
            "Optimized media delivery using Cloudinary for high-fidelity collectible visuals.",
            "Designed an intuitive dispute resolution system to ensure platform trust."
        ],
        image: "https://ik.imagekit.io/shubhampathak/portfolio/shonen.png?tr=f-auto,lo-true",
        github: "https://github.com/shubham-pathak1/shonen",
        liveLink: "https://shonen-app.vercel.app/",
        category: "personal"
    },
    "doorlist": {
        id: "doorlist",
        title: "Doorlist",
        tagline: "A multi-event concert ticketing platform built with React, Bun, Express, MongoDB, and Redis, featuring a waiting room, seat reservations, and Razorpay checkout.",
        timeline: "1 month",
        role: "Full Stack Developer",
        team: "Solo",
        status: "Completed",
        overview: "Doorlist is a multi-event concert ticketing platform for managing live shows, standing tickets, and numbered balcony seats. It handles waiting room admissions, 5-minute seat holds, revision-protected inventory commits, digital QR tickets, and an organizer workspace for publishing, check-in, cancellations, and analytics.",
        features: [
            "Event catalog with dedicated booking pages for standing tickets and numbered balcony seats (up to 4 per booking).",
            "Admission waiting room backed by MongoDB or Redis sorted sets with atomic batching.",
            "Compare-and-swap MongoDB inventory with 5-minute holds and idempotent checkout retries.",
            "Simulated and Razorpay test-mode checkout with signed callback verification, webhooks, and payment reconciliation.",
            "Private QR-coded digital tickets, PDF ticket/receipt downloads, and optional Google sign-in or emailed recovery links.",
            "Organizer workspace for event publishing, staff permissions, QR door check-in, cancellations, refunds, audit logs, and analytics."
        ],
        techStack: [
            { name: "React", icon: "https://ik.imagekit.io/shubhampathak/portfolio/icons/react-original.svg" },
            { name: "Bun", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bun/bun-original.svg" },
            { name: "Express.js", icon: "https://ik.imagekit.io/shubhampathak/portfolio/express.png?tr=f-auto,lo-true" },
            { name: "MongoDB", icon: "https://ik.imagekit.io/shubhampathak/portfolio/icons/mongodb-original.svg" },
            { name: "Redis", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg" },
            { name: "Razorpay", icon: "https://ik.imagekit.io/shubhampathak/portfolio/icons/razorpay.png" }
        ],
        image: "https://ik.imagekit.io/shubhampathak/portfolio/doorlist.png?tr=f-auto,lo-true",
        screenshots: [
            "https://ik.imagekit.io/shubhampathak/portfolio/doorlist_booking.png?tr=f-auto,lo-true",
            "https://ik.imagekit.io/shubhampathak/portfolio/tickets.png?tr=f-auto,lo-true",
            "https://ik.imagekit.io/shubhampathak/portfolio/tickets_2.png?tr=f-auto,lo-true"
        ],
        github: "",
        liveLink: "https://doorlist-self.vercel.app/",
        category: "personal"
    },
    "tribunal": {
        id: "tribunal",
        title: "Tribunal",
        tagline: "A phishing-detection browser extension built with React, Flask, and Firebase, featuring targeted DOM extraction for Gmail and Outlook.",
        timeline: "2 months",
        role: "Frontend Developer",
        team: "Team of 4",
        status: "Completed",
        overview: "Tribunal is a phishing-detection browser extension designed to protect users against malicious emails. It implements targeted email-content extraction from Gmail and Outlook web interfaces using DOM filtering, connects to a Flask authentication backend, and includes a landing page and an admin dashboard for user management and usage statistics.",
        features: [
            "Implemented email-content extraction from Gmail and Outlook using targeted DOM filtering for a phishing-detection browser extension.",
            "Integrated Flask-based authentication and tested extraction across Chrome, Firefox, Gmail, and Outlook.",
            "Developed the landing page and admin dashboard for user management and usage statistics."
        ],
        techStack: [
            { name: "JavaScript", icon: "https://ik.imagekit.io/shubhampathak/portfolio/icons/javascript-original.svg" },
            { name: "React", icon: "https://ik.imagekit.io/shubhampathak/portfolio/icons/react-original.svg" },
            { name: "Flask", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flask/flask-original.svg", isDarkIcon: true },
            { name: "Firebase", icon: "https://ik.imagekit.io/shubhampathak/portfolio/icons/firebase-plain.svg" }
        ],
        github: "",
        category: "personal"
    },
    "orca": {
        id: "orca",
        title: "Orca",
        tagline: "A lightweight local music player built with Rust and Slint. Currently at the latest v0.10.0 alpha version with 60+ GitHub stars and 300+ cumulative downloads.",
        timeline: "Ongoing",
        role: "Lead Developer",
        team: "Solo",
        status: "v0.10.0 Alpha Released",
        overview: "Orca is a desktop music player for local audio files. I started it because I wanted a minimal player with a clean UI and UX that stays lightweight and focused on everyday offline listening.",
        features: [
            "Offline playback, search, alphabetical browsing and nested music folders",
            "Songs, artists, albums, genres, playlists and one-click Liked Songs, with list and grid views",
            "Gapless playback, shuffle, repeat, queue reordering and session restore",
            "Synced and word-timed lyrics, click-to-seek, LRC import and online fetching",
            "Waveform and classic seekbars, compact player and full-player lyrics",
            "Song tags and embedded cover editing, bulk album, artist and genre tag updates",
            "Online artwork lookup, custom collection covers and M3U playlist import/export",
            "Light and dark themes, custom fonts, minimal mode, dynamic accents and cover backgrounds",
            "Windows media controls, tray integration and keyboard shortcuts",
            "Shared, exclusive and unprocessed WASAPI modes for supported devices and formats."
        ],
        whyBuilt: [
            "I wanted a local music player that is minimal, lightweight, and focused purely on offline listening.",
            "Many available desktop players felt either visually outdated or bundled with extra features and services I didn't need.",
            "I wanted to build a native desktop app with Rust and Slint that combines a responsive interface with low resource usage."
        ],
        techStack: [
            { name: "Rust", icon: "https://ik.imagekit.io/shubhampathak/portfolio/rust.png?tr=f-auto,lo-true" },
            { name: "Slint", icon: "https://ik.imagekit.io/shubhampathak/portfolio/icons/slint-icon.png", isDarkIcon: true },
            { name: "Rodio", icon: "https://ik.imagekit.io/shubhampathak/portfolio/rust.png?tr=f-auto,lo-true" },
            { name: "Lofty", icon: "https://ik.imagekit.io/shubhampathak/portfolio/rust.png?tr=f-auto,lo-true" }
        ],
        impact: [
            "Currently at the latest v0.10.0 alpha version with 60+ GitHub stars and 300+ cumulative downloads.",
            "Demonstrated that a native Rust and Slint desktop application can deliver a fluid UI with a minimal memory footprint."
        ],
        futurePlans: [
            "Cross-platform support: currently limited to Windows, with Linux support planned first, followed by macOS.",
            "Advanced equalizer and DSP audio filters."
        ],
        image: "https://ik.imagekit.io/shubhampathak/portfolio/orca-logo.png",
        screenshots: [
            "https://ik.imagekit.io/shubhampathak/orca-web/library.png?updatedAt=1794917862701",
            "https://ik.imagekit.io/shubhampathak/orca-web/fullplayer_lyrics.png?updatedAt=1794918403553",
            "https://ik.imagekit.io/shubhampathak/orca-web/artist.png?updatedAt=1794918403464",
            "https://ik.imagekit.io/shubhampathak/orca-web/album.png?updatedAt=1794918403384",
            "https://ik.imagekit.io/shubhampathak/orca-web/fullplayer_gradientbg.png?updatedAt=1794918403538",
            "https://ik.imagekit.io/shubhampathak/orca-web/metadata_editor.png?updatedAt=1794918403291"

        ],
        github: "https://github.com/shubham-pathak1/orca",
        liveLink: "https://orca-music.vercel.app/",
        downloadLink: "https://github.com/shubham-pathak1/orca/tags",
        ctaLabel: "Download Release",
        category: "personal"
    },
    "wink": {
        id: "wink",
        title: "Wink",
        tagline: "A tiny Windows system-tray utility built with Rust that keeps your computer awake and prevents display sleep.",
        timeline: "1 week",
        role: "Solo Developer",
        team: "Solo",
        status: "v0.1.0 Released",
        overview: "Wink is a Windows system-tray utility that keeps your PC awake and prevents the display from turning off. It works without modifying Windows power plans.",
        features: [
            "Stay awake: blocks system sleep and display timeout via Windows API execution states.",
            "Allow sleep: restores default power behavior with one click.",
            "Runs silently in the system tray with a minimal resource footprint.",
            "Ships with an NSIS installer."
        ],
        whyBuilt: [
            "I needed a lightweight, zero-overhead way to keep my Windows PC awake during long tasks without changing Windows power plans."
        ],
        techStack: [
            { name: "Rust", icon: "https://ik.imagekit.io/shubhampathak/portfolio/rust.png?tr=f-auto,lo-true" },
            { name: "Windows API", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/windows8/windows8-original.svg" }
        ],
        image: "https://ik.imagekit.io/shubhampathak/portfolio/wink_icon.png",
        screenshots: [
            "https://ik.imagekit.io/shubhampathak/portfolio/s1.png",
            "https://ik.imagekit.io/shubhampathak/portfolio/s2.png"
        ],
        github: "https://github.com/shubham-pathak1/wink",
        downloadLink: "https://github.com/shubham-pathak1/wink/releases",
        ctaLabel: "Download Release",
        category: "personal"
    },
    "kanha-salad": {
        id: "kanha-salad",
        title: "Kanha Salad",
        tagline: "A subscription ordering platform for a local cloud kitchen built with Next.js and MongoDB, featuring dynamic daily menus and slot management.",
        timeline: "1 month",
        role: "Full Stack Developer",
        team: "Team of 2",
        status: "Completed",
        overview: "A full-stack web application built for a local cloud kitchen, supporting recurring meal plan subscriptions, dynamic daily menus, and scheduled morning and evening delivery slots.",
        features: [
            "Recurring meal subscriptions with morning and evening delivery slot selection.",
            "Dynamic daily menu management with rotating salad options.",
            "User dashboard for tracking active subscriptions and order history.",
            "Responsive ordering flow optimized for both mobile and desktop screens."
        ],
        whyBuilt: [
            "The client needed a dedicated platform to handle recurring meal subscriptions instead of manual phone or messaging coordination.",
            "Built custom scheduling logic to manage morning and evening delivery windows alongside rotating menus."
        ],
        techStack: [
            { name: "Next.js", icon: "https://ik.imagekit.io/shubhampathak/portfolio/icons/nextjs-original.svg", isDarkIcon: true },
            { name: "MongoDB", icon: "https://ik.imagekit.io/shubhampathak/portfolio/icons/mongodb-original.svg" },
            { name: "Tailwind CSS", icon: "https://ik.imagekit.io/shubhampathak/portfolio/icons/tailwindcss-original.svg" }
        ],
        image: "https://ik.imagekit.io/shubhampathak/portfolio/kanha_salad.png?tr=f-auto,lo-true",
        github: "", // Client project, no public repo
        liveLink: "https://kanhasalad.in/",
        category: "freelance"
    },
    "shlok-datar": {
        id: "shlok-datar",
        title: "Shlok Datar's Portfolio",
        tagline: "A showcase portfolio website built with Next.js, React, and Framer Motion for a classical tabla player.",
        timeline: "1 week",
        role: "Frontend Developer",
        team: "Solo",
        status: "Live",
        overview: "This website serves as a digital portfolio for Shlok Datar, showcasing his Tabla and Navratri performances.",
        whyBuilt: [
            "To establish a digital presence for an artist.",
        ],
        techStack: [
            { name: "Next.js", icon: "https://ik.imagekit.io/shubhampathak/portfolio/icons/nextjs-original.svg", isDarkIcon: true },
            { name: "React", icon: "https://ik.imagekit.io/shubhampathak/portfolio/icons/react-original.svg" },
            { name: "Tailwind CSS", icon: "https://ik.imagekit.io/shubhampathak/portfolio/icons/tailwindcss-original.svg" },
            { name: "Framer Motion", icon: "https://ik.imagekit.io/shubhampathak/portfolio/icons/framer-icon.svg" }
        ],
        image: "https://ik.imagekit.io/shubhampathak/portfolio/shlok_datar_portfolio?updatedAt=1789327562534",
        github: "", // Client project, no public repo
        liveLink: "https://shlokdatar.vercel.app/",
        category: "freelance"
    }
};
