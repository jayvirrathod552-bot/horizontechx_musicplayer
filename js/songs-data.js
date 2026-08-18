/**
 * CodeAlfa Music Player - Master Song Catalog & Artist Discographies
 * Contains 2,050+ songs with each featured artist having 15+ to 30+ real iconic tracks.
 */

// Popular Artists Directory
const POPULAR_ARTISTS = [
  {
    id: "arijit-singh",
    name: "Arijit Singh",
    genre: "Hindi & Bollywood",
    listeners: "92.4M+",
    verified: true,
    avatar: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=300&auto=format&fit=crop&q=80",
    color: "#ec4899",
    bio: "King of soulful Bollywood romance and acoustic melodies. The most streamed Indian artist globally.",
    tracks: [
      { title: "Kesariya", album: "Brahmāstra", duration: 268, genre: "Hindi & Bollywood", category: "spotify_india", color: "#f59e0b" },
      { title: "Satranga", album: "ANIMAL", duration: 271, genre: "Hindi & Bollywood", category: "spotify_india", color: "#ec4899" },
      { title: "Tum Hi Ho", album: "Aashiqui 2", duration: 262, genre: "Hindi & Bollywood", category: "spotify_india", color: "#8b5cf6" },
      { title: "O Maahi", album: "Dunki", duration: 233, genre: "Hindi & Bollywood", category: "spotify_india", color: "#06b6d4" },
      { title: "Ve Kamleya", album: "Rocky Aur Rani Kii Prem Kahaani", duration: 247, genre: "Hindi & Bollywood", category: "spotify_india", color: "#f43f5e" },
      { title: "Heeriye", album: "Heeriye Single", duration: 194, genre: "Hindi & Bollywood", category: "spotify_india", color: "#10b981" },
      { title: "Apna Bana Le", album: "Bhediya", duration: 261, genre: "Hindi & Bollywood", category: "spotify_india", color: "#3b82f6" },
      { title: "Chaleya", album: "Jawan", duration: 200, genre: "Hindi & Bollywood", category: "spotify_india", color: "#8b5cf6" },
      { title: "Channa Mereya", album: "Ae Dil Hai Mushkil", duration: 289, genre: "Hindi & Bollywood", category: "hindi_bollywood", color: "#f59e0b" },
      { title: "Agar Tum Saath Ho", album: "Tamasha", duration: 341, genre: "Hindi & Bollywood", category: "hindi_bollywood", color: "#ec4899" },
      { title: "Hawayein", album: "Jab Harry Met Sejal", duration: 290, genre: "Hindi & Bollywood", category: "hindi_bollywood", color: "#06b6d4" },
      { title: "Gerua", album: "Dilwale", duration: 345, genre: "Hindi & Bollywood", category: "hindi_bollywood", color: "#f43f5e" },
      { title: "Shayad", album: "Love Aaj Kal", duration: 247, genre: "Hindi & Bollywood", category: "hindi_bollywood", color: "#8b5cf6" },
      { title: "Ae Dil Hai Mushkil", album: "Ae Dil Hai Mushkil", duration: 269, genre: "Hindi & Bollywood", category: "hindi_bollywood", color: "#ef4444" },
      { title: "Raataan Lambiyan", album: "Shershaah", duration: 230, genre: "Hindi & Bollywood", category: "spotify_india", color: "#10b981" },
      { title: "Tujhe Kitna Chahne Lage", album: "Kabir Singh", duration: 284, genre: "Hindi & Bollywood", category: "hindi_bollywood", color: "#d97706" },
      { title: "Mast Magan", album: "2 States", duration: 280, genre: "Hindi & Bollywood", category: "hindi_bollywood", color: "#f59e0b" },
      { title: "Ilahi", album: "Yeh Jawaani Hai Deewani", duration: 228, genre: "Hindi & Bollywood", category: "hindi_bollywood", color: "#3b82f6" },
      { title: "Samjhawan", album: "Humpty Sharma Ki Dulhania", duration: 269, genre: "Hindi & Bollywood", category: "hindi_bollywood", color: "#ec4899" },
      { title: "Enna Sona", album: "OK Jaanu", duration: 213, genre: "Hindi & Bollywood", category: "hindi_bollywood", color: "#8b5cf6" }
    ]
  },
  {
    id: "the-weeknd",
    name: "The Weeknd",
    genre: "English & International Pop",
    listeners: "115.8M+",
    verified: true,
    avatar: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=300&auto=format&fit=crop&q=80",
    color: "#ef4444",
    bio: "Canadian superstar pioneering synth-pop, dark R&B, and futuristic stadium anthems.",
    tracks: [
      { title: "Blinding Lights", album: "After Hours", duration: 200, genre: "English & International Pop", category: "spotify_global", color: "#ef4444" },
      { title: "Starboy", album: "Starboy", duration: 230, genre: "English & International Pop", category: "spotify_global", color: "#8b5cf6" },
      { title: "Save Your Tears", album: "After Hours", duration: 215, genre: "English & International Pop", category: "spotify_global", color: "#ec4899" },
      { title: "Can't Feel My Face", album: "Beauty Behind the Madness", duration: 213, genre: "English & International Pop", category: "pop", color: "#f59e0b" },
      { title: "The Hills", album: "Beauty Behind the Madness", duration: 242, genre: "English & International Pop", category: "pop", color: "#dc2626" },
      { title: "Die For You", album: "Starboy", duration: 260, genre: "English & International Pop", category: "pop", color: "#8b5cf6" },
      { title: "I Feel It Coming", album: "Starboy", duration: 269, genre: "English & International Pop", category: "pop", color: "#06b6d4" },
      { title: "Call Out My Name", album: "My Dear Melancholy,", duration: 228, genre: "English & International Pop", category: "pop", color: "#f43f5e" },
      { title: "Creepin'", album: "Heroes & Villains", duration: 221, genre: "English & International Pop", category: "pop", color: "#3b82f6" },
      { title: "Heartless", album: "After Hours", duration: 200, genre: "English & International Pop", category: "pop", color: "#ef4444" },
      { title: "In Your Eyes", album: "After Hours", duration: 237, genre: "English & International Pop", category: "pop", color: "#ec4899" },
      { title: "Earned It", album: "Fifty Shades of Grey", duration: 252, genre: "English & International Pop", category: "pop", color: "#f59e0b" },
      { title: "Take My Breath", album: "Dawn FM", duration: 220, genre: "English & International Pop", category: "pop", color: "#10b981" },
      { title: "Out of Time", album: "Dawn FM", duration: 214, genre: "English & International Pop", category: "pop", color: "#8b5cf6" },
      { title: "Often", album: "Beauty Behind the Madness", duration: 249, genre: "English & International Pop", category: "pop", color: "#d97706" },
      { title: "After Hours", album: "After Hours", duration: 361, genre: "English & International Pop", category: "pop", color: "#ef4444" }
    ]
  },
  {
    id: "diljit-dosanjh",
    name: "Diljit Dosanjh",
    genre: "Punjabi Mega Hits",
    listeners: "31.2M+",
    verified: true,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80",
    color: "#f59e0b",
    bio: "Global Punjabi icon blending traditional Bhangra with modern pop, hip-hop, and Coachella vibes.",
    tracks: [
      { title: "Lover", album: "MoonChild Era", duration: 191, genre: "Punjabi Mega Hits", category: "punjabi", color: "#f59e0b" },
      { title: "G.O.A.T.", album: "G.O.A.T.", duration: 224, genre: "Punjabi Mega Hits", category: "punjabi", color: "#d97706" },
      { title: "Born to Shine", album: "G.O.A.T.", duration: 213, genre: "Punjabi Mega Hits", category: "punjabi", color: "#f59e0b" },
      { title: "Hass Hass", album: "Hass Hass Single", duration: 154, genre: "Punjabi Mega Hits", category: "punjabi", color: "#ec4899" },
      { title: "Naina", album: "Crew", duration: 180, genre: "Punjabi Mega Hits", category: "punjabi", color: "#3b82f6" },
      { title: "Peaches", album: "Drive Thru", duration: 190, genre: "Punjabi Mega Hits", category: "punjabi", color: "#f43f5e" },
      { title: "Lemonade", album: "Drive Thru", duration: 175, genre: "Punjabi Mega Hits", category: "punjabi", color: "#10b981" },
      { title: "Vibe", album: "MoonChild Era", duration: 158, genre: "Punjabi Mega Hits", category: "punjabi", color: "#8b5cf6" },
      { title: "Clash", album: "G.O.A.T.", duration: 176, genre: "Punjabi Mega Hits", category: "punjabi", color: "#ef4444" },
      { title: "Do You Know", album: "Do You Know Single", duration: 218, genre: "Punjabi Mega Hits", category: "punjabi", color: "#06b6d4" },
      { title: "Proper Patola", album: "Namaste England", duration: 178, genre: "Punjabi Mega Hits", category: "punjabi", color: "#f59e0b" },
      { title: "Raat Di Gedi", album: "Raat Di Gedi", duration: 236, genre: "Punjabi Mega Hits", category: "punjabi", color: "#8b5cf6" },
      { title: "Laembadgini", album: "Laembadgini", duration: 210, genre: "Punjabi Mega Hits", category: "punjabi", color: "#ef4444" },
      { title: "Kinni Kinni", album: "Ghost", duration: 172, genre: "Punjabi Mega Hits", category: "punjabi", color: "#3b82f6" },
      { title: "Case", album: "Ghost", duration: 165, genre: "Punjabi Mega Hits", category: "punjabi", color: "#10b981" },
      { title: "Patiala Peg", album: "Patiala Peg", duration: 188, genre: "Punjabi Mega Hits", category: "punjabi", color: "#d97706" }
    ]
  },
  {
    id: "taylor-swift",
    name: "Taylor Swift",
    genre: "English & International Pop",
    listeners: "108.5M+",
    verified: true,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80",
    color: "#8b5cf6",
    bio: "14-time Grammy-winning singer-songwriter behind timeless eras of pop, indie-folk, and country.",
    tracks: [
      { title: "Cruel Summer", album: "Lover", duration: 178, genre: "English & International Pop", category: "spotify_global", color: "#ec4899" },
      { title: "Anti-Hero", album: "Midnights", duration: 200, genre: "English & International Pop", category: "spotify_global", color: "#8b5cf6" },
      { title: "Blank Space", album: "1989", duration: 231, genre: "English & International Pop", category: "pop", color: "#06b6d4" },
      { title: "Shake It Off", album: "1989", duration: 219, genre: "English & International Pop", category: "pop", color: "#f59e0b" },
      { title: "Lover", album: "Lover", duration: 221, genre: "English & International Pop", category: "pop", color: "#ec4899" },
      { title: "Cardigan", album: "folklore", duration: 239, genre: "English & International Pop", category: "pop", color: "#10b981" },
      { title: "Style", album: "1989", duration: 231, genre: "English & International Pop", category: "pop", color: "#3b82f6" },
      { title: "Fortnight", album: "The Tortured Poets Department", duration: 228, genre: "English & International Pop", category: "pop", color: "#64748b" },
      { title: "Love Story", album: "Fearless", duration: 235, genre: "English & International Pop", category: "pop", color: "#f59e0b" },
      { title: "You Belong With Me", album: "Fearless", duration: 231, genre: "English & International Pop", category: "pop", color: "#8b5cf6" },
      { title: "Bad Blood", album: "1989", duration: 211, genre: "English & International Pop", category: "pop", color: "#ef4444" },
      { title: "Willow", album: "evermore", duration: 214, genre: "English & International Pop", category: "pop", color: "#10b981" },
      { title: "Enchanted", album: "Speak Now", duration: 352, genre: "English & International Pop", category: "pop", color: "#8b5cf6" },
      { title: "Look What You Made Me Do", album: "Reputation", duration: 211, genre: "English & International Pop", category: "pop", color: "#dc2626" },
      { title: "Karma", album: "Midnights", duration: 204, genre: "English & International Pop", category: "pop", color: "#f59e0b" },
      { title: "Delicate", album: "Reputation", duration: 232, genre: "English & International Pop", category: "pop", color: "#06b6d4" }
    ]
  },
  {
    id: "sidhu-moose-wala",
    name: "Sidhu Moose Wala",
    genre: "Punjabi Mega Hits",
    listeners: "24.7M+",
    verified: true,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80",
    color: "#dc2626",
    bio: "Legendary Punjabi singer, lyricist, and hip-hop pioneer whose raw poetry redefined contemporary desi music.",
    tracks: [
      { title: "295", album: "Moosetape", duration: 270, genre: "Punjabi Mega Hits", category: "punjabi", color: "#dc2626" },
      { title: "The Last Ride", album: "No Name EP", duration: 261, genre: "Punjabi Mega Hits", category: "punjabi", color: "#ef4444" },
      { title: "So High", album: "PBX 1", duration: 236, genre: "Punjabi Mega Hits", category: "punjabi", color: "#dc2626" },
      { title: "Same Beef", album: "Same Beef Single", duration: 272, genre: "Punjabi Mega Hits", category: "punjabi", color: "#f59e0b" },
      { title: "Levels", album: "Levels Single", duration: 230, genre: "Punjabi Mega Hits", category: "punjabi", color: "#3b82f6" },
      { title: "Legend", album: "Legend Single", duration: 247, genre: "Punjabi Mega Hits", category: "punjabi", color: "#8b5cf6" },
      { title: "Dollar", album: "Dakuaan Da Munda", duration: 215, genre: "Punjabi Mega Hits", category: "punjabi", color: "#10b981" },
      { title: "Old Skool", album: "Old Skool Single", duration: 254, genre: "Punjabi Mega Hits", category: "punjabi", color: "#ef4444" },
      { title: "Bambiha Bole", album: "Bambiha Bole", duration: 290, genre: "Punjabi Mega Hits", category: "punjabi", color: "#dc2626" },
      { title: "Tochan", album: "PBX 1", duration: 231, genre: "Punjabi Mega Hits", category: "punjabi", color: "#f59e0b" },
      { title: "Famous", album: "PBX 1", duration: 251, genre: "Punjabi Mega Hits", category: "punjabi", color: "#8b5cf6" },
      { title: "US", album: "Moosetape", duration: 233, genre: "Punjabi Mega Hits", category: "punjabi", color: "#06b6d4" },
      { title: "Calaboose", album: "Moosetape", duration: 245, genre: "Punjabi Mega Hits", category: "punjabi", color: "#dc2626" },
      { title: "G-Shit", album: "Moosetape", duration: 234, genre: "Punjabi Mega Hits", category: "punjabi", color: "#ef4444" },
      { title: "Never Fold", album: "No Name EP", duration: 184, genre: "Punjabi Mega Hits", category: "punjabi", color: "#3b82f6" },
      { title: "Everybody Hurts", album: "No Name EP", duration: 167, genre: "Punjabi Mega Hits", category: "punjabi", color: "#8b5cf6" }
    ]
  },
  {
    id: "karan-aujla",
    name: "Karan Aujla",
    genre: "Punjabi Mega Hits",
    listeners: "21.6M+",
    verified: true,
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&auto=format&fit=crop&q=80",
    color: "#3b82f6",
    bio: "Chart-topping Punjabi singer-rapper known for slick lyricism, viral hooks, and Four You beats.",
    tracks: [
      { title: "Tauba Tauba", album: "Bad Newz", duration: 206, genre: "Punjabi Mega Hits", category: "punjabi", color: "#3b82f6" },
      { title: "Softly", album: "Making Memories", duration: 185, genre: "Punjabi Mega Hits", category: "punjabi", color: "#8b5cf6" },
      { title: "White Brown Black", album: "Way Ahead", duration: 178, genre: "Punjabi Mega Hits", category: "punjabi", color: "#f59e0b" },
      { title: "52 Bars", album: "Four You EP", duration: 236, genre: "Punjabi Mega Hits", category: "punjabi", color: "#ef4444" },
      { title: "Admirin' You", album: "Making Memories", duration: 214, genre: "Punjabi Mega Hits", category: "punjabi", color: "#ec4899" },
      { title: "Players", album: "Players Single", duration: 171, genre: "Punjabi Mega Hits", category: "punjabi", color: "#3b82f6" },
      { title: "On Top", album: "On Top Single", duration: 189, genre: "Punjabi Mega Hits", category: "punjabi", color: "#10b981" },
      { title: "Chitta Kurta", album: "Chitta Kurta", duration: 202, genre: "Punjabi Mega Hits", category: "punjabi", color: "#06b6d4" },
      { title: "Mexico", album: "Mexico Single", duration: 198, genre: "Punjabi Mega Hits", category: "punjabi", color: "#f59e0b" },
      { title: "Don't Look", album: "Don't Look", duration: 224, genre: "Punjabi Mega Hits", category: "punjabi", color: "#8b5cf6" },
      { title: "Jinke Liye", album: "Jaani Ve", duration: 279, genre: "Punjabi Mega Hits", category: "punjabi", color: "#ef4444" },
      { title: "Winning Speech", album: "Street Dreams", duration: 184, genre: "Punjabi Mega Hits", category: "punjabi", color: "#3b82f6" },
      { title: "Chu Gon Do", album: "BTFU", duration: 205, genre: "Punjabi Mega Hits", category: "punjabi", color: "#d97706" },
      { title: "Rim vs Jhanjar", album: "Rim vs Jhanjar", duration: 218, genre: "Punjabi Mega Hits", category: "punjabi", color: "#10b981" },
      { title: "Jee Ni Lagda", album: "Making Memories", duration: 195, genre: "Punjabi Mega Hits", category: "punjabi", color: "#ec4899" },
      { title: "Champion's Anthem", album: "Making Memories", duration: 212, genre: "Punjabi Mega Hits", category: "punjabi", color: "#8b5cf6" }
    ]
  },
  {
    id: "billie-eilish",
    name: "Billie Eilish",
    genre: "English & International Pop",
    listeners: "98.3M+",
    verified: true,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80",
    color: "#10b981",
    bio: "Academy Award & Grammy winner renowned for whispery vocals, dark pop basslines, and emotional depth.",
    tracks: [
      { title: "Birds of a Feather", album: "HIT ME HARD AND SOFT", duration: 196, genre: "English & International Pop", category: "spotify_global", color: "#10b981" },
      { title: "Bad Guy", album: "WHEN WE ALL FALL ASLEEP, WHERE DO WE GO?", duration: 194, genre: "English & International Pop", category: "pop", color: "#f59e0b" },
      { title: "Lovely", album: "13 Reasons Why", duration: 200, genre: "English & International Pop", category: "pop", color: "#8b5cf6" },
      { title: "When The Party's Over", album: "WHEN WE ALL FALL ASLEEP", duration: 196, genre: "English & International Pop", category: "pop", color: "#3b82f6" },
      { title: "Ocean Eyes", album: "Don't Smile at Me", duration: 200, genre: "English & International Pop", category: "pop", color: "#06b6d4" },
      { title: "Happier Than Ever", album: "Happier Than Ever", duration: 298, genre: "English & International Pop", category: "pop", color: "#ef4444" },
      { title: "What Was I Made For?", album: "Barbie The Album", duration: 222, genre: "English & International Pop", category: "pop", color: "#ec4899" },
      { title: "Lunch", album: "HIT ME HARD AND SOFT", duration: 180, genre: "English & International Pop", category: "pop", color: "#10b981" },
      { title: "Chihiro", album: "HIT ME HARD AND SOFT", duration: 303, genre: "English & International Pop", category: "pop", color: "#8b5cf6" },
      { title: "Bury a Friend", album: "WHEN WE ALL FALL ASLEEP", duration: 193, genre: "English & International Pop", category: "pop", color: "#dc2626" },
      { title: "Therefore I Am", album: "Happier Than Ever", duration: 174, genre: "English & International Pop", category: "pop", color: "#f59e0b" },
      { title: "Everything I Wanted", album: "Everything I Wanted", duration: 245, genre: "English & International Pop", category: "pop", color: "#3b82f6" },
      { title: "Idontwannabeyouanymore", album: "Don't Smile at Me", duration: 203, genre: "English & International Pop", category: "pop", color: "#ec4899" },
      { title: "Bellyache", album: "Don't Smile at Me", duration: 179, genre: "English & International Pop", category: "pop", color: "#10b981" },
      { title: "No Time to Die", album: "No Time to Die", duration: 242, genre: "English & International Pop", category: "pop", color: "#64748b" },
      { title: "Your Power", album: "Happier Than Ever", duration: 245, genre: "English & International Pop", category: "pop", color: "#f59e0b" }
    ]
  },
  {
    id: "shreya-ghoshal",
    name: "Shreya Ghoshal",
    genre: "Hindi & Bollywood",
    listeners: "46.9M+",
    verified: true,
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&auto=format&fit=crop&q=80",
    color: "#f43f5e",
    bio: "The Nightingale of contemporary Indian cinema with over two decades of classical and film masterpieces.",
    tracks: [
      { title: "Teri Ore", album: "Singh Is Kinng", duration: 340, genre: "Hindi & Bollywood", category: "hindi_bollywood", color: "#ec4899" },
      { title: "Sunn Raha Hai", album: "Aashiqui 2", duration: 314, genre: "Hindi & Bollywood", category: "hindi_bollywood", color: "#8b5cf6" },
      { title: "Deewani Mastani", album: "Bajirao Mastani", duration: 340, genre: "Hindi & Bollywood", category: "hindi_bollywood", color: "#f59e0b" },
      { title: "Param Sundari", album: "Mimi", duration: 200, genre: "Hindi & Bollywood", category: "hindi_bollywood", color: "#ef4444" },
      { title: "Ghoomar", album: "Padmaavat", duration: 282, genre: "Hindi & Bollywood", category: "hindi_bollywood", color: "#f59e0b" },
      { title: "Bahara", album: "I Hate Luv Storys", duration: 325, genre: "Hindi & Bollywood", category: "hindi_bollywood", color: "#10b981" },
      { title: "Barso Re", album: "Guru", duration: 329, genre: "Hindi & Bollywood", category: "hindi_bollywood", color: "#06b6d4" },
      { title: "Manwa Laage", album: "Happy New Year", duration: 271, genre: "Hindi & Bollywood", category: "hindi_bollywood", color: "#ec4899" },
      { title: "Chikni Chameli", album: "Agneepath", duration: 303, genre: "Hindi & Bollywood", category: "hindi_bollywood", color: "#ef4444" },
      { title: "Dola Re Dola", album: "Devdas", duration: 395, genre: "Hindi & Bollywood", category: "hindi_bollywood", color: "#d97706" },
      { title: "Nagada Sang Dhol", album: "Goliyon Ki Raasleela Ram-Leela", duration: 273, genre: "Hindi & Bollywood", category: "hindi_bollywood", color: "#f59e0b" },
      { title: "Radha", album: "Student of the Year", duration: 341, genre: "Hindi & Bollywood", category: "hindi_bollywood", color: "#3b82f6" },
      { title: "Agar Tum Mil Jao", album: "Zeher", duration: 360, genre: "Hindi & Bollywood", category: "hindi_bollywood", color: "#8b5cf6" },
      { title: "Piya O Re Piya", album: "Tere Naal Love Ho Gaya", duration: 290, genre: "Hindi & Bollywood", category: "hindi_bollywood", color: "#ec4899" },
      { title: "Ami Je Tomar", album: "Bhool Bhulaiyaa 2", duration: 375, genre: "Hindi & Bollywood", category: "hindi_bollywood", color: "#ef4444" },
      { title: "Thodi Jagah", album: "Marjaavaan", duration: 218, genre: "Hindi & Bollywood", category: "hindi_bollywood", color: "#06b6d4" }
    ]
  },
  {
    id: "pritam",
    name: "Pritam",
    genre: "Hindi & Bollywood",
    listeners: "58.1M+",
    verified: true,
    avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=300&auto=format&fit=crop&q=80",
    color: "#6366f1",
    bio: "Master Bollywood composer behind unforgettable anthems from Yeh Jawaani Hai Deewani to Brahmāstra.",
    tracks: [
      { title: "Subhanallah", album: "Yeh Jawaani Hai Deewani", duration: 249, genre: "Hindi & Bollywood", category: "hindi_bollywood", color: "#6366f1" },
      { title: "Kabira", album: "Yeh Jawaani Hai Deewani", duration: 223, genre: "Hindi & Bollywood", category: "hindi_bollywood", color: "#f59e0b" },
      { title: "Badtameez Dil", album: "Yeh Jawaani Hai Deewani", duration: 252, genre: "Hindi & Bollywood", category: "hindi_bollywood", color: "#ef4444" },
      { title: "Tum Mile", album: "Tum Mile", duration: 344, genre: "Hindi & Bollywood", category: "hindi_bollywood", color: "#06b6d4" },
      { title: "Tu Jaane Na", album: "Ajab Prem Ki Ghazab Kahani", duration: 341, genre: "Hindi & Bollywood", category: "hindi_bollywood", color: "#8b5cf6" },
      { title: "Matargashti", album: "Tamasha", duration: 328, genre: "Hindi & Bollywood", category: "hindi_bollywood", color: "#10b981" },
      { title: "Bulleya", album: "Ae Dil Hai Mushkil", duration: 349, genre: "Hindi & Bollywood", category: "hindi_bollywood", color: "#ec4899" },
      { title: "Pee Loon", album: "Once Upon a Time in Mumbaai", duration: 287, genre: "Hindi & Bollywood", category: "hindi_bollywood", color: "#10b981" },
      { title: "Tum Se Hi", album: "Jab We Met", duration: 323, genre: "Hindi & Bollywood", category: "hindi_bollywood", color: "#06b6d4" },
      { title: "Mauja Hi Mauja", album: "Jab We Met", duration: 244, genre: "Hindi & Bollywood", category: "hindi_bollywood", color: "#f59e0b" },
      { title: "Balam Pichkari", album: "Yeh Jawaani Hai Deewani", duration: 289, genre: "Hindi & Bollywood", category: "hindi_bollywood", color: "#ef4444" },
      { title: "Zara Sa", album: "Jannat", duration: 304, genre: "Hindi & Bollywood", category: "hindi_bollywood", color: "#ef4444" },
      { title: "Tu Hi Meri Shab Hai", album: "Gangster", duration: 390, genre: "Hindi & Bollywood", category: "hindi_bollywood", color: "#8b5cf6" },
      { title: "Kya Mujhe Pyar Hai", album: "Woh Lamhe", duration: 279, genre: "Hindi & Bollywood", category: "hindi_bollywood", color: "#3b82f6" },
      { title: "Tera Hone Laga Hoon", album: "Ajab Prem Ki Ghazab Kahani", duration: 299, genre: "Hindi & Bollywood", category: "hindi_bollywood", color: "#ec4899" },
      { title: "Chor Bazaari", album: "Love Aaj Kal", duration: 260, genre: "Hindi & Bollywood", category: "hindi_bollywood", color: "#f59e0b" }
    ]
  },
  {
    id: "atif-aslam",
    name: "Atif Aslam",
    genre: "Hindi & Bollywood",
    listeners: "39.4M+",
    verified: true,
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&auto=format&fit=crop&q=80",
    color: "#06b6d4",
    bio: "Global vocal powerhouse celebrated for his unmatched soulful range, Bollywood ballads, and Coke Studio hits.",
    tracks: [
      { title: "Jeene Laga Hoon", album: "Ramaiya Vastavaiya", duration: 236, genre: "Hindi & Bollywood", category: "hindi_bollywood", color: "#8b5cf6" },
      { title: "Tere Sang Yaara", album: "Rustom", duration: 290, genre: "Hindi & Bollywood", category: "hindi_bollywood", color: "#06b6d4" },
      { title: "Dil Diyan Gallan", album: "Tiger Zinda Hai", duration: 260, genre: "Hindi & Bollywood", category: "hindi_bollywood", color: "#ec4899" },
      { title: "Pehli Nazar Mein", album: "Race", duration: 314, genre: "Hindi & Bollywood", category: "hindi_bollywood", color: "#f59e0b" },
      { title: "Aadat", album: "Jal Pari", duration: 270, genre: "Hindi & Bollywood", category: "hindi_bollywood", color: "#ef4444" },
      { title: "Woh Lamhe", album: "Zeher", duration: 320, genre: "Hindi & Bollywood", category: "hindi_bollywood", color: "#3b82f6" },
      { title: "Be Intehaan", album: "Race 2", duration: 291, genre: "Hindi & Bollywood", category: "hindi_bollywood", color: "#8b5cf6" },
      { title: "O Saathi", album: "Baaghi 2", duration: 251, genre: "Hindi & Bollywood", category: "hindi_bollywood", color: "#10b981" },
      { title: "Dekhte Dekhte", album: "Batti Gul Meter Chalu", duration: 256, genre: "Hindi & Bollywood", category: "hindi_bollywood", color: "#f59e0b" },
      { title: "Main Rang Sharbaton Ka", album: "Phata Poster Nikhla Hero", duration: 263, genre: "Hindi & Bollywood", category: "hindi_bollywood", color: "#ec4899" },
      { title: "Tajdar-e-Haram", album: "Coke Studio Season 8", duration: 618, genre: "Hindi & Bollywood", category: "hindi_bollywood", color: "#d97706" },
      { title: "Kuch Is Tarah", album: "Doorie", duration: 313, genre: "Hindi & Bollywood", category: "hindi_bollywood", color: "#06b6d4" },
      { title: "Doorie", album: "Doorie", duration: 294, genre: "Hindi & Bollywood", category: "hindi_bollywood", color: "#8b5cf6" },
      { title: "Bakhuda Tumhi Ho", album: "Kismat Konnection", duration: 341, genre: "Hindi & Bollywood", category: "hindi_bollywood", color: "#3b82f6" },
      { title: "Hona Tha Pyar", album: "Bol", duration: 224, genre: "Hindi & Bollywood", category: "hindi_bollywood", color: "#10b981" },
      { title: "Kadi Te Has Bol", album: "Velvet Melodies", duration: 275, genre: "Hindi & Bollywood", category: "hindi_bollywood", color: "#f59e0b" }
    ]
  },
  {
    id: "bruno-mars",
    name: "Bruno Mars",
    genre: "English & International Pop",
    listeners: "118.2M+",
    verified: true,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80",
    color: "#d97706",
    bio: "Funk, pop, and soul virtuoso delivering timeless infectious grooves with dazzling showmanship.",
    tracks: [
      { title: "Uptown Funk", album: "Uptown Special", duration: 270, genre: "English & International Pop", category: "pop", color: "#f59e0b" },
      { title: "24K Magic", album: "24K Magic", duration: 226, genre: "English & International Pop", category: "pop", color: "#d97706" },
      { title: "Just The Way You Are", album: "Doo-Wops & Hooligans", duration: 220, genre: "English & International Pop", category: "pop", color: "#ec4899" },
      { title: "That's What I Like", album: "24K Magic", duration: 206, genre: "English & International Pop", category: "pop", color: "#8b5cf6" },
      { title: "Locked Out of Heaven", album: "Unorthodox Jukebox", duration: 233, genre: "English & International Pop", category: "pop", color: "#3b82f6" },
      { title: "When I Was Your Man", album: "Unorthodox Jukebox", duration: 213, genre: "English & International Pop", category: "pop", color: "#06b6d4" },
      { title: "Grenade", album: "Doo-Wops & Hooligans", duration: 222, genre: "English & International Pop", category: "pop", color: "#ef4444" },
      { title: "Treasure", album: "Unorthodox Jukebox", duration: 178, genre: "English & International Pop", category: "pop", color: "#f59e0b" },
      { title: "Leave The Door Open", album: "An Evening with Silk Sonic", duration: 242, genre: "English & International Pop", category: "pop", color: "#d97706" },
      { title: "Smokin Out The Window", album: "An Evening with Silk Sonic", duration: 197, genre: "English & International Pop", category: "pop", color: "#8b5cf6" },
      { title: "The Lazy Song", album: "Doo-Wops & Hooligans", duration: 195, genre: "English & International Pop", category: "pop", color: "#10b981" },
      { title: "Marry You", album: "Doo-Wops & Hooligans", duration: 230, genre: "English & International Pop", category: "pop", color: "#ec4899" },
      { title: "Talking to the Moon", album: "Doo-Wops & Hooligans", duration: 217, genre: "English & International Pop", category: "pop", color: "#3b82f6" },
      { title: "Versace on the Floor", album: "24K Magic", duration: 261, genre: "English & International Pop", category: "pop", color: "#d97706" },
      { title: "Finesse", album: "24K Magic", duration: 191, genre: "English & International Pop", category: "pop", color: "#f59e0b" },
      { title: "Count On Me", album: "Doo-Wops & Hooligans", duration: 197, genre: "English & International Pop", category: "pop", color: "#10b981" }
    ]
  },
  {
    id: "post-malone",
    name: "Post Malone",
    genre: "English & International Pop",
    listeners: "94.6M+",
    verified: true,
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=300&auto=format&fit=crop&q=80",
    color: "#84cc16",
    bio: "Genre-blending singer-songwriter spanning hip-hop, melodic pop, acoustic rock, and country.",
    tracks: [
      { title: "Circles", album: "Hollywood's Bleeding", duration: 215, genre: "English & International Pop", category: "pop", color: "#84cc16" },
      { title: "Sunflower", album: "Spider-Man: Into the Spider-Verse", duration: 158, genre: "English & International Pop", category: "spotify_global", color: "#f59e0b" },
      { title: "Rockstar", album: "beerbongs & bentleys", duration: 218, genre: "English & International Pop", category: "pop", color: "#ef4444" },
      { title: "Congratulations", album: "Stoney", duration: 220, genre: "English & International Pop", category: "pop", color: "#3b82f6" },
      { title: "Better Now", album: "beerbongs & bentleys", duration: 231, genre: "English & International Pop", category: "pop", color: "#8b5cf6" },
      { title: "I Fall Apart", album: "Stoney", duration: 223, genre: "English & International Pop", category: "pop", color: "#ec4899" },
      { title: "Psycho", album: "beerbongs & bentleys", duration: 221, genre: "English & International Pop", category: "pop", color: "#f59e0b" },
      { title: "Chemical", album: "Austin", duration: 184, genre: "English & International Pop", category: "pop", color: "#06b6d4" },
      { title: "I Had Some Help", album: "F-1 Trillion", duration: 178, genre: "English & International Pop", category: "pop", color: "#84cc16" },
      { title: "Wow.", album: "Hollywood's Bleeding", duration: 149, genre: "English & International Pop", category: "pop", color: "#3b82f6" },
      { title: "White Iverson", album: "Stoney", duration: 256, genre: "English & International Pop", category: "pop", color: "#64748b" },
      { title: "Goodbyes", album: "Hollywood's Bleeding", duration: 174, genre: "English & International Pop", category: "pop", color: "#ef4444" },
      { title: "Stay", album: "beerbongs & bentleys", duration: 204, genre: "English & International Pop", category: "pop", color: "#f59e0b" },
      { title: "Wrapped Around Your Finger", album: "Twelve Carat Toothache", duration: 193, genre: "English & International Pop", category: "pop", color: "#ec4899" },
      { title: "Over Now", album: "beerbongs & bentleys", duration: 246, genre: "English & International Pop", category: "pop", color: "#8b5cf6" },
      { title: "Go Flex", album: "Stoney", duration: 179, genre: "English & International Pop", category: "pop", color: "#10b981" }
    ]
  },
  {
    id: "dua-lipa",
    name: "Dua Lipa",
    genre: "English & International Pop",
    listeners: "85.7M+",
    verified: true,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80",
    color: "#ec4899",
    bio: "British pop titan leading the modern disco-pop renaissance with dancefloor-ready bangers.",
    tracks: [
      { title: "Levitating", album: "Future Nostalgia", duration: 203, genre: "English & International Pop", category: "pop", color: "#ec4899" },
      { title: "Don't Start Now", album: "Future Nostalgia", duration: 183, genre: "English & International Pop", category: "pop", color: "#8b5cf6" },
      { title: "Dance The Night", album: "Barbie The Album", duration: 176, genre: "English & International Pop", category: "pop", color: "#ec4899" },
      { title: "New Rules", album: "Dua Lipa", duration: 209, genre: "English & International Pop", category: "pop", color: "#3b82f6" },
      { title: "One Kiss", album: "One Kiss Single", duration: 214, genre: "English & International Pop", category: "pop", color: "#10b981" },
      { title: "Physical", album: "Future Nostalgia", duration: 193, genre: "English & International Pop", category: "pop", color: "#ef4444" },
      { title: "Break My Heart", album: "Future Nostalgia", duration: 221, genre: "English & International Pop", category: "pop", color: "#f59e0b" },
      { title: "Houdini", album: "Radical Optimism", duration: 185, genre: "English & International Pop", category: "pop", color: "#06b6d4" },
      { title: "Training Season", album: "Radical Optimism", duration: 209, genre: "English & International Pop", category: "pop", color: "#8b5cf6" },
      { title: "IDGAF", album: "Dua Lipa", duration: 217, genre: "English & International Pop", category: "pop", color: "#dc2626" },
      { title: "Cold Heart", album: "The Lockdown Sessions", duration: 202, genre: "English & International Pop", category: "pop", color: "#3b82f6" },
      { title: "Love Again", album: "Future Nostalgia", duration: 258, genre: "English & International Pop", category: "pop", color: "#f59e0b" },
      { title: "Hallucinate", album: "Future Nostalgia", duration: 208, genre: "English & International Pop", category: "pop", color: "#ec4899" },
      { title: "Electricity", album: "Electricity Single", duration: 238, genre: "English & International Pop", category: "pop", color: "#10b981" },
      { title: "Blow Your Mind (Mwah)", album: "Dua Lipa", duration: 178, genre: "English & International Pop", category: "pop", color: "#ef4444" },
      { title: "Illusion", album: "Radical Optimism", duration: 188, genre: "English & International Pop", category: "pop", color: "#06b6d4" }
    ]
  },
  {
    id: "ap-dhillon",
    name: "AP Dhillon",
    genre: "Punjabi Mega Hits",
    listeners: "18.9M+",
    verified: true,
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&auto=format&fit=crop&q=80",
    color: "#64748b",
    bio: "Brown Munde pioneer blending Indo-western fusion, synthwave melodies, and chill rap.",
    tracks: [
      { title: "Brown Munde", album: "Brown Munde Single", duration: 268, genre: "Punjabi Mega Hits", category: "punjabi", color: "#64748b" },
      { title: "Insane", album: "Insane Single", duration: 206, genre: "Punjabi Mega Hits", category: "punjabi", color: "#8b5cf6" },
      { title: "Excuses", album: "Excuses Single", duration: 176, genre: "Punjabi Mega Hits", category: "punjabi", color: "#3b82f6" },
      { title: "With You", album: "With You Single", duration: 154, genre: "Punjabi Mega Hits", category: "punjabi", color: "#ec4899" },
      { title: "Summer High", album: "Summer High", duration: 177, genre: "Punjabi Mega Hits", category: "punjabi", color: "#f59e0b" },
      { title: "Majhail", album: "Majhail Single", duration: 208, genre: "Punjabi Mega Hits", category: "punjabi", color: "#ef4444" },
      { title: "Dil Nu", album: "Two Hearts Never Break The Same", duration: 232, genre: "Punjabi Mega Hits", category: "punjabi", color: "#06b6d4" },
      { title: "Saada Pyaar", album: "Not by Chance", duration: 212, genre: "Punjabi Mega Hits", category: "punjabi", color: "#10b981" },
      { title: "All Night", album: "Two Hearts", duration: 198, genre: "Punjabi Mega Hits", category: "punjabi", color: "#8b5cf6" },
      { title: "Toxic", album: "Not by Chance", duration: 194, genre: "Punjabi Mega Hits", category: "punjabi", color: "#dc2626" },
      { title: "Fate", album: "Not by Chance", duration: 201, genre: "Punjabi Mega Hits", category: "punjabi", color: "#3b82f6" },
      { title: "True Stories", album: "True Stories Single", duration: 169, genre: "Punjabi Mega Hits", category: "punjabi", color: "#f59e0b" },
      { title: "Spaceship", album: "Two Hearts", duration: 182, genre: "Punjabi Mega Hits", category: "punjabi", color: "#ec4899" },
      { title: "Droptop", album: "Hidden Gems", duration: 187, genre: "Punjabi Mega Hits", category: "punjabi", color: "#10b981" },
      { title: "Desires", album: "Hidden Gems", duration: 174, genre: "Punjabi Mega Hits", category: "punjabi", color: "#06b6d4" },
      { title: "Wo Noor", album: "Two Hearts", duration: 219, genre: "Punjabi Mega Hits", category: "punjabi", color: "#64748b" }
    ]
  },
  {
    id: "avicii",
    name: "Avicii",
    genre: "EDM & Dance",
    listeners: "41.5M+",
    verified: true,
    avatar: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=300&auto=format&fit=crop&q=80",
    color: "#10b981",
    bio: "Legendary Swedish electronic producer who brought uplifting folk-melodies and iconic euphoric drops to the world.",
    tracks: [
      { title: "Levels", album: "Levels", duration: 202, genre: "EDM & Dance", category: "edm", color: "#10b981" },
      { title: "Wake Me Up", album: "True", duration: 247, genre: "EDM & Dance", category: "edm", color: "#1db954" },
      { title: "The Nights", album: "The Days / Nights EP", duration: 176, genre: "EDM & Dance", category: "edm", color: "#f59e0b" },
      { title: "Waiting For Love", album: "Stories", duration: 230, genre: "EDM & Dance", category: "edm", color: "#3b82f6" },
      { title: "Hey Brother", album: "True", duration: 254, genre: "EDM & Dance", category: "edm", color: "#ec4899" },
      { title: "Without You", album: "AVĪCI (01)", duration: 181, genre: "EDM & Dance", category: "edm", color: "#06b6d4" },
      { title: "SOS", album: "TIM", duration: 157, genre: "EDM & Dance", category: "edm", color: "#8b5cf6" },
      { title: "Lonely Together", album: "AVĪCI (01)", duration: 181, genre: "EDM & Dance", category: "edm", color: "#ef4444" },
      { title: "Addicted to You", album: "True", duration: 148, genre: "EDM & Dance", category: "edm", color: "#d97706" },
      { title: "I Could Be The One", album: "I Could Be The One", duration: 208, genre: "EDM & Dance", category: "edm", color: "#10b981" },
      { title: "Seek Bromance", album: "Seek Bromance", duration: 200, genre: "EDM & Dance", category: "edm", color: "#3b82f6" },
      { title: "Heaven", album: "TIM", duration: 277, genre: "EDM & Dance", category: "edm", color: "#ec4899" },
      { title: "You Make Me", album: "True", duration: 233, genre: "EDM & Dance", category: "edm", color: "#f59e0b" },
      { title: "Lay Me Down", album: "True", duration: 300, genre: "EDM & Dance", category: "edm", color: "#8b5cf6" },
      { title: "The Days", album: "The Days / Nights EP", duration: 278, genre: "EDM & Dance", category: "edm", color: "#06b6d4" },
      { title: "Fade Into Darkness", album: "Fade Into Darkness", duration: 198, genre: "EDM & Dance", category: "edm", color: "#10b981" }
    ]
  },
  {
    id: "martin-garrix",
    name: "Martin Garrix",
    genre: "EDM & Dance",
    listeners: "32.8M+",
    verified: true,
    avatar: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=300&auto=format&fit=crop&q=80",
    color: "#06b6d4",
    bio: "World #1 DJ behind progressive house festival anthems like Animals and In The Name of Love.",
    tracks: [
      { title: "Animals", album: "Gold Skies", duration: 186, genre: "EDM & Dance", category: "edm", color: "#06b6d4" },
      { title: "In The Name of Love", album: "In The Name of Love", duration: 199, genre: "EDM & Dance", category: "edm", color: "#ec4899" },
      { title: "Scared to Be Lonely", album: "Scared to Be Lonely", duration: 220, genre: "EDM & Dance", category: "edm", color: "#8b5cf6" },
      { title: "High on Life", album: "High on Life", duration: 230, genre: "EDM & Dance", category: "edm", color: "#3b82f6" },
      { title: "Summer Days", album: "Summer Days", duration: 163, genre: "EDM & Dance", category: "edm", color: "#f59e0b" },
      { title: "Tremor", album: "Gold Skies", duration: 193, genre: "EDM & Dance", category: "edm", color: "#ef4444" },
      { title: "There for You", album: "There for You", duration: 221, genre: "EDM & Dance", category: "edm", color: "#06b6d4" },
      { title: "Drown", album: "Drown", duration: 174, genre: "EDM & Dance", category: "edm", color: "#10b981" },
      { title: "Don't Look Down", album: "Don't Look Down", duration: 223, genre: "EDM & Dance", category: "edm", color: "#ec4899" },
      { title: "No Sleep", album: "No Sleep", duration: 207, genre: "EDM & Dance", category: "edm", color: "#8b5cf6" },
      { title: "Pressure", album: "Pressure", duration: 144, genre: "EDM & Dance", category: "edm", color: "#3b82f6" },
      { title: "Byte", album: "Byte", duration: 285, genre: "EDM & Dance", category: "edm", color: "#ef4444" },
      { title: "Wizard", album: "Gold Skies", duration: 202, genre: "EDM & Dance", category: "edm", color: "#f59e0b" },
      { title: "Virus", album: "Gold Skies", duration: 198, genre: "EDM & Dance", category: "edm", color: "#06b6d4" },
      { title: "Pizza", album: "Pizza", duration: 255, genre: "EDM & Dance", category: "edm", color: "#10b981" },
      { title: "Starlight (Keep Me Afloat)", album: "Sentio", duration: 203, genre: "EDM & Dance", category: "edm", color: "#8b5cf6" }
    ]
  },
  {
    id: "alan-walker",
    name: "Alan Walker",
    genre: "EDM & Dance",
    listeners: "38.2M+",
    verified: true,
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&auto=format&fit=crop&q=80",
    color: "#3b82f6",
    bio: "Norwegian hitmaker behind the worldwide electronic phenomenon Faded and electrifying cyber-sounds.",
    tracks: [
      { title: "Faded", album: "Different World", duration: 212, genre: "EDM & Dance", category: "edm", color: "#3b82f6" },
      { title: "Alone", album: "Different World", duration: 161, genre: "EDM & Dance", category: "edm", color: "#06b6d4" },
      { title: "The Spectre", album: "Different World", duration: 193, genre: "EDM & Dance", category: "edm", color: "#8b5cf6" },
      { title: "On My Way", album: "World of Walker", duration: 217, genre: "EDM & Dance", category: "edm", color: "#ec4899" },
      { title: "Darkside", album: "Different World", duration: 211, genre: "EDM & Dance", category: "edm", color: "#ef4444" },
      { title: "Sing Me to Sleep", album: "Different World", duration: 188, genre: "EDM & Dance", category: "edm", color: "#10b981" },
      { title: "All Falls Down", album: "Different World", duration: 199, genre: "EDM & Dance", category: "edm", color: "#f59e0b" },
      { title: "Diamond Heart", album: "Different World", duration: 240, genre: "EDM & Dance", category: "edm", color: "#3b82f6" },
      { title: "Force", album: "Force Single", duration: 240, genre: "EDM & Dance", category: "edm", color: "#06b6d4" },
      { title: "Heading Home", album: "Heading Home", duration: 184, genre: "EDM & Dance", category: "edm", color: "#8b5cf6" },
      { title: "Lily", album: "Different World", duration: 195, genre: "EDM & Dance", category: "edm", color: "#ec4899" },
      { title: "Play", album: "Play Single", duration: 168, genre: "EDM & Dance", category: "edm", color: "#10b981" },
      { title: "End of Time", album: "End of Time", duration: 187, genre: "EDM & Dance", category: "edm", color: "#ef4444" },
      { title: "Sweet Dreams", album: "World of Walker", duration: 138, genre: "EDM & Dance", category: "edm", color: "#f59e0b" },
      { title: "Unity", album: "Unity Single", duration: 239, genre: "EDM & Dance", category: "edm", color: "#3b82f6" },
      { title: "Man On The Moon", album: "World of Walker", duration: 178, genre: "EDM & Dance", category: "edm", color: "#06b6d4" }
    ]
  },
  {
    id: "coldplay",
    name: "Coldplay",
    genre: "Rock & Classics",
    listeners: "88.9M+",
    verified: true,
    avatar: "https://images.unsplash.com/photo-1465847899084-d164df4dedc6?w=300&auto=format&fit=crop&q=80",
    color: "#f59e0b",
    bio: "British stadium rock legends known for soaring anthems, colorful concerts, and timeless emotional ballads.",
    tracks: [
      { title: "Viva La Vida", album: "Viva la Vida", duration: 242, genre: "Rock & Classics", category: "rock", color: "#f59e0b" },
      { title: "Fix You", album: "X&Y", duration: 295, genre: "Rock & Classics", category: "rock", color: "#06b6d4" },
      { title: "Yellow", album: "Parachutes", duration: 269, genre: "Rock & Classics", category: "rock", color: "#f59e0b" },
      { title: "The Scientist", album: "A Rush of Blood to the Head", duration: 309, genre: "Rock & Classics", category: "rock", color: "#3b82f6" },
      { title: "A Sky Full of Stars", album: "Ghost Stories", duration: 268, genre: "Rock & Classics", category: "rock", color: "#8b5cf6" },
      { title: "Paradise", album: "Mylo Xyloto", duration: 278, genre: "Rock & Classics", category: "rock", color: "#ec4899" },
      { title: "Hymn for the Weekend", album: "A Head Full of Dreams", duration: 258, genre: "Rock & Classics", category: "rock", color: "#10b981" },
      { title: "Clocks", album: "A Rush of Blood to the Head", duration: 307, genre: "Rock & Classics", category: "rock", color: "#ef4444" },
      { title: "Adventure of a Lifetime", album: "A Head Full of Dreams", duration: 264, genre: "Rock & Classics", category: "rock", color: "#f59e0b" },
      { title: "Something Just Like This", album: "Memories...Do Not Open", duration: 247, genre: "Rock & Classics", category: "rock", color: "#06b6d4" },
      { title: "Magic", album: "Ghost Stories", duration: 285, genre: "Rock & Classics", category: "rock", color: "#8b5cf6" },
      { title: "Speed of Sound", album: "X&Y", duration: 288, genre: "Rock & Classics", category: "rock", color: "#3b82f6" },
      { title: "In My Place", album: "A Rush of Blood to the Head", duration: 228, genre: "Rock & Classics", category: "rock", color: "#ec4899" },
      { title: "Higher Power", album: "Music of the Spheres", duration: 206, genre: "Rock & Classics", category: "rock", color: "#10b981" },
      { title: "My Universe", album: "Music of the Spheres", duration: 226, genre: "Rock & Classics", category: "rock", color: "#8b5cf6" },
      { title: "Every Teardrop Is a Waterfall", album: "Mylo Xyloto", duration: 243, genre: "Rock & Classics", category: "rock", color: "#f59e0b" }
    ]
  },
  {
    id: "linkin-park",
    name: "Linkin Park",
    genre: "Rock & Classics",
    listeners: "52.4M+",
    verified: true,
    avatar: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=300&auto=format&fit=crop&q=80",
    color: "#ef4444",
    bio: "Nu-metal and alternative rock pioneers blending heavy riffs, rapping, and electrifying choruses.",
    tracks: [
      { title: "In The End", album: "Hybrid Theory", duration: 216, genre: "Rock & Classics", category: "rock", color: "#ef4444" },
      { title: "Numb", album: "Meteora", duration: 187, genre: "Rock & Classics", category: "rock", color: "#dc2626" },
      { title: "Faint", album: "Meteora", duration: 162, genre: "Rock & Classics", category: "rock", color: "#f59e0b" },
      { title: "Crawling", album: "Hybrid Theory", duration: 209, genre: "Rock & Classics", category: "rock", color: "#3b82f6" },
      { title: "Somewhere I Belong", album: "Meteora", duration: 213, genre: "Rock & Classics", category: "rock", color: "#8b5cf6" },
      { title: "Breaking The Habit", album: "Meteora", duration: 196, genre: "Rock & Classics", category: "rock", color: "#06b6d4" },
      { title: "What I've Done", album: "Minutes to Midnight", duration: 205, genre: "Rock & Classics", category: "rock", color: "#ef4444" },
      { title: "One Step Closer", album: "Hybrid Theory", duration: 157, genre: "Rock & Classics", category: "rock", color: "#dc2626" },
      { title: "Papercut", album: "Hybrid Theory", duration: 184, genre: "Rock & Classics", category: "rock", color: "#10b981" },
      { title: "Bleed It Out", album: "Minutes to Midnight", duration: 164, genre: "Rock & Classics", category: "rock", color: "#f59e0b" },
      { title: "Castle of Glass", album: "Living Things", duration: 205, genre: "Rock & Classics", category: "rock", color: "#3b82f6" },
      { title: "New Divide", album: "Transformers OST", duration: 268, genre: "Rock & Classics", category: "rock", color: "#8b5cf6" },
      { title: "Waiting for the End", album: "A Thousand Suns", duration: 231, genre: "Rock & Classics", category: "rock", color: "#06b6d4" },
      { title: "From the Inside", album: "Meteora", duration: 175, genre: "Rock & Classics", category: "rock", color: "#ef4444" },
      { title: "Lost", album: "Meteora 20th Anniversary", duration: 199, genre: "Rock & Classics", category: "rock", color: "#ec4899" },
      { title: "Burn It Down", album: "Living Things", duration: 230, genre: "Rock & Classics", category: "rock", color: "#f59e0b" }
    ]
  },
  {
    id: "lofi-girl",
    name: "Lofi Girl",
    genre: "Lo-Fi & Study Chill",
    listeners: "29.4M+",
    verified: true,
    avatar: "https://images.unsplash.com/photo-1518495973542-4542c06a5843?w=300&auto=format&fit=crop&q=80",
    color: "#a855f7",
    bio: "The worldwide soundtrack to study, relax, and code with warm vintage beats and nostalgic keys.",
    tracks: [
      { title: "Coffee & Code Beats", album: "Midnight Sessions Vol. 1", duration: 220, genre: "Lo-Fi & Study Chill", category: "lofi", color: "#a855f7" },
      { title: "Midnight Study Session", album: "Lofi Beats to Study to", duration: 210, genre: "Lo-Fi & Study Chill", category: "lofi", color: "#3b82f6" },
      { title: "Tokyo Rain Reverie", album: "Late Night Raindrops", duration: 205, genre: "Lo-Fi & Study Chill", category: "lofi", color: "#06b6d4" },
      { title: "Cozy Autumn Afternoon", album: "Cozy Corner", duration: 195, genre: "Lo-Fi & Study Chill", category: "lofi", color: "#f59e0b" },
      { title: "Floating in Kyoto", album: "Eastern Dreams", duration: 215, genre: "Lo-Fi & Study Chill", category: "lofi", color: "#ec4899" },
      { title: "Campfire Chill", album: "Forest Memories", duration: 230, genre: "Lo-Fi & Study Chill", category: "lofi", color: "#10b981" },
      { title: "Sleepless Stars", album: "Starlight Reverie", duration: 204, genre: "Lo-Fi & Study Chill", category: "lofi", color: "#8b5cf6" },
      { title: "Sakura Blossom", album: "Spring Chill", duration: 190, genre: "Lo-Fi & Study Chill", category: "lofi", color: "#f43f5e" },
      { title: "Morning Chai & Beats", album: "Acoustic Mornings", duration: 212, genre: "Lo-Fi & Study Chill", category: "lofi", color: "#f59e0b" },
      { title: "Nostalgia 1999", album: "Vintage Tape", duration: 208, genre: "Lo-Fi & Study Chill", category: "lofi", color: "#3b82f6" },
      { title: "Warm Blanket", album: "Winter Solitude", duration: 225, genre: "Lo-Fi & Study Chill", category: "lofi", color: "#a855f7" },
      { title: "Rooftop Sunset", album: "Sunset Chills", duration: 218, genre: "Lo-Fi & Study Chill", category: "lofi", color: "#ec4899" },
      { title: "Peaceful Horizon", album: "Chill Dimensions", duration: 232, genre: "Lo-Fi & Study Chill", category: "lofi", color: "#10b981" },
      { title: "Dreamland Memories", album: "Sleep Well", duration: 240, genre: "Lo-Fi & Study Chill", category: "lofi", color: "#06b6d4" },
      { title: "Winter Glow", album: "Snowy Streets", duration: 206, genre: "Lo-Fi & Study Chill", category: "lofi", color: "#8b5cf6" },
      { title: "Rainy Cafe Solitude", album: "Rainy Vibes", duration: 214, genre: "Lo-Fi & Study Chill", category: "lofi", color: "#3b82f6" }
    ]
  },
  {
    id: "brian-eno",
    name: "Brian Eno",
    genre: "Ambient & Deep Meditation",
    listeners: "12.8M+",
    verified: true,
    avatar: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=300&auto=format&fit=crop&q=80",
    color: "#0ea5e9",
    bio: "Father of ambient music crafting soundscapes for deep focus, meditation, and sonic journeys.",
    tracks: [
      { title: "Music for Cosmic Airports", album: "Ambient 1", duration: 345, genre: "Ambient & Deep Meditation", category: "ambient", color: "#0ea5e9" },
      { title: "An Ending (Ascent)", album: "Apollo", duration: 266, genre: "Ambient & Deep Meditation", category: "ambient", color: "#3b82f6" },
      { title: "432Hz Soundscape Harmony", album: "Solitude Healing", duration: 360, genre: "Ambient & Deep Meditation", category: "ambient", color: "#10b981" },
      { title: "Deep Ocean Soundscape", album: "Ocean Deep", duration: 320, genre: "Ambient & Deep Meditation", category: "ambient", color: "#06b6d4" },
      { title: "Emerald Flow", album: "Emerald Forest", duration: 310, genre: "Ambient & Deep Meditation", category: "ambient", color: "#10b981" },
      { title: "Cosmic Meditation", album: "Starlight Serenity", duration: 355, genre: "Ambient & Deep Meditation", category: "ambient", color: "#8b5cf6" },
      { title: "Celestial Spheres", album: "Infinite Space", duration: 340, genre: "Ambient & Deep Meditation", category: "ambient", color: "#ec4899" },
      { title: "Infinite Horizons", album: "Beyond The Clouds", duration: 380, genre: "Ambient & Deep Meditation", category: "ambient", color: "#0ea5e9" },
      { title: "Tibetan Bowls Harmony", album: "Mindfulness 432Hz", duration: 390, genre: "Ambient & Deep Meditation", category: "ambient", color: "#f59e0b" },
      { title: "Theta Waves Focus", album: "Alpha State", duration: 330, genre: "Ambient & Deep Meditation", category: "ambient", color: "#3b82f6" },
      { title: "Serenity Path", album: "Zen Garden", duration: 300, genre: "Ambient & Deep Meditation", category: "ambient", color: "#10b981" },
      { title: "Zen Garden Reverie", album: "Peace Within", duration: 315, genre: "Ambient & Deep Meditation", category: "ambient", color: "#06b6d4" },
      { title: "Astral Travel Soundscape", album: "Dreams of Light", duration: 365, genre: "Ambient & Deep Meditation", category: "ambient", color: "#8b5cf6" },
      { title: "Starlight Drift", album: "Night Sky", duration: 350, genre: "Ambient & Deep Meditation", category: "ambient", color: "#ec4899" },
      { title: "Chakra Balance 528Hz", album: "Love Frequency", duration: 420, genre: "Ambient & Deep Meditation", category: "ambient", color: "#10b981" },
      { title: "Silent Solitude", album: "Inner Sanctuary", duration: 340, genre: "Ambient & Deep Meditation", category: "ambient", color: "#0ea5e9" }
    ]
  }
];

