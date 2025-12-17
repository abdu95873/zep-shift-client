


const projects = [
    {
        tag: "Travel",
        title: "Easy Booking for Dream Trips",
        description:
            "Triply is a hassle-free and effective tour solution that helps travelers plan and book dream trips from one place.",
        stats: [
            { label: "Pages in Projects", value: "40+" },
            { label: "Retention Growth", value: "36%" },
        ],
        author: {
            name: "Shubho Al-Faroque",
            role: "Triply CEO",
            avatar: "https://i.pravatar.cc/100",
        },
        bg: "bg-indigo-200",
        gradient: "from-indigo-500 to-blue-500",
        image: "https://cdn.prod.website-files.com/672a72b52eb5f37692d645a9/67ac7758594e31e0312a925f_e0482580c600f74a17f23e4f9a90e82e_1.avif",
    },

    {
        tag: "Healthcare",
        title: "Revolutionize Fitness Goals",
        description:
            "Fitmate transforms fitness experiences with flexible gym access and AI-driven insights tailored to user goals.",
        stats: [
            { label: "Active Users", value: "120K+" },
            { label: "User Growth", value: "42%" },
        ],
        author: {
            name: "Dr. Alex Morgan",
            role: "Fitmate Founder",
            avatar: "https://i.pravatar.cc/101",
        },
        bg: "bg-rose-200",
        gradient: "from-cyan-500 to-teal-500",
        image: "https://cdn.prod.website-files.com/672a72b52eb5f37692d645a9/67ac7759bb3dd367d1496be0_7bc437d91a35f0cfd064cdc379817e74_2.avif",
    },

    {
        tag: "E-Commerce",
        title: "Smart Online Shopping Experience",
        description:
            "Shoply enhances online shopping with personalized recommendations and seamless checkout experiences.",
        stats: [
            { label: "Products Listed", value: "15K+" },
            { label: "Conversion Rate", value: "28%" },
        ],
        author: {
            name: "Nina Roberts",
            role: "Shoply Product Lead",
            avatar: "https://i.pravatar.cc/102",
        },
        bg: "bg-yellow-200",
        gradient: "from-rose-500 to-pink-500",
        image: "https://cdn.prod.website-files.com/672a72b52eb5f37692d645a9/67ac7758837d0dffb8e32f63_137e4404fe981fb7e0f2f0db1f9ec8e1_3.avif",
    },
    {
        tag: "FinTech",
        title: "Smarter Digital Payments",
        description:
            "Payzo simplifies digital transactions with secure payments, real-time analytics, and seamless user experiences.",
        stats: [
            { label: "Monthly Transactions", value: "2.5M+" },
            { label: "Revenue Growth", value: "38%" },
        ],
        author: {
            name: "Ryan Patel",
            role: "Payzo CTO",
            avatar: "https://i.pravatar.cc/102",
        },
        bg: "bg-sky-200",
        gradient: "from-emerald-500 to-green-500",
        image: "https://cdn.prod.website-files.com/672a72b52eb5f37692d645a9/67ac775942997040149279e4_4e1a024419bc26a83fde290b2ebc5fcf_4.avif",
    },

    {
        tag: "EdTech",
        title: "Personalized Learning Platform",
        description:
            "Learnify empowers students with AI-based learning paths, progress tracking, and interactive course materials.",
        stats: [
            { label: "Active Students", value: "300K+" },
            { label: "Course Completion", value: "61%" },
        ],
        author: {
            name: "Sarah Ahmed",
            role: "Learnify Product Lead",
            avatar: "https://i.pravatar.cc/103",
        },
        bg: "bg-teal-200",
        gradient: "from-violet-500 to-purple-500",
        image: "https://cdn.prod.website-files.com/672a72b52eb5f37692d645a9/67ac7758b9d04d9f75e7bc48_0f92202ed3fd271cc358161c2617e175_5.avif",
    },


];


export default function StickyProjects() {
    return (
        <div className="space-y-10">
            <section className="relative min-h-[280vh] px-6">
                <div className="mx-auto max-w-7xl my-10">
                    {projects.map((project, index) => (
                        <div
                            key={index}
                            className={`sticky h-[50vh] rounded-3xl ${project.bg}
                flex items-center overflow-hidden transition-all duration-300 mt-10`}
                            style={{
                                top: 96 + index * 50,
                                zIndex: index,
                            }}
                        >
                            {/* CARD */}
                            <div className="w-full h-full p-10 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">

                                {/* LEFT */}
                                <div className="space-y-6">
                                    <p className="italic text-gray-700">{project.tag}</p>

                                    <h2 className="text-4xl font-bold text-gray-900">
                                        {project.title}
                                    </h2>

                                    <p className="text-gray-700 max-w-md">
                                        {project.description}
                                    </p>

                                    {project.stats && (
                                        <div className="flex gap-12">
                                            {project.stats.map((stat, i) => (
                                                <div key={i}>
                                                    <p className="text-gray-500">{stat.label}</p>
                                                    <p className="text-2xl font-bold">{stat.value}</p>
                                                </div>
                                            ))}
                                        </div>
                                    )}

                                    {project.author && (
                                        <div className="flex items-center justify-between
                                    bg-white/40 backdrop-blur
                                    rounded-2xl px-6 py-4 max-w-md">
                                            <div className="flex items-center gap-4">
                                                <img
                                                    src={project.author.avatar}
                                                    className="w-12 h-12 rounded-full"
                                                    alt=""
                                                />
                                                <div>
                                                    <p className="font-semibold">{project.author.name}</p>
                                                    <p className="text-sm text-gray-600">
                                                        {project.author.role}
                                                    </p>
                                                </div>
                                            </div>
                                            <span className="text-xl">→</span>
                                        </div>
                                    )}
                                </div>

                                {/* RIGHT */}
                                <div
                                    className={`rounded-3xl p-8 flex justify-center
                   ${project.gradient}`}
                                >
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="max-h-[40vh] object-contain rounded-2xl shadow-xl"
                                    />
                                </div>

                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
