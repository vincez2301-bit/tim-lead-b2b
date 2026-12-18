// Nhạc Epidemic Sound chọn cho từng loại không gian kinh doanh, lấy từ các trang epidemicsound.com/instore/ (12/2026).
// Web này không phát nhạc: bấm vào bài để nghe trên trang chính thức của Epidemic Sound.
// Ảnh bìa là của Epidemic Sound, lấy từ cdn.epidemicsound.com.

export interface InstoreTrack {
  title: string;
  artist: string;
  genre: string;
  cover: string;
  href: string;
}

export interface InstoreVenue {
  id: string;
  name: string;
  note: string;
  page: string;
  popular: InstoreTrack[];
  more: InstoreTrack[];
}

export const INSTORE_VENUES: InstoreVenue[] = [
  {
    id: "ban-le",
    name: "Bán lẻ",
    note: "Nhạc vui tươi giữ khách ở lại lâu hơn, nhạc nhẹ giúp khách thong thả xem hàng.",
    page: "https://www.epidemicsound.com/instore/playlist-retail/",
    popular: [
      { title: "Climb Down from Your Pedestal", artist: "Gloria Tells", genre: "Pop", cover: "https://cdn.epidemicsound.com/release-cover-images/8e62cb79-c93a-4f86-aa2c-4b5bc0178f08/3000x3000.png", href: "https://www.epidemicsound.com/music/tracks/f7851c68-6c55-4aee-b1cc-631d3924372b/" },
      { title: "NO CURVES", artist: "Superintendent McCupcakes, Molife", genre: "Alternative Pop, Dance-Pop", cover: "https://cdn.epidemicsound.com/release-cover-images/bdfa3d43-158f-48be-8a75-2de85df6e3d4/3000x3000.png", href: "https://www.epidemicsound.com/music/tracks/d1f39aea-ebdc-4519-964f-a26ff8587ea9/" },
      { title: "IDWW", artist: "Chris Shorooi", genre: "Indie Pop, Indietronica", cover: "https://cdn.epidemicsound.com/release-cover-images/806818b6-4277-423b-a4f6-2ac936ceca18/3000x3000.png", href: "https://www.epidemicsound.com/music/tracks/150d703a-fdbf-444a-9a82-9e99184bf0c0/" },
      { title: "Cincinnati (Clean Version)", artist: "Loving Caliber", genre: "Pop, Pop Rock", cover: "https://cdn.epidemicsound.com/release-cover-images/d5ab9e98-19ba-448d-a576-abfcaefa0e0b/3000x3000.png", href: "https://www.epidemicsound.com/music/tracks/992ccd53-eb55-4d2f-83b7-435ffa1f200a/" },
      { title: "Hello Yellow", artist: "Lupus Nocte, Zorro", genre: "Dance-Pop, Electropop", cover: "https://cdn.epidemicsound.com/release-cover-images/59b8249d-6edb-4d2a-9481-57e102fec23b/3000x3000.png", href: "https://www.epidemicsound.com/music/tracks/88528a35-d673-47ca-bdd6-fea3d4f59167/" },
      { title: "Ewo Ye (Instrumental Version)", artist: "Amaroo", genre: "Afrobeats", cover: "https://cdn.epidemicsound.com/release-cover-images/163268ac-016b-4550-8468-0a53b9cab965/3000x3000.png", href: "https://www.epidemicsound.com/music/tracks/1cb5d0e8-5278-4492-9e74-bbad559b933b/" },
    ],
    more: [
      { title: "In Heat (Loyalty) (Clean Version)", artist: "King Sis", genre: "Pop", cover: "https://cdn.epidemicsound.com/release-cover-images/7af1a30c-c900-4277-9357-830df74ad586/3000x3000.png", href: "https://www.epidemicsound.com/music/tracks/b1d0be30-cee5-46bc-b5ec-92b5cbcfc121/" },
      { title: "'Til You Show Up", artist: "Windshield", genre: "Contemporary Christian, Pop", cover: "https://cdn.epidemicsound.com/release-cover-images/83f9e73b-2552-47a3-b4c5-8d862c49875b/3000x3000.png", href: "https://www.epidemicsound.com/music/tracks/cd008137-15a7-48c5-9ac7-86faf8c9b5b1/" },
      { title: "Jewel Hunter", artist: "The Big Let Down", genre: "Indie Pop", cover: "https://cdn.epidemicsound.com/release-cover-images/87a9845f-264a-48f3-8e83-b61923b7f87f/3000x3000.png", href: "https://www.epidemicsound.com/music/tracks/bfad9320-a626-4df9-b960-0727967c3914/" },
      { title: "A Beginning", artist: "Rymdklang Soundtracks", genre: "Pop, Pulses", cover: "https://cdn.epidemicsound.com/release-cover-images/86c60d6b-962b-41aa-ba49-6e830ec2979d/3000x3000.png", href: "https://www.epidemicsound.com/music/tracks/9b519587-e8f5-44de-896b-36a7ab6e95b6/" },
      { title: "Let Me Be Somebody Else", artist: "Nikki Gee, Daniel Fridell, Sven Lindvall", genre: "Pop", cover: "https://cdn.epidemicsound.com/release-cover-images/6b318827-77ea-46fd-87c8-a462d0b8bbea/3000x3000.png", href: "https://www.epidemicsound.com/music/tracks/e64d0558-4897-48ef-bb42-9a27b5ebe9a8/" },
      { title: "Anywhere with You", artist: "spring gang, Astyn Turr", genre: "Disco, Funk", cover: "https://cdn.epidemicsound.com/release-cover-images/9da36799-80ed-475f-9210-9b472b2c6311/3000x3000.png", href: "https://www.epidemicsound.com/music/tracks/eed71e2a-61bc-4298-991f-07b1ee4b04d2/" },
    ],
  },
  {
    id: "nha-hang",
    name: "Nhà hàng, cà phê",
    note: "Nhạc tạo không khí cho bữa ăn, thư giãn hay sôi động tuỳ phong cách quán.",
    page: "https://www.epidemicsound.com/instore/playlist-food-and-beverage/",
    popular: [
      { title: "Last a While", artist: "Arc De Soleil", genre: "Indie Pop", cover: "https://cdn.epidemicsound.com/release-cover-images/0a032051-4455-41bb-9059-12222b468586/3000x3000.png", href: "https://www.epidemicsound.com/music/tracks/d3637e7e-dd48-48f4-b268-6ca96d6f9df8/" },
      { title: "How ’bout Forever", artist: "Vicki Vox", genre: "Indie Pop", cover: "https://cdn.epidemicsound.com/release-cover-images/4f53f4d8-1fcb-4c0d-b4d9-782d808f0491/3000x3000.png", href: "https://www.epidemicsound.com/music/tracks/ae817b14-ffe0-4296-903b-27d17c827c6c/" },
      { title: "I Can't Let You Go", artist: "John Runefelt, LaKesha Nugent", genre: "Motown, R&B", cover: "https://cdn.epidemicsound.com/release-cover-images/49f26f2c-0efd-4fc0-b048-e87299d6900d/3000x3000.png", href: "https://www.epidemicsound.com/music/tracks/d17f486f-3254-4196-ad3b-72e9a2c8a5c4/" },
      { title: "Hello Ramona", artist: "Chase McBride", genre: "Acoustic, Indie Pop", cover: "https://cdn.epidemicsound.com/release-cover-images/cae085a1-1eb1-4a11-8090-574b29a11dcd/3000x3000.png", href: "https://www.epidemicsound.com/music/tracks/2287440b-0097-3888-9a3f-6b52d5659d81/" },
      { title: "Cuckoo's Cafe", artist: "Giants' Nest", genre: "Ambient, Soft House", cover: "https://cdn.epidemicsound.com/release-cover-images/5a3d1828-9157-4e87-bc63-224ab1634ea0/3000x3000.png", href: "https://www.epidemicsound.com/music/tracks/77a4e122-9d25-3e81-8dd7-02145c7df4d6/" },
      { title: "Dark Ages", artist: "John Runefelt, Revel Day", genre: "Motown, R&B", cover: "https://cdn.epidemicsound.com/release-cover-images/f446da34-6bab-409c-84a2-05aa538c39e1/3000x3000.png", href: "https://www.epidemicsound.com/music/tracks/9c030527-fe4e-4112-a827-c4fc7aab40e5/" },
    ],
    more: [
      { title: "Melting Sun", artist: "Ealot", genre: "Beats, Electronic", cover: "https://cdn.epidemicsound.com/release-cover-images/05001787-74e1-4df1-b0c9-fc058d92ce85/3000x3000.png", href: "https://www.epidemicsound.com/music/tracks/638cbb86-6719-3ee9-bdd7-444ac086ed0d/" },
      { title: "Better Place", artist: "spring gang, Astyn Turr", genre: "Soul", cover: "https://cdn.epidemicsound.com/release-cover-images/54dc45d1-e53b-4b90-9f80-a097f8efdeb0/3000x3000.png", href: "https://www.epidemicsound.com/music/tracks/4ad02445-e28d-3076-b053-1761197c24bd/" },
      { title: "Venetian Blinds", artist: "Mattias Tell", genre: "Acoustic, Folk Pop", cover: "https://cdn.epidemicsound.com/release-cover-images/50ee29ba-a966-4271-8688-7802c3434614/3000x3000.png", href: "https://www.epidemicsound.com/music/tracks/063e2afd-56ea-43cc-bbbf-d1fae1de009a/" },
      { title: "Coffee Break", artist: "Gregory David", genre: "Old School Hip Hop", cover: "https://cdn.epidemicsound.com/release-cover-images/46cc91c6-f267-40f5-ad4a-31477ed155b8/3000x3000.png", href: "https://www.epidemicsound.com/music/tracks/f3d9f669-b810-4526-a35a-d627ff447de5/" },
      { title: "My Answer's No", artist: "Slowfly", genre: "Acoustic, Smooth Jazz", cover: "https://cdn.epidemicsound.com/release-cover-images/9c998648-3faa-43c9-8aa6-30e58c559122/3000x3000.png", href: "https://www.epidemicsound.com/music/tracks/e88b32b7-69a6-3daf-a882-12a36d866c6c/" },
      { title: "Coastal Rock Cafe", artist: "Auxjack", genre: "Hip Hop, Lo-Fi Hip Hop", cover: "https://cdn.epidemicsound.com/release-cover-images/d165dc6d-eb39-43d8-a6c4-04f2808ed515/3000x3000.png", href: "https://www.epidemicsound.com/music/tracks/ee4816cf-80a7-4e9c-a9bf-bfc3d916f033/" },
    ],
  },
  {
    id: "khach-san",
    name: "Khách sạn",
    note: "Nhạc cho sảnh, nhà hàng và khu vực chung, giúp khách thấy được chào đón.",
    page: "https://www.epidemicsound.com/instore/playlist-hotel/",
    popular: [
      { title: "I Still Believe in Us", artist: "Tommy Ljungberg", genre: "Pop", cover: "https://cdn.epidemicsound.com/release-cover-images/8b06c338-8002-4009-b66f-f46e9a6db003/3000x3000.png", href: "https://www.epidemicsound.com/music/tracks/b0fdd8b3-59ab-397b-ac41-bb0b382669e2/" },
      { title: "Oxide Tape", artist: "Victor Lundberg", genre: "Smooth Jazz", cover: "https://cdn.epidemicsound.com/release-cover-images/156417f0-d07d-489a-a0af-35cba65beb1d/3000x3000.png", href: "https://www.epidemicsound.com/music/tracks/8a5b522b-e73b-46f7-9afb-7d8cb0cd1aa4/" },
      { title: "As It Is", artist: "Oakwood Station", genre: "Smooth Jazz", cover: "https://cdn.epidemicsound.com/release-cover-images/43155ecd-3d98-4f69-82ae-2084a9754cd1/3000x3000.png", href: "https://www.epidemicsound.com/music/tracks/d6183e66-dd54-4018-b184-8a2ce4759bd9/" },
      { title: "Roots Lounge", artist: "Mid Knight", genre: "Acoustic, Smooth Jazz", cover: "https://cdn.epidemicsound.com/release-cover-images/2ef686c1-45f6-47bc-860d-1528c6d05053/3000x3000.png", href: "https://www.epidemicsound.com/music/tracks/6ea96f9b-5185-3014-baa3-07f8bb33f25c/" },
      { title: "A Fool Again", artist: "Daniel Gunnarsson", genre: "Modern Blues, Solo Guitar", cover: "https://cdn.epidemicsound.com/release-cover-images/4d2e192b-6983-4123-a668-13f0c87fb8f2/3000x3000.png", href: "https://www.epidemicsound.com/music/tracks/4809cf4d-e731-3485-a5e7-30b9bc0baa33/" },
      { title: "Somewhat Happy", artist: "Greatfool", genre: "Soul", cover: "https://cdn.epidemicsound.com/release-cover-images/3ae88d0b-0794-493a-975e-e8541b2a07b0/3000x3000.png", href: "https://www.epidemicsound.com/music/tracks/16308157-e628-31ff-a088-5df49dc5506e/" },
    ],
    more: [
      { title: "Light Blue Sky", artist: "William Benckert, Jonas Bäckman, Johan Tengholm", genre: "Smooth Jazz", cover: "https://cdn.epidemicsound.com/release-cover-images/b885bae0-c384-4c6e-9567-bce63a075f61/3000x3000.png", href: "https://www.epidemicsound.com/music/tracks/9363dda2-c66a-412b-bab4-5f6156c403f5/" },
      { title: "Odd Habits", artist: "Magnus Ringblom Quartet", genre: "Classic Jazz", cover: "https://cdn.epidemicsound.com/release-cover-images/9a51ea1b-f201-4d54-a489-1e185bbaf945/3000x3000.png", href: "https://www.epidemicsound.com/music/tracks/63d95b44-08da-4754-b66d-ebfdad9a1ded/" },
      { title: "Seen", artist: "Ennio Máno", genre: "Smooth Jazz", cover: "https://cdn.epidemicsound.com/release-cover-images/4f068e06-129f-4ce6-9e5a-c717559c6ce1/3000x3000.png", href: "https://www.epidemicsound.com/music/tracks/04c7325a-b014-4611-98fc-d98db2636183/" },
      { title: "Mirror Images", artist: "Duke Herrington", genre: "Smooth Jazz", cover: "https://cdn.epidemicsound.com/release-cover-images/badd59eb-2870-480a-80cc-d75a466de5b3/3000x3000.png", href: "https://www.epidemicsound.com/music/tracks/966895a1-9f0c-4d10-9833-a5544262815a/" },
      { title: "42nd Street Shuffle", artist: "Rikard From", genre: "Classic Jazz", cover: "https://cdn.epidemicsound.com/release-cover-images/efead5eb-d323-4770-9ce8-496ae4f9e811/3000x3000.png", href: "https://www.epidemicsound.com/music/tracks/c1c66f3c-be3c-48d1-8dd8-669e1ade261e/" },
      { title: "Kasuga Rain", artist: "Candelion", genre: "Folk Pop", cover: "https://cdn.epidemicsound.com/release-cover-images/ba5c00a7-28c7-400e-be27-8ff2d24d95aa/3000x3000.png", href: "https://www.epidemicsound.com/music/tracks/8d672430-a97e-47c4-9b24-e7c736879945/" },
    ],
  },
  {
    id: "phong-tap",
    name: "Phòng tập",
    note: "Nhạc nhiều năng lượng giúp hội viên giữ nhịp tập.",
    page: "https://www.epidemicsound.com/instore/playlist-gym/",
    popular: [
      { title: "The Throne", artist: "Heyson", genre: "Big Room House, Techno", cover: "https://cdn.epidemicsound.com/release-cover-images/ef76918d-4017-4a8c-a5af-6f2e5595d5ae/3000x3000.png", href: "https://www.epidemicsound.com/music/tracks/e893f9cf-19e5-42de-8333-d70c9ae97ce2/" },
      { title: "ICON", artist: "Janset", genre: "Grime", cover: "https://cdn.epidemicsound.com/release-cover-images/aaffabfb-ca32-495e-ae4e-4c045062c2ff/3000x3000.png", href: "https://www.epidemicsound.com/music/tracks/141a6272-a287-4cdf-aa5a-12d660091f62/" },
      { title: "Queuing Love Songs", artist: "NIGHTCAP, Mindme", genre: "Dance, Dance-Pop", cover: "https://cdn.epidemicsound.com/release-cover-images/c52072e6-72f8-49c5-b5b5-886e32f63b0b/3000x3000.png", href: "https://www.epidemicsound.com/music/tracks/217e287c-acf8-4837-8b08-1f9d6fa43dde/" },
      { title: "Lilith", artist: "Heyson", genre: "Big Room House, Dance", cover: "https://cdn.epidemicsound.com/release-cover-images/75316e29-96dc-42a4-92f5-84d80a1c33fd/3000x3000.png", href: "https://www.epidemicsound.com/music/tracks/ece8d58d-199b-4057-a164-b1e5daf788dd/" },
      { title: "RNA (Clean Version)", artist: "Katori Walker", genre: "West Coast Hip Hop", cover: "https://cdn.epidemicsound.com/release-cover-images/8fddc83d-ea77-446c-b5c8-6f9fcf11caf3/3000x3000.png", href: "https://www.epidemicsound.com/music/tracks/06640811-42c9-4e36-8e60-93689a2ccce2/" },
      { title: "My Feet Don't Work No More", artist: "Splasher!", genre: "Dubstep, Electro House", cover: "https://cdn.epidemicsound.com/release-cover-images/0dbc3f1f-899e-4762-b886-655144785649/3000x3000.png", href: "https://www.epidemicsound.com/music/tracks/dd329979-69c3-497a-84ad-0a55fd881d9b/" },
    ],
    more: [
      { title: "Curiosidad (Tape Machines Remix)", artist: "Nico Rengifo, Tape Machines", genre: "House", cover: "https://cdn.epidemicsound.com/release-cover-images/426b1339-06ba-4594-ab6a-f9270c7f3b64/3000x3000.png", href: "https://www.epidemicsound.com/music/tracks/c5ea0d4b-5917-45a0-a02a-76fab607520b/" },
      { title: "Feeling Under Pressure", artist: "NIGHTCAP", genre: "Big Room House, House", cover: "https://cdn.epidemicsound.com/release-cover-images/74e96faa-9a70-4c1f-94cc-5df35aa8640e/3000x3000.png", href: "https://www.epidemicsound.com/music/tracks/4fc3657e-ba5e-4010-acda-456ac638d056/" },
      { title: "I'm a Dynamite", artist: "Harvio", genre: "House, Tech House", cover: "https://cdn.epidemicsound.com/release-cover-images/b47b004c-49cd-4a0c-8a0a-dd60bf665efb/3000x3000.png", href: "https://www.epidemicsound.com/music/tracks/43398c13-ab2d-4ce1-b872-240c5c6e8462/" },
      { title: "You Light Me Up", artist: "Craig Reever, Andy Delos Santos", genre: "Dance", cover: "https://cdn.epidemicsound.com/release-cover-images/6976611e-811a-4796-ba46-dff9ac2880a2/3000x3000.png", href: "https://www.epidemicsound.com/music/tracks/31b48852-5a83-35fe-89cd-27233b39bf36/" },
      { title: "I Have", artist: "DJ Mayson", genre: "House", cover: "https://cdn.epidemicsound.com/release-cover-images/e10560f8-d675-42ed-878f-95aa76ed6147/3000x3000.png", href: "https://www.epidemicsound.com/music/tracks/6559a056-d756-386d-906a-b8c72b0bac01/" },
    ],
  },
  {
    id: "spa",
    name: "Spa",
    note: "Nhạc êm, chậm giúp khách thư giãn suốt buổi.",
    page: "https://www.epidemicsound.com/instore/music-for-spas/",
    popular: [
      { title: "Elementals", artist: "Elm Lake", genre: "Ambient, Meditation", cover: "https://cdn.epidemicsound.com/release-cover-images/eb86b163-4e4c-4249-9b49-be3930b61965/3000x3000.png", href: "https://www.epidemicsound.com/music/tracks/f5c8bf78-3702-4583-9262-afa1cc7f5b3d/" },
      { title: "Go Lightly above the Surface", artist: "Hanna Lindgren", genre: "Ambient, Meditation", cover: "https://cdn.epidemicsound.com/release-cover-images/87a3813a-8790-4e56-9a1b-213fc782d536/3000x3000.png", href: "https://www.epidemicsound.com/music/tracks/78113d12-226a-498f-86b9-c7ba67b14c08/" },
      { title: "Softest of Feathers", artist: "Calm Shores", genre: "Ambient, Meditation", cover: "https://cdn.epidemicsound.com/release-cover-images/2ed1873d-5b90-49e6-b8dd-aac4709ec843/3000x3000.png", href: "https://www.epidemicsound.com/music/tracks/0fec9ba7-f02e-4bf8-8308-5a2a8ad8c0bf/" },
      { title: "Blue Waves", artist: "Pawan Krishna", genre: "Ambient, Meditation", cover: "https://cdn.epidemicsound.com/release-cover-images/e4c38555-3295-41de-87fc-16f24f415778/3000x3000.png", href: "https://www.epidemicsound.com/music/tracks/9bc824a5-5614-4e8b-a7e0-7ea307b3110c/" },
      { title: "Last Light", artist: "Anders Schill Paulsen", genre: "Ambient", cover: "https://cdn.epidemicsound.com/release-cover-images/d2129be1-f6f3-4dd6-a73e-f2a33b69a242/3000x3000.png", href: "https://www.epidemicsound.com/music/tracks/735112e3-73b7-40b2-af96-3a40c886f76a/" },
      { title: "Oceanic Contemplation", artist: "Mandala Dreams", genre: "Ambient, Meditation", cover: "https://cdn.epidemicsound.com/release-cover-images/a447cf30-f837-4288-aa49-69a74d195718/3000x3000.png", href: "https://www.epidemicsound.com/music/tracks/9a83be0e-1d3d-4dc5-8f27-4d82a7fddf30/" },
    ],
    more: [
      { title: "Musing", artist: "Amber Glow", genre: "Ambient, Meditation", cover: "https://cdn.epidemicsound.com/release-cover-images/9af8d8d2-f369-462a-871a-dbe9ff7447ef/3000x3000.png", href: "https://www.epidemicsound.com/music/tracks/8b1d47fb-9100-450b-89f3-dbc18f8a5384/" },
      { title: "Sylvan Harmony", artist: "Syntropy", genre: "Ambient, Meditation", cover: "https://cdn.epidemicsound.com/release-cover-images/aa308d72-e038-443d-a538-b5b21f796119/3000x3000.png", href: "https://www.epidemicsound.com/music/tracks/fca3aa54-8f24-4326-995e-de5edb46a671/" },
      { title: "Coral Red", artist: "Arden Forest", genre: "Solo Piano", cover: "https://cdn.epidemicsound.com/release-cover-images/e42a72d2-d265-4700-96bd-c75f652ddd04/3000x3000.png", href: "https://www.epidemicsound.com/music/tracks/06df53d2-88b7-3e47-bfe4-181419c35054/" },
      { title: "Grape", artist: "The Golden Peas", genre: "Ambient, Meditation", cover: "https://cdn.epidemicsound.com/release-cover-images/73777fb0-3690-4a4a-b88d-d8be5e38622d/3000x3000.png", href: "https://www.epidemicsound.com/music/tracks/ccdd60c3-23e9-400c-ac88-be6eb0980c8d/" },
      { title: "Softly Resting on Stones", artist: "Rand Aldo", genre: "Ambient", cover: "https://cdn.epidemicsound.com/release-cover-images/6d4c4e56-294b-4aac-a311-202565cd73e0/3000x3000.png", href: "https://www.epidemicsound.com/music/tracks/b9429994-477f-4ccc-8800-dadf06ee0154/" },
      { title: "Innermost", artist: "Young Community", genre: "Ambient, Meditation", cover: "https://cdn.epidemicsound.com/release-cover-images/c1375b6a-3e3b-482a-8bcd-1079e1f35a86/3000x3000.png", href: "https://www.epidemicsound.com/music/tracks/2b9a4b9d-68bb-4335-ae84-dbf28bd56c24/" },
    ],
  },
  {
    id: "van-phong",
    name: "Văn phòng",
    note: "Nhạc nền nhẹ nhàng giúp không gian làm việc dễ chịu và tập trung hơn.",
    page: "https://www.epidemicsound.com/instore/playlist-office/",
    popular: [
      { title: "The Croissant", artist: "Sven Lindvall, Daniel Fridell", genre: "Neo Soul, Soul", cover: "https://cdn.epidemicsound.com/release-cover-images/0d397344-6b4a-41c6-90f5-718143ae0dad/3000x3000.png", href: "https://www.epidemicsound.com/music/tracks/a07c839d-d26e-4bb4-a691-465c31107b7d/" },
      { title: "Ocean (Between Us)", artist: "Chris Shorooi", genre: "Soul", cover: "https://cdn.epidemicsound.com/release-cover-images/806818b6-4277-423b-a4f6-2ac936ceca18/3000x3000.png", href: "https://www.epidemicsound.com/music/tracks/3c1f64f0-78a9-47c4-bd0c-907d63756963/" },
      { title: "Palma", artist: "André Aguado", genre: "Lounge, Soft House", cover: "https://cdn.epidemicsound.com/release-cover-images/755a7dda-b102-407e-b5d0-a6445f5cad85/3000x3000.png", href: "https://www.epidemicsound.com/music/tracks/cd1fd259-4b70-497d-824f-a6ec13c02ba9/" },
      { title: "Rich and Thick", artist: "spring gang", genre: "Neo Soul, R&B", cover: "https://cdn.epidemicsound.com/release-cover-images/7eb9200c-63e7-4c89-90f7-0f7c019446b8/3000x3000.png", href: "https://www.epidemicsound.com/music/tracks/13d57a01-bcc0-4211-ab68-41f412f366cc/" },
      { title: "Mint Conditions", artist: "Dusty Decks", genre: "Hip Hop", cover: "https://cdn.epidemicsound.com/release-cover-images/dc831651-57e7-44a5-b4a9-059ee3969152/3000x3000.png", href: "https://www.epidemicsound.com/music/tracks/bdc70ca7-154f-44f2-ade2-e78867e8b3f4/" },
      { title: "Alike", artist: "Jones Meadow", genre: "Soft House", cover: "https://cdn.epidemicsound.com/release-cover-images/d5d22a43-b299-49e4-8192-c4e9ac93ddca/3000x3000.png", href: "https://www.epidemicsound.com/music/tracks/4b79af80-0fed-433b-8012-0a0854c62f87/" },
    ],
    more: [
      { title: "Wooboy", artist: "Young Community", genre: "Beats, Electronic", cover: "https://cdn.epidemicsound.com/release-cover-images/c1edf353-d223-4e9d-8c42-019dc191da17/3000x3000.png", href: "https://www.epidemicsound.com/music/tracks/05711908-fb96-495a-8149-b84ea0972821/" },
      { title: "Friend of Me (Instrumental Version)", artist: "Fiskayet", genre: "Afrobeats", cover: "https://cdn.epidemicsound.com/release-cover-images/ead31ecb-8ae7-43b4-8853-ab35b78f1162/3000x3000.png", href: "https://www.epidemicsound.com/music/tracks/348961f1-0bfd-47a8-8e80-373433b8bc70/" },
      { title: "Perfect Espresso", artist: "baegel", genre: "Hip Hop", cover: "https://cdn.epidemicsound.com/release-cover-images/ce40be66-84fa-4f34-914c-9a8d73c4fbbd/3000x3000.png", href: "https://www.epidemicsound.com/music/tracks/afc1e180-9849-480f-b4eb-43da88c677c0/" },
      { title: "After Hours", artist: "Phello", genre: "Lounge, Soft House", cover: "https://cdn.epidemicsound.com/release-cover-images/28ad93a9-f8a7-4d9e-8ad2-adb6947a8b3e/3000x3000.png", href: "https://www.epidemicsound.com/music/tracks/208556fc-620b-42d0-a870-39ac98c5ad54/" },
      { title: "Mirage of You", artist: "james.lfo, William Claeson", genre: "Alternative Hip Hop, Beats", cover: "https://cdn.epidemicsound.com/release-cover-images/e36a3972-c159-4d94-b388-606f9fd553b6/3000x3000.png", href: "https://www.epidemicsound.com/music/tracks/20351ea3-4ac0-43cf-848a-85c26da5072a/" },
      { title: "Retro Retreat", artist: "Rebecca Mardal", genre: "Lo-Fi Hip Hop", cover: "https://cdn.epidemicsound.com/release-cover-images/9cf1ff9e-e21f-4b95-a083-ae1167ce6771/3000x3000.png", href: "https://www.epidemicsound.com/music/tracks/48ad5388-547a-408c-8d9e-72691c37caf4/" },
    ],
  },
];
