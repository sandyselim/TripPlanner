
const destinations = [
    {
        id: "luxor",
        city: "Luxor",
        country: "Egypt",
        region: "africa",
        type: "historical",
        description: "Discover the world's greatest open-air museum.",
        longDescription: "Luxor is one of Egypt's most fascinating historical destinations. Located on the banks of the Nile, it is home to magnificent temples, ancient tombs, and monuments from the time of the Pharaohs.",
        image: "Media/Egypt/Luxor-destination.jpg",
        attractions: [
            "Karnak Temple",
            "Valley of the Kings",
            "Luxor Temple",
            "Hatshepsut Temple"
        ],
        activities: [
            "Explore ancient Egyptian temples",
            "Enjoy a Nile boat trip",
            "Visit the Valley of the Kings",
            "Discover local markets"
        ]
    },
    {
        id: "cairo",
        city: "Cairo",
        country: "Egypt",
        region: "africa",
        type: "historical",
        description: "Explore the capital of Egypt and its ancient wonders.",
        longDescription: "Cairo combines ancient history with modern city life. From the iconic Pyramids of Giza to historic mosques and lively markets, the city offers a unique travel experience.",
        image: "Media/Egypt/Cairo.jpg",
        attractions: [
            "Pyramids of Giza",
            "The Egyptian Museum",
            "Khan el-Khalili",
            "The Citadel of Saladin"
        ],
        activities: [
            "Visit the Pyramids",
            "Explore historic Cairo",
            "Shop at Khan el-Khalili",
            "Enjoy traditional Egyptian food"
        ]
    },
    {
        id: "aswan",
        city: "Aswan",
        country: "Egypt",
        region: "africa",
        type: "cultural",
        description: "Experience the peaceful beauty of the Nile.",
        longDescription: "Aswan is known for its beautiful Nile views, Nubian culture, and peaceful atmosphere. It is a wonderful destination for travelers interested in history and culture.",
        image: "Media/Egypt/Aswan.jpg",
        attractions: [
            "Philae Temple",
            "Abu Simbel Temples",
            "Nubian Village",
            "Aswan High Dam"
        ],
        activities: [
            "Take a felucca boat ride",
            "Visit a Nubian village",
            "Explore ancient temples",
            "Enjoy the Nile scenery"
        ]
    },
    {
        id: "alexandria",
        city: "Alexandria",
        country: "Egypt",
        region: "africa",
        type: "relaxation",
        description: "Enjoy the Mediterranean coast and historic landmarks.",
        longDescription: "Alexandria is a beautiful coastal city with a rich history and Mediterranean atmosphere. It is famous for its sea views, historic sites, and relaxed lifestyle.",
        image: "Media/Egypt/Alexandria.jpg",
        attractions: [
            "Bibliotheca Alexandrina",
            "Qaitbay Citadel",
            "Montaza Palace",
            "Catacombs of Kom El Shoqafa"
        ],
        activities: [
            "Walk along the Corniche",
            "Visit historic landmarks",
            "Enjoy seafood restaurants",
            "Relax by the Mediterranean Sea"
        ]
    },
    {
        id: "rome",
        city: "Rome",
        country: "Italy",
        region: "europe",
        type: "historical",
        description: "Walk through centuries of history in the Eternal City.",
        longDescription: "Rome is famous for its ancient architecture, impressive monuments, and rich cultural heritage. Every street offers a glimpse into its fascinating past.",
        image: "Media/International/Rome.jpg",
        attractions: [
            "Colosseum",
            "Trevi Fountain",
            "Pantheon",
            "Roman Forum"
        ],
        activities: [
            "Explore ancient Roman ruins",
            "Try authentic Italian food",
            "Visit famous museums",
            "Walk through historic streets"
        ]
    },
    {
        id: "paris",
        city: "Paris",
        country: "France",
        region: "europe",
        type: "cultural",
        description: "Discover art, architecture, and the charm of Paris.",
        longDescription: "Paris is known for its beautiful architecture, world-famous museums, charming cafés, and rich artistic culture. It is a favorite destination for travelers from around the world.",
        image: "Media/International/Paris.jpg",
        attractions: [
            "Eiffel Tower",
            "Louvre Museum",
            "Notre-Dame Cathedral",
            "Arc de Triomphe"
        ],
        activities: [
            "Visit art museums",
            "Enjoy a Seine river cruise",
            "Explore local cafés",
            "Walk through beautiful neighborhoods"
        ]
    },
    {
        id: "barcelona",
        city: "Barcelona",
        country: "Spain",
        region: "europe",
        type: "adventure",
        description: "Experience vibrant streets, architecture, and beaches.",
        longDescription: "Barcelona combines stunning architecture, Mediterranean beaches, and a lively cultural scene. It is a great destination for exploring, relaxing, and enjoying local traditions.",
        image: "Media/International/Barcelona.jpg",
        attractions: [
            "Sagrada Familia",
            "Park Güell",
            "Casa Batlló",
            "Barceloneta Beach"
        ],
        activities: [
            "Explore Gaudí's architecture",
            "Relax at the beach",
            "Discover local markets",
            "Try traditional Spanish dishes"
        ]
    },
    {
        id: "kyoto",
        city: "Kyoto",
        country: "Japan",
        region: "asia",
        type: "cultural",
        description: "Experience traditional Japanese culture and peaceful temples.",
        longDescription: "Kyoto is known for its traditional temples, beautiful gardens, historic streets, and Japanese cultural heritage. It offers a peaceful experience for visitors.",
        image: "Media/International/Kyoto.jpg",
        attractions: [
            "Fushimi Inari Shrine",
            "Kinkaku-ji",
            "Arashiyama Bamboo Grove",
            "Kiyomizu-dera Temple"
        ],
        activities: [
            "Visit traditional temples",
            "Explore bamboo forests",
            "Experience a tea ceremony",
            "Walk through historic districts"
        ]
    },
    {
        id: "bali",
        city: "Bali",
        country: "Indonesia",
        region: "asia",
        type: "relaxation",
        description: "Escape to tropical beaches and beautiful landscapes.",
        longDescription: "Bali is a tropical destination famous for its beaches, green rice terraces, waterfalls, and unique cultural traditions. It is perfect for relaxation and outdoor exploration.",
        image: "Media/International/bali.jpg",
        attractions: [
            "Uluwatu Temple",
            "Tegallalang Rice Terraces",
            "Ubud Monkey Forest",
            "Nusa Penida"
        ],
        activities: [
            "Relax on tropical beaches",
            "Explore rice terraces",
            "Visit waterfalls",
            "Discover Balinese culture"
        ]
    },
    {
        id: "istanbul",
        city: "Istanbul",
        country: "Turkey",
        region: "asia",
        type: "historical",
        description: "Explore a city connecting Europe and Asia.",
        longDescription: "Istanbul is a city where different cultures and histories meet. It is famous for its impressive mosques, historic palaces, colorful markets, and Bosphorus views.",
        image: "Media/International/Istanbul.jpg",
        attractions: [
            "Hagia Sophia",
            "Blue Mosque",
            "Topkapi Palace",
            "Grand Bazaar"
        ],
        activities: [
            "Take a Bosphorus cruise",
            "Explore historic mosques",
            "Shop at traditional markets",
            "Try Turkish food"
        ]
    }
];