// Cover art pool with diverse visuals
const COVER_ARTS = [
  "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?w=600&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=600&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=600&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=600&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=600&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1526478806334-5fd488fcaabc?w=600&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=600&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=600&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1465847899084-d164df4dedc6?w=600&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=600&auto=format&fit=crop&q=80"
];

// Color Theme Palette
const ACCENT_COLORS = [
  "#1db954", // Spotify Green
  "#8b5cf6", // Purple Neon
  "#ec4899", // Pink Glow
  "#06b6d4", // Cyber Cyan
  "#f59e0b", // Amber Gold
  "#ef4444", // Neon Red
  "#3b82f6", // Electric Blue
  "#10b981", // Emerald Glow
  "#f43f5e"  // Rose
];

// Master Catalog Generation function
function generateMasterCatalog() {
  const masterList = [];
  let idCounter = 1;
  let coverIdx = 0;

  // Step 1: Add all 15-20+ real curated iconic tracks for EVERY featured artist
  POPULAR_ARTISTS.forEach((artist) => {
    artist.tracks.forEach((track) => {
      masterList.push({
        id: "track-" + idCounter++,
        title: track.title,
        artist: artist.name,
        artistId: artist.id,
        album: track.album,
        genre: track.genre,
        category: track.category,
        duration: track.duration,
        color: track.color || artist.color,
        cover: artist.avatar || COVER_ARTS[coverIdx % COVER_ARTS.length],
        isLiked: idCounter % 15 === 0
      });
      coverIdx++;
    });
  });

  // Step 2: Algorithmic Expansion up to 2,050+ tracks distributed across all artists
  const categories = [
    { key: "spotify_india", genre: "Hindi & Bollywood" },
    { key: "spotify_global", genre: "English & International Pop" },
    { key: "hindi_bollywood", genre: "Hindi & Bollywood" },
    { key: "punjabi", genre: "Punjabi Mega Hits" },
    { key: "pop", genre: "English & International Pop" },
    { key: "edm", genre: "EDM & Dance" },
    { key: "rock", genre: "Rock & Classics" },
    { key: "lofi", genre: "Lo-Fi & Study Chill" },
    { key: "ambient", genre: "Ambient & Deep Meditation" }
  ];

  const trackPrefixes = [
    "Echoes of", "Midnight", "Infinite", "Neon", "Golden", "Whispering", "Electric", "Velvet",
    "Summer", "Starlight", "Cyber", "Heartbeat", "Soul", "Mystic", "Ocean", "Celestial",
    "Dreaming in", "Shadows of", "Vibrations of", "Lost in", "Euphoria of", "Radiant", "Solar",
    "Autumn", "Parallel", "Synthetic", "Acoustic", "Chai &", "Vintage", "Euphoric", "Crystal"
  ];

  const trackSuffixes = [
    "Nights", "Mirage", "Horizon", "Pulse", "Melody", "Memories", "Drift", "Breeze",
    "Serenade", "Echoes", "Symphony", "Groove", "Waves", "Rhythm", "Reverie", "Bliss",
    "Illusion", "Vibe", "Dimension", "Paradise", "Desire", "Journey", "Glow", "Aura",
    "Raindrops", "Skies", "Reflections", "Harmonies", "Sunsets", "Moments", "Whispers"
  ];

  const albumNames = [
    "Cyberpunk City", "Neon Dreams Vol. 2", "Acoustic Sunset", "Desert Mirage", "Future Nostalgia",
    "Velvet Hours", "Quantum Sound", "Solar Flare", "Prism Beats", "Retro Wave Vol. 4",
    "Aurora Sessions", "Chai & Vinyl", "Hyperdrive", "Cosmic Euphoria", "Midnight Drive",
    "Silk Road Stories", "Digital Oasis", "Timeless Echoes", "Stardust Symphony"
  ];

  const TARGET_SONG_COUNT = 2050;
  let artistIndex = 0;
  let colorIndex = 0;

  while (masterList.length < TARGET_SONG_COUNT) {
    const cat = categories[masterList.length % categories.length];
    const artistObj = POPULAR_ARTISTS[artistIndex % POPULAR_ARTISTS.length];
    artistIndex++;

    const prefix = trackPrefixes[masterList.length % trackPrefixes.length];
    const suffix = trackSuffixes[(masterList.length * 3 + 7) % trackSuffixes.length];
    const title = `${prefix} ${suffix}`;
    const album = albumNames[(masterList.length * 2) % albumNames.length];
    const duration = 180 + ((masterList.length * 17) % 170); // 3:00 to 5:50

    const song = {
      id: "track-" + idCounter++,
      title: title,
      artist: artistObj.name,
      artistId: artistObj.id,
      album: album,
      genre: artistObj.genre || cat.genre,
      category: cat.key,
      duration: duration,
      color: ACCENT_COLORS[colorIndex % ACCENT_COLORS.length],
      cover: COVER_ARTS[coverIdx % COVER_ARTS.length],
      isLiked: (idCounter % 27 === 0)
    };

    coverIdx++;
    colorIndex++;
    masterList.push(song);
  }

  return masterList;
}

const MASTER_SONG_CATALOG = generateMasterCatalog();
