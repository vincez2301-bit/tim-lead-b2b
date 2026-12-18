// Nhạc Epidemic Sound chọn cho từng loại không gian kinh doanh, lấy từ các trang epidemicsound.com/instore/ (12/2026).
// Chỉ để minh hoạ: web này không phát nhạc và không dẫn tới trang bài nhạc, vì nhạc cho cửa hàng dùng giấy phép riêng.
// Ảnh bìa là của Epidemic Sound, lấy từ cdn.epidemicsound.com.

export interface InstoreTrack {
  title: string;
  artist: string;
  genre: string;
  cover: string;
}

export interface InstoreVenue {
  id: string;
  name: string;
  note: string;
  popular: InstoreTrack[];
  more: InstoreTrack[];
}

export const INSTORE_VENUES: InstoreVenue[] = [
  {
    id: "ban-le",
    name: "Bán lẻ",
    note: "Nhạc vui tươi giữ khách ở lại lâu hơn, nhạc nhẹ giúp khách thong thả xem hàng.",
    popular: [
      { title: "Climb Down from Your Pedestal", artist: "Gloria Tells", genre: "Pop", cover: "https://cdn.epidemicsound.com/release-cover-images/8e62cb79-c93a-4f86-aa2c-4b5bc0178f08/3000x3000.png" },
      { title: "NO CURVES", artist: "Superintendent McCupcakes, Molife", genre: "Alternative Pop, Dance-Pop", cover: "https://cdn.epidemicsound.com/release-cover-images/bdfa3d43-158f-48be-8a75-2de85df6e3d4/3000x3000.png" },
      { title: "IDWW", artist: "Chris Shorooi", genre: "Indie Pop, Indietronica", cover: "https://cdn.epidemicsound.com/release-cover-images/806818b6-4277-423b-a4f6-2ac936ceca18/3000x3000.png" },
      { title: "Cincinnati (Clean Version)", artist: "Loving Caliber", genre: "Pop, Pop Rock", cover: "https://cdn.epidemicsound.com/release-cover-images/d5ab9e98-19ba-448d-a576-abfcaefa0e0b/3000x3000.png" },
      { title: "Hello Yellow", artist: "Lupus Nocte, Zorro", genre: "Dance-Pop, Electropop", cover: "https://cdn.epidemicsound.com/release-cover-images/59b8249d-6edb-4d2a-9481-57e102fec23b/3000x3000.png" },
      { title: "Ewo Ye (Instrumental Version)", artist: "Amaroo", genre: "Afrobeats", cover: "https://cdn.epidemicsound.com/release-cover-images/163268ac-016b-4550-8468-0a53b9cab965/3000x3000.png" },
    ],
    more: [
      { title: "In Heat (Loyalty) (Clean Version)", artist: "King Sis", genre: "Pop", cover: "https://cdn.epidemicsound.com/release-cover-images/7af1a30c-c900-4277-9357-830df74ad586/3000x3000.png" },
      { title: "'Til You Show Up", artist: "Windshield", genre: "Contemporary Christian, Pop", cover: "https://cdn.epidemicsound.com/release-cover-images/83f9e73b-2552-47a3-b4c5-8d862c49875b/3000x3000.png" },
      { title: "Jewel Hunter", artist: "The Big Let Down", genre: "Indie Pop", cover: "https://cdn.epidemicsound.com/release-cover-images/87a9845f-264a-48f3-8e83-b61923b7f87f/3000x3000.png" },
      { title: "A Beginning", artist: "Rymdklang Soundtracks", genre: "Pop, Pulses", cover: "https://cdn.epidemicsound.com/release-cover-images/86c60d6b-962b-41aa-ba49-6e830ec2979d/3000x3000.png" },
      { title: "Let Me Be Somebody Else", artist: "Nikki Gee, Daniel Fridell, Sven Lindvall", genre: "Pop", cover: "https://cdn.epidemicsound.com/release-cover-images/6b318827-77ea-46fd-87c8-a462d0b8bbea/3000x3000.png" },
      { title: "Anywhere with You", artist: "spring gang, Astyn Turr", genre: "Disco, Funk", cover: "https://cdn.epidemicsound.com/release-cover-images/9da36799-80ed-475f-9210-9b472b2c6311/3000x3000.png" },
    ],
  },
  {
    id: "nha-hang",
    name: "Nhà hàng, cà phê",
    note: "Nhạc tạo không khí cho bữa ăn, thư giãn hay sôi động tuỳ phong cách quán.",
    popular: [
      { title: "Last a While", artist: "Arc De Soleil", genre: "Indie Pop", cover: "https://cdn.epidemicsound.com/release-cover-images/0a032051-4455-41bb-9059-12222b468586/3000x3000.png" },
      { title: "How ’bout Forever", artist: "Vicki Vox", genre: "Indie Pop", cover: "https://cdn.epidemicsound.com/release-cover-images/4f53f4d8-1fcb-4c0d-b4d9-782d808f0491/3000x3000.png" },
      { title: "I Can't Let You Go", artist: "John Runefelt, LaKesha Nugent", genre: "Motown, R&B", cover: "https://cdn.epidemicsound.com/release-cover-images/49f26f2c-0efd-4fc0-b048-e87299d6900d/3000x3000.png" },
      { title: "Hello Ramona", artist: "Chase McBride", genre: "Acoustic, Indie Pop", cover: "https://cdn.epidemicsound.com/release-cover-images/cae085a1-1eb1-4a11-8090-574b29a11dcd/3000x3000.png" },
      { title: "Cuckoo's Cafe", artist: "Giants' Nest", genre: "Ambient, Soft House", cover: "https://cdn.epidemicsound.com/release-cover-images/5a3d1828-9157-4e87-bc63-224ab1634ea0/3000x3000.png" },
      { title: "Dark Ages", artist: "John Runefelt, Revel Day", genre: "Motown, R&B", cover: "https://cdn.epidemicsound.com/release-cover-images/f446da34-6bab-409c-84a2-05aa538c39e1/3000x3000.png" },
    ],
    more: [
      { title: "Melting Sun", artist: "Ealot", genre: "Beats, Electronic", cover: "https://cdn.epidemicsound.com/release-cover-images/05001787-74e1-4df1-b0c9-fc058d92ce85/3000x3000.png" },
      { title: "Better Place", artist: "spring gang, Astyn Turr", genre: "Soul", cover: "https://cdn.epidemicsound.com/release-cover-images/54dc45d1-e53b-4b90-9f80-a097f8efdeb0/3000x3000.png" },
      { title: "Venetian Blinds", artist: "Mattias Tell", genre: "Acoustic, Folk Pop", cover: "https://cdn.epidemicsound.com/release-cover-images/50ee29ba-a966-4271-8688-7802c3434614/3000x3000.png" },
      { title: "Coffee Break", artist: "Gregory David", genre: "Old School Hip Hop", cover: "https://cdn.epidemicsound.com/release-cover-images/46cc91c6-f267-40f5-ad4a-31477ed155b8/3000x3000.png" },
      { title: "My Answer's No", artist: "Slowfly", genre: "Acoustic, Smooth Jazz", cover: "https://cdn.epidemicsound.com/release-cover-images/9c998648-3faa-43c9-8aa6-30e58c559122/3000x3000.png" },
      { title: "Coastal Rock Cafe", artist: "Auxjack", genre: "Hip Hop, Lo-Fi Hip Hop", cover: "https://cdn.epidemicsound.com/release-cover-images/d165dc6d-eb39-43d8-a6c4-04f2808ed515/3000x3000.png" },
    ],
  },
  {
    id: "khach-san",
    name: "Khách sạn",
    note: "Nhạc cho sảnh, nhà hàng và khu vực chung, giúp khách thấy được chào đón.",
    popular: [
      { title: "I Still Believe in Us", artist: "Tommy Ljungberg", genre: "Pop", cover: "https://cdn.epidemicsound.com/release-cover-images/8b06c338-8002-4009-b66f-f46e9a6db003/3000x3000.png" },
      { title: "Oxide Tape", artist: "Victor Lundberg", genre: "Smooth Jazz", cover: "https://cdn.epidemicsound.com/release-cover-images/156417f0-d07d-489a-a0af-35cba65beb1d/3000x3000.png" },
      { title: "As It Is", artist: "Oakwood Station", genre: "Smooth Jazz", cover: "https://cdn.epidemicsound.com/release-cover-images/43155ecd-3d98-4f69-82ae-2084a9754cd1/3000x3000.png" },
      { title: "Roots Lounge", artist: "Mid Knight", genre: "Acoustic, Smooth Jazz", cover: "https://cdn.epidemicsound.com/release-cover-images/2ef686c1-45f6-47bc-860d-1528c6d05053/3000x3000.png" },
      { title: "A Fool Again", artist: "Daniel Gunnarsson", genre: "Modern Blues, Solo Guitar", cover: "https://cdn.epidemicsound.com/release-cover-images/4d2e192b-6983-4123-a668-13f0c87fb8f2/3000x3000.png" },
      { title: "Somewhat Happy", artist: "Greatfool", genre: "Soul", cover: "https://cdn.epidemicsound.com/release-cover-images/3ae88d0b-0794-493a-975e-e8541b2a07b0/3000x3000.png" },
    ],
    more: [
      { title: "Light Blue Sky", artist: "William Benckert, Jonas Bäckman, Johan Tengholm", genre: "Smooth Jazz", cover: "https://cdn.epidemicsound.com/release-cover-images/b885bae0-c384-4c6e-9567-bce63a075f61/3000x3000.png" },
      { title: "Odd Habits", artist: "Magnus Ringblom Quartet", genre: "Classic Jazz", cover: "https://cdn.epidemicsound.com/release-cover-images/9a51ea1b-f201-4d54-a489-1e185bbaf945/3000x3000.png" },
      { title: "Seen", artist: "Ennio Máno", genre: "Smooth Jazz", cover: "https://cdn.epidemicsound.com/release-cover-images/4f068e06-129f-4ce6-9e5a-c717559c6ce1/3000x3000.png" },
      { title: "Mirror Images", artist: "Duke Herrington", genre: "Smooth Jazz", cover: "https://cdn.epidemicsound.com/release-cover-images/badd59eb-2870-480a-80cc-d75a466de5b3/3000x3000.png" },
      { title: "42nd Street Shuffle", artist: "Rikard From", genre: "Classic Jazz", cover: "https://cdn.epidemicsound.com/release-cover-images/efead5eb-d323-4770-9ce8-496ae4f9e811/3000x3000.png" },
      { title: "Kasuga Rain", artist: "Candelion", genre: "Folk Pop", cover: "https://cdn.epidemicsound.com/release-cover-images/ba5c00a7-28c7-400e-be27-8ff2d24d95aa/3000x3000.png" },
    ],
  },
  {
    id: "phong-tap",
    name: "Phòng tập",
    note: "Nhạc nhiều năng lượng giúp hội viên giữ nhịp tập.",
    popular: [
      { title: "The Throne", artist: "Heyson", genre: "Big Room House, Techno", cover: "https://cdn.epidemicsound.com/release-cover-images/ef76918d-4017-4a8c-a5af-6f2e5595d5ae/3000x3000.png" },
      { title: "ICON", artist: "Janset", genre: "Grime", cover: "https://cdn.epidemicsound.com/release-cover-images/aaffabfb-ca32-495e-ae4e-4c045062c2ff/3000x3000.png" },
      { title: "Queuing Love Songs", artist: "NIGHTCAP, Mindme", genre: "Dance, Dance-Pop", cover: "https://cdn.epidemicsound.com/release-cover-images/c52072e6-72f8-49c5-b5b5-886e32f63b0b/3000x3000.png" },
      { title: "Lilith", artist: "Heyson", genre: "Big Room House, Dance", cover: "https://cdn.epidemicsound.com/release-cover-images/75316e29-96dc-42a4-92f5-84d80a1c33fd/3000x3000.png" },
      { title: "RNA (Clean Version)", artist: "Katori Walker", genre: "West Coast Hip Hop", cover: "https://cdn.epidemicsound.com/release-cover-images/8fddc83d-ea77-446c-b5c8-6f9fcf11caf3/3000x3000.png" },
      { title: "My Feet Don't Work No More", artist: "Splasher!", genre: "Dubstep, Electro House", cover: "https://cdn.epidemicsound.com/release-cover-images/0dbc3f1f-899e-4762-b886-655144785649/3000x3000.png" },
    ],
    more: [
      { title: "Curiosidad (Tape Machines Remix)", artist: "Nico Rengifo, Tape Machines", genre: "House", cover: "https://cdn.epidemicsound.com/release-cover-images/426b1339-06ba-4594-ab6a-f9270c7f3b64/3000x3000.png" },
      { title: "Feeling Under Pressure", artist: "NIGHTCAP", genre: "Big Room House, House", cover: "https://cdn.epidemicsound.com/release-cover-images/74e96faa-9a70-4c1f-94cc-5df35aa8640e/3000x3000.png" },
      { title: "I'm a Dynamite", artist: "Harvio", genre: "House, Tech House", cover: "https://cdn.epidemicsound.com/release-cover-images/b47b004c-49cd-4a0c-8a0a-dd60bf665efb/3000x3000.png" },
      { title: "You Light Me Up", artist: "Craig Reever, Andy Delos Santos", genre: "Dance", cover: "https://cdn.epidemicsound.com/release-cover-images/6976611e-811a-4796-ba46-dff9ac2880a2/3000x3000.png" },
      { title: "I Have", artist: "DJ Mayson", genre: "House", cover: "https://cdn.epidemicsound.com/release-cover-images/e10560f8-d675-42ed-878f-95aa76ed6147/3000x3000.png" },
    ],
  },
  {
    id: "spa",
    name: "Spa",
    note: "Nhạc êm, chậm giúp khách thư giãn suốt buổi.",
    popular: [
      { title: "Elementals", artist: "Elm Lake", genre: "Ambient, Meditation", cover: "https://cdn.epidemicsound.com/release-cover-images/eb86b163-4e4c-4249-9b49-be3930b61965/3000x3000.png" },
      { title: "Go Lightly above the Surface", artist: "Hanna Lindgren", genre: "Ambient, Meditation", cover: "https://cdn.epidemicsound.com/release-cover-images/87a3813a-8790-4e56-9a1b-213fc782d536/3000x3000.png" },
      { title: "Softest of Feathers", artist: "Calm Shores", genre: "Ambient, Meditation", cover: "https://cdn.epidemicsound.com/release-cover-images/2ed1873d-5b90-49e6-b8dd-aac4709ec843/3000x3000.png" },
      { title: "Blue Waves", artist: "Pawan Krishna", genre: "Ambient, Meditation", cover: "https://cdn.epidemicsound.com/release-cover-images/e4c38555-3295-41de-87fc-16f24f415778/3000x3000.png" },
      { title: "Last Light", artist: "Anders Schill Paulsen", genre: "Ambient", cover: "https://cdn.epidemicsound.com/release-cover-images/d2129be1-f6f3-4dd6-a73e-f2a33b69a242/3000x3000.png" },
      { title: "Oceanic Contemplation", artist: "Mandala Dreams", genre: "Ambient, Meditation", cover: "https://cdn.epidemicsound.com/release-cover-images/a447cf30-f837-4288-aa49-69a74d195718/3000x3000.png" },
    ],
    more: [
      { title: "Musing", artist: "Amber Glow", genre: "Ambient, Meditation", cover: "https://cdn.epidemicsound.com/release-cover-images/9af8d8d2-f369-462a-871a-dbe9ff7447ef/3000x3000.png" },
      { title: "Sylvan Harmony", artist: "Syntropy", genre: "Ambient, Meditation", cover: "https://cdn.epidemicsound.com/release-cover-images/aa308d72-e038-443d-a538-b5b21f796119/3000x3000.png" },
      { title: "Coral Red", artist: "Arden Forest", genre: "Solo Piano", cover: "https://cdn.epidemicsound.com/release-cover-images/e42a72d2-d265-4700-96bd-c75f652ddd04/3000x3000.png" },
      { title: "Grape", artist: "The Golden Peas", genre: "Ambient, Meditation", cover: "https://cdn.epidemicsound.com/release-cover-images/73777fb0-3690-4a4a-b88d-d8be5e38622d/3000x3000.png" },
      { title: "Softly Resting on Stones", artist: "Rand Aldo", genre: "Ambient", cover: "https://cdn.epidemicsound.com/release-cover-images/6d4c4e56-294b-4aac-a311-202565cd73e0/3000x3000.png" },
      { title: "Innermost", artist: "Young Community", genre: "Ambient, Meditation", cover: "https://cdn.epidemicsound.com/release-cover-images/c1375b6a-3e3b-482a-8bcd-1079e1f35a86/3000x3000.png" },
    ],
  },
  {
    id: "van-phong",
    name: "Văn phòng",
    note: "Nhạc nền nhẹ nhàng giúp không gian làm việc dễ chịu và tập trung hơn.",
    popular: [
      { title: "The Croissant", artist: "Sven Lindvall, Daniel Fridell", genre: "Neo Soul, Soul", cover: "https://cdn.epidemicsound.com/release-cover-images/0d397344-6b4a-41c6-90f5-718143ae0dad/3000x3000.png" },
      { title: "Ocean (Between Us)", artist: "Chris Shorooi", genre: "Soul", cover: "https://cdn.epidemicsound.com/release-cover-images/806818b6-4277-423b-a4f6-2ac936ceca18/3000x3000.png" },
      { title: "Palma", artist: "André Aguado", genre: "Lounge, Soft House", cover: "https://cdn.epidemicsound.com/release-cover-images/755a7dda-b102-407e-b5d0-a6445f5cad85/3000x3000.png" },
      { title: "Rich and Thick", artist: "spring gang", genre: "Neo Soul, R&B", cover: "https://cdn.epidemicsound.com/release-cover-images/7eb9200c-63e7-4c89-90f7-0f7c019446b8/3000x3000.png" },
      { title: "Mint Conditions", artist: "Dusty Decks", genre: "Hip Hop", cover: "https://cdn.epidemicsound.com/release-cover-images/dc831651-57e7-44a5-b4a9-059ee3969152/3000x3000.png" },
      { title: "Alike", artist: "Jones Meadow", genre: "Soft House", cover: "https://cdn.epidemicsound.com/release-cover-images/d5d22a43-b299-49e4-8192-c4e9ac93ddca/3000x3000.png" },
    ],
    more: [
      { title: "Wooboy", artist: "Young Community", genre: "Beats, Electronic", cover: "https://cdn.epidemicsound.com/release-cover-images/c1edf353-d223-4e9d-8c42-019dc191da17/3000x3000.png" },
      { title: "Friend of Me (Instrumental Version)", artist: "Fiskayet", genre: "Afrobeats", cover: "https://cdn.epidemicsound.com/release-cover-images/ead31ecb-8ae7-43b4-8853-ab35b78f1162/3000x3000.png" },
      { title: "Perfect Espresso", artist: "baegel", genre: "Hip Hop", cover: "https://cdn.epidemicsound.com/release-cover-images/ce40be66-84fa-4f34-914c-9a8d73c4fbbd/3000x3000.png" },
      { title: "After Hours", artist: "Phello", genre: "Lounge, Soft House", cover: "https://cdn.epidemicsound.com/release-cover-images/28ad93a9-f8a7-4d9e-8ad2-adb6947a8b3e/3000x3000.png" },
      { title: "Mirage of You", artist: "james.lfo, William Claeson", genre: "Alternative Hip Hop, Beats", cover: "https://cdn.epidemicsound.com/release-cover-images/e36a3972-c159-4d94-b388-606f9fd553b6/3000x3000.png" },
      { title: "Retro Retreat", artist: "Rebecca Mardal", genre: "Lo-Fi Hip Hop", cover: "https://cdn.epidemicsound.com/release-cover-images/9cf1ff9e-e21f-4b95-a083-ae1167ce6771/3000x3000.png" },
    ],
  },
];
