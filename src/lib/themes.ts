import type { Genre, Region } from './content';
export type ThemeCategory = 'Alam' | 'Tradisi' | 'Seni & Budaya' | 'Kuliner' | 'Kehidupan Lokal';
export type LocalTheme = { id:string; title:string; category:ThemeCategory; description:string; imagery:string; question:string };
export type Province = { id:string; name:string; shapeId:string; regionId:string; themes:LocalTheme[] };
const rows = [
  [
    "aceh",
    "Aceh",
    "11",
    "sumatra",
    [
      [
        "Saman",
        "Seni & Budaya",
        "Tari Saman dari masyarakat Gayo membuka pembahasan tentang kekompakan dan pewarisan budaya.",
        "gerak tangan bertemu irama yang dijaga bersama",
        "Bagaimana kebersamaan dalam pertunjukan menginspirasi kerja sama menjaga lingkungan?"
      ],
      [
        "Kopi Gayo",
        "Kehidupan Lokal",
        "Lanskap kebun kopi di dataran tinggi Gayo menjadi inspirasi cerita tentang petani dan tanah.",
        "kabut pagi menyelimuti lereng kebun kopi",
        "Bagaimana petani merawat tanah dan sumber air di kebunnya?"
      ],
      [
        "Hutan Leuser",
        "Alam",
        "Kawasan Leuser mengajakmu mengenal hubungan hutan, satwa, dan kehidupan manusia.",
        "rimbun hutan menampung suara hujan dan satwa",
        "Apa yang terjadi pada tokoh ketika hutan di dekat tempat tinggalnya berubah?"
      ]
    ]
  ],
  [
    "sumatera-utara",
    "Sumatera Utara",
    "12",
    "sumatra",
    [
      [
        "Danau Toba",
        "Alam",
        "Danau Toba menjadi titik berangkat untuk mengamati air, bentang alam, dan kehidupan masyarakat.",
        "permukaan danau memantulkan langit pagi",
        "Bagaimana menjaga danau agar tetap menjadi sumber kehidupan?"
      ],
      [
        "Ulos",
        "Seni & Budaya",
        "Ulos merupakan kain tenun yang lekat dengan kehidupan budaya masyarakat Batak.",
        "benang berwarna merangkai ingatan keluarga",
        "Bagaimana sehelai kain menyimpan cerita tentang hubungan antargenerasi?"
      ],
      [
        "Hutan Batang Toru",
        "Alam",
        "Hutan Batang Toru menginspirasi pembahasan tentang habitat dan pelestarian satwa.",
        "tajuk pohon menyimpan ruang hidup yang rapuh",
        "Bagaimana manusia dapat berbagi ruang hidup dengan satwa?"
      ]
    ]
  ],
  [
    "sumatera-barat",
    "Sumatera Barat",
    "13",
    "sumatra",
    [
      [
        "Rumah Gadang",
        "Seni & Budaya",
        "Rumah Gadang menjadi inspirasi cerita tentang rumah, keluarga, dan identitas Minangkabau.",
        "atap bergonjong menyapa langit kampung",
        "Apa arti rumah ketika lingkungan di sekitarnya berubah?"
      ],
      [
        "Danau Maninjau",
        "Alam",
        "Bentang Danau Maninjau membuka tema tentang kualitas air dan tanggung jawab bersama.",
        "bukit memeluk air danau yang tenang",
        "Bagaimana keputusan masyarakat memengaruhi kehidupan danau?"
      ],
      [
        "Rendang",
        "Kuliner",
        "Rendang membuka cerita tentang proses memasak, pengetahuan keluarga, dan bahan pangan.",
        "aroma rempah memenuhi dapur tempat cerita diwariskan",
        "Bagaimana menghubungkan makanan, asal bahan, dan kebiasaan mengurangi limbah?"
      ]
    ]
  ],
  [
    "riau",
    "Riau",
    "14",
    "sumatra",
    [
      [
        "Tenun Siak",
        "Seni & Budaya",
        "Tenun Siak menjadi inspirasi tentang keterampilan, corak, dan pewarisan budaya Melayu.",
        "benang bertaut menjadi corak yang penuh ingatan",
        "Bagaimana perajin meneruskan pengetahuan kepada generasi muda?"
      ],
      [
        "Sungai Siak",
        "Alam",
        "Sungai Siak membuka tema hubungan sungai, permukiman, dan aktivitas manusia.",
        "arus sungai membawa bayang rumah di tepian",
        "Apa yang dapat dilakukan tokoh untuk menjaga sungainya?"
      ],
      [
        "Zapin",
        "Seni & Budaya",
        "Zapin mengajakmu menjelajahi gerak, irama, dan perjumpaan dalam budaya Melayu.",
        "langkah-langkah bergerak mengikuti irama bersama",
        "Bagaimana seni menjadi ruang pertemuan dan kepedulian masyarakat?"
      ]
    ]
  ],
  [
    "jambi",
    "Jambi",
    "15",
    "sumatra",
    [
      [
        "Sungai Batanghari",
        "Alam",
        "Sungai Batanghari menjadi inspirasi tentang air, perjalanan, dan kehidupan di tepian.",
        "perahu melintasi arus yang menyimpan banyak kisah",
        "Bagaimana kehidupan seorang tokoh bergantung pada sungai?"
      ],
      [
        "Batik Jambi",
        "Seni & Budaya",
        "Batik Jambi menghubungkan motif, keterampilan perajin, dan identitas daerah.",
        "motif tumbuh dari tangan yang tekun bekerja",
        "Bagaimana pengamatan terhadap alam dapat menjadi inspirasi motif dan cerita?"
      ],
      [
        "Candi Muaro Jambi",
        "Seni & Budaya",
        "Kawasan percandian Muaro Jambi membuka cerita tentang warisan masa lalu dan perawatannya.",
        "bata tua ditemani dedaunan dan jejak waktu",
        "Bagaimana menjaga warisan budaya sekaligus lingkungan sekitarnya?"
      ]
    ]
  ],
  [
    "sumatera-selatan",
    "Sumatera Selatan",
    "16",
    "sumatra",
    [
      [
        "Sungai Musi",
        "Alam",
        "Sungai Musi menjadi inspirasi tentang perjalanan, kehidupan kota, dan kebersihan air.",
        "cahaya senja bergerak di permukaan sungai",
        "Bagaimana perubahan sungai memengaruhi tokoh di tepiannya?"
      ],
      [
        "Songket Palembang",
        "Seni & Budaya",
        "Songket Palembang membuka pembahasan tentang ketekunan perajin dan ingatan budaya.",
        "kilau benang bertemu gerak tangan yang sabar",
        "Apa yang ingin diceritakan seorang perajin melalui karyanya?"
      ],
      [
        "Rumah Limas",
        "Seni & Budaya",
        "Rumah Limas menginspirasi tema ruang tinggal, keluarga, dan warisan arsitektur.",
        "rumah kayu menyimpan percakapan banyak generasi",
        "Bagaimana rumah dan lingkungannya membentuk kehidupan tokoh?"
      ]
    ]
  ],
  [
    "bengkulu",
    "Bengkulu",
    "17",
    "sumatra",
    [
      [
        "Rafflesia",
        "Alam",
        "Rafflesia mengajakmu mengamati keunikan tumbuhan dan pentingnya menjaga habitat.",
        "lantai hutan menyimpan kehidupan yang tidak selalu terlihat",
        "Bagaimana tokoh belajar menghargai tumbuhan tanpa merusak habitatnya?"
      ],
      [
        "Tabot",
        "Tradisi",
        "Tabot menjadi titik awal untuk mengenal tradisi dan ingatan masyarakat Bengkulu.",
        "arak-arakan membawa cerita di antara suara kota",
        "Bagaimana sebuah tradisi dirawat oleh generasi yang berbeda?"
      ],
      [
        "Danau Dendam Tak Sudah",
        "Alam",
        "Bentang danau ini menginspirasi cerita tentang air dan ruang hidup di sekitarnya.",
        "riak air bertemu bayangan tumbuhan tepian",
        "Bagaimana tokoh menjaga tempat alam yang dekat dengan kehidupan sehari-hari?"
      ]
    ]
  ],
  [
    "lampung",
    "Lampung",
    "18",
    "sumatra",
    [
      [
        "Tapis",
        "Seni & Budaya",
        "Tapis menjadi inspirasi tentang kain, keterampilan, dan identitas budaya Lampung.",
        "sulaman menyatukan warna dengan cerita keluarga",
        "Bagaimana pengetahuan membuat kain dapat terus diwariskan?"
      ],
      [
        "Way Kambas",
        "Alam",
        "Way Kambas membuka tema tentang habitat satwa dan hubungan manusia dengan lingkungan.",
        "langkah gajah meninggalkan jejak di tanah hutan",
        "Bagaimana tokoh menemukan cara hidup berdampingan dengan satwa?"
      ],
      [
        "Kain Kapal",
        "Seni & Budaya",
        "Kain kapal Lampung menghadirkan inspirasi motif dan kisah perjalanan dalam karya sastra.",
        "motif kapal berlayar pada selembar kain",
        "Perjalanan seperti apa yang ingin kamu ceritakan melalui motif tersebut?"
      ]
    ]
  ],
  [
    "kepulauan-bangka-belitung",
    "Kepulauan Bangka Belitung",
    "19",
    "sumatra",
    [
      [
        "Pantai Batu Granit",
        "Alam",
        "Bentang pantai dan batu granit mengajakmu menulis tentang laut dan jejak waktu.",
        "ombak membasuh batu-batu besar di pantai",
        "Bagaimana pariwisata dapat berjalan bersama kepedulian terhadap pesisir?"
      ],
      [
        "Nganggung",
        "Tradisi",
        "Nganggung membuka tema kebersamaan dan berbagi dalam kehidupan masyarakat Bangka.",
        "hidangan berkumpul menjadi ruang percakapan warga",
        "Bagaimana kebersamaan dapat menjadi kekuatan menjaga kampung?"
      ],
      [
        "Kebun Lada",
        "Kehidupan Lokal",
        "Kebun lada menjadi inspirasi tentang tanaman rempah dan kehidupan petani.",
        "tumbuhan merambat tumbuh bersama harapan petani",
        "Bagaimana petani menjaga tanah sambil memenuhi kebutuhan hidup?"
      ]
    ]
  ],
  [
    "kepulauan-riau",
    "Kepulauan Riau",
    "21",
    "sumatra",
    [
      [
        "Pulau Penyengat",
        "Seni & Budaya",
        "Pulau Penyengat membuka tema warisan budaya dan tradisi sastra Melayu.",
        "angin pulau membawa ingatan tentang bahasa dan cerita",
        "Bagaimana sastra menjadi bagian dari identitas sebuah tempat?"
      ],
      [
        "Mak Yong",
        "Seni & Budaya",
        "Mak Yong menjadi inspirasi tentang seni pertunjukan dan pewarisan cerita.",
        "panggung mempertemukan suara, gerak, dan penonton",
        "Bagaimana generasi muda dapat ikut merawat seni pertunjukan?"
      ],
      [
        "Mangrove Pesisir",
        "Alam",
        "Hutan mangrove menghubungkan pesisir, habitat, dan kehidupan masyarakat kepulauan.",
        "akar mangrove merapatkan tanah di tepi laut",
        "Apa yang berubah ketika mangrove di dekat kampung tokoh berkurang?"
      ]
    ]
  ],
  [
    "jakarta",
    "Jakarta",
    "31",
    "jawa",
    [
      [
        "Ondel-ondel",
        "Seni & Budaya",
        "Ondel-ondel menjadi inspirasi tentang ekspresi budaya Betawi di tengah kehidupan kota.",
        "warna dan gerak bertemu di jalan-jalan kota",
        "Bagaimana budaya tetap hidup di tengah perubahan ruang perkotaan?"
      ],
      [
        "Kota Tua",
        "Seni & Budaya",
        "Kota Tua membuka tema bangunan bersejarah, ingatan, dan ruang publik.",
        "dinding tua menyimpan gema langkah banyak zaman",
        "Apa yang perlu dijaga ketika sebuah kota terus berubah?"
      ],
      [
        "Mangrove Angke",
        "Alam",
        "Mangrove di kawasan Angke membuka tema tentang alam yang bertahan di kota pesisir.",
        "akar tumbuh di antara pasang, lumpur, dan jejak kota",
        "Bagaimana warga kota dapat ikut merawat pesisirnya?"
      ]
    ]
  ],
  [
    "jawa-barat",
    "Jawa Barat",
    "32",
    "jawa",
    [
      [
        "Angklung",
        "Seni & Budaya",
        "Angklung membuka tema bunyi, bambu, dan kerja sama dalam pertunjukan.",
        "bambu bergetar ketika banyak tangan bermain bersama",
        "Apa hubungan bunyi alam, bahan alat musik, dan kerja sama pemain?"
      ],
      [
        "Kampung Naga",
        "Tradisi",
        "Kampung Naga menjadi pengantar untuk mengenal ruang kampung dan pengetahuan lokal.",
        "rumah dan pepohonan menyusun kehidupan sebuah kampung",
        "Bagaimana menghormati pengetahuan masyarakat ketika menulis tentangnya?"
      ],
      [
        "Lanskap Kebun Teh",
        "Alam",
        "Perbukitan kebun teh menginspirasi cerita tentang lanskap, pekerja, dan sumber air.",
        "kabut tipis bergerak di antara pucuk teh",
        "Bagaimana keindahan lanskap berhubungan dengan kehidupan orang yang merawatnya?"
      ]
    ]
  ],
  [
    "jawa-tengah",
    "Jawa Tengah",
    "33",
    "jawa",
    [
      [
        "Batik Lasem",
        "Seni & Budaya",
        "Batik Lasem menjadi inspirasi tentang corak, keterampilan, dan perjumpaan budaya.",
        "warna meresap perlahan di atas selembar kain",
        "Bagaimana sebuah karya merekam hubungan manusia dan tempat tinggalnya?"
      ],
      [
        "Dataran Tinggi Dieng",
        "Alam",
        "Lanskap Dieng membuka tema pegunungan, pertanian, dan keseimbangan lingkungan.",
        "udara dingin menyapa ladang di lereng pegunungan",
        "Bagaimana tokoh menjaga tanah lereng yang menjadi sumber penghidupan?"
      ],
      [
        "Sedekah Laut",
        "Tradisi",
        "Tradisi sedekah laut di sejumlah komunitas pesisir menjadi inspirasi rasa syukur dan hubungan dengan laut.",
        "perahu membawa harapan dari tepian menuju cakrawala",
        "Bagaimana rasa syukur dapat diwujudkan melalui tindakan menjaga laut?"
      ]
    ]
  ],
  [
    "yogyakarta",
    "DI Yogyakarta",
    "34",
    "jawa",
    [
      [
        "Wayang Kulit",
        "Seni & Budaya",
        "Wayang kulit membuka tema tokoh, dialog, dan pesan dalam pertunjukan.",
        "bayang tokoh bergerak di antara cahaya dan suara",
        "Bagaimana kamu menyampaikan persoalan lingkungan melalui percakapan tokoh?"
      ],
      [
        "Lereng Merapi",
        "Alam",
        "Bentang Merapi mengajakmu menulis hubungan manusia dengan lingkungan gunung api.",
        "lereng gunung menyimpan jejak tumbuh dan pulih",
        "Bagaimana tokoh belajar hidup dengan memahami alam di sekitarnya?"
      ],
      [
        "Pesisir Gunungkidul",
        "Alam",
        "Pesisir Gunungkidul menginspirasi tema laut, batuan, dan aktivitas masyarakat pantai.",
        "tebing dan ombak saling menyapa sepanjang pesisir",
        "Bagaimana menjaga pesisir yang menjadi ruang hidup dan tujuan wisata?"
      ]
    ]
  ],
  [
    "jawa-timur",
    "Jawa Timur",
    "35",
    "jawa",
    [
      [
        "Reog Ponorogo",
        "Seni & Budaya",
        "Reog Ponorogo menjadi inspirasi tentang pertunjukan, ketekunan, dan kebersamaan.",
        "gerak pertunjukan membawa semangat para pemain",
        "Bagaimana kerja sama menjaga sebuah kesenian tetap hidup?"
      ],
      [
        "Lanskap Bromo",
        "Alam",
        "Bentang Bromo membuka tema pegunungan dan hubungan budaya dengan tempat.",
        "kabut bergerak di atas hamparan bentang gunung",
        "Bagaimana menghormati alam dan masyarakat ketika berkunjung?"
      ],
      [
        "Mangrove Wonorejo",
        "Alam",
        "Mangrove Wonorejo menjadi inspirasi tentang ruang hijau pesisir di Surabaya.",
        "akar menyimpan kehidupan di tepian kota",
        "Bagaimana ruang alam memberi manfaat bagi kehidupan kota?"
      ]
    ]
  ],
  [
    "banten",
    "Banten",
    "36",
    "jawa",
    [
      [
        "Masyarakat Baduy",
        "Tradisi",
        "Kehidupan masyarakat Baduy menjadi pengantar mengenal pengetahuan lokal dengan sikap menghormati.",
        "jalan kampung mempertemukan manusia dengan alam",
        "Bagaimana menulis tentang masyarakat lain tanpa menyederhanakan keragamannya?"
      ],
      [
        "Ujung Kulon",
        "Alam",
        "Ujung Kulon membuka tema perlindungan habitat dan kelestarian satwa.",
        "hutan dan pantai menjadi ruang hidup yang saling terhubung",
        "Bagaimana tokoh belajar menjaga habitat tanpa mengganggu penghuninya?"
      ],
      [
        "Debus",
        "Seni & Budaya",
        "Debus menjadi inspirasi tentang seni, ketekunan, dan identitas budaya Banten.",
        "ruang pertunjukan mempertemukan keberanian dan perhatian penonton",
        "Bagaimana kamu menggambarkan pertunjukan melalui suasana dan tokoh?"
      ]
    ]
  ],
  [
    "bali",
    "Bali",
    "51",
    "nusa-tenggara",
    [
      [
        "Subak",
        "Tradisi",
        "Subak menghubungkan pengelolaan air, kerja sama petani, dan kehidupan masyarakat Bali.",
        "air mengalir dari satu petak sawah menuju petak lainnya",
        "Bagaimana tokoh membagi air dengan adil saat kebutuhan berbeda?"
      ],
      [
        "Kecak",
        "Seni & Budaya",
        "Kecak membuka tema suara, irama, dan kebersamaan dalam seni pertunjukan.",
        "suara banyak orang merangkai irama dalam lingkaran",
        "Bagaimana satu suara menjadi bagian dari kebersamaan?"
      ],
      [
        "Penglipuran",
        "Tradisi",
        "Penglipuran menjadi inspirasi tentang kampung, ruang bersama, dan perawatan lingkungan.",
        "jalan kampung dan halaman menjadi ruang yang dirawat bersama",
        "Bagaimana kebiasaan sehari-hari membentuk lingkungan yang terjaga?"
      ]
    ]
  ],
  [
    "nusa-tenggara-barat",
    "Nusa Tenggara Barat",
    "52",
    "nusa-tenggara",
    [
      [
        "Tenun Sasak",
        "Seni & Budaya",
        "Tenun Sasak membuka tema keterampilan, kain, dan cerita masyarakat Lombok.",
        "benang dirangkai perlahan di bawah tangan perajin",
        "Bagaimana seorang perajin menghubungkan pekerjaan dengan ingatan keluarganya?"
      ],
      [
        "Rinjani",
        "Alam",
        "Rinjani menjadi inspirasi tentang gunung, air, dan tanggung jawab pengunjung.",
        "langkah pendaki bertemu angin di lereng gunung",
        "Bagaimana perjalanan mengubah cara tokoh memperlakukan alam?"
      ],
      [
        "Tambora",
        "Alam",
        "Bentang Tambora membuka tema jejak perubahan alam dan kehidupan manusia.",
        "bentang gunung menyimpan jejak waktu yang panjang",
        "Bagaimana tokoh membaca perubahan alam melalui cerita tempat tinggalnya?"
      ]
    ]
  ],
  [
    "nusa-tenggara-timur",
    "Nusa Tenggara Timur",
    "53",
    "nusa-tenggara",
    [
      [
        "Tenun Ikat",
        "Seni & Budaya",
        "Tenun ikat di Nusa Tenggara Timur menghadirkan ragam motif dan pengetahuan perajin.",
        "warna dan benang membawa cerita dari banyak pulau",
        "Bagaimana menulis tentang kain sambil menghormati perbedaan komunitas pembuatnya?"
      ],
      [
        "Komodo",
        "Alam",
        "Kawasan Komodo membuka tema satwa, bentang pulau, dan tanggung jawab menjaga habitat.",
        "angin melintasi savana yang bertemu tepian laut",
        "Bagaimana manusia mengamati satwa tanpa mengganggu ruang hidupnya?"
      ],
      [
        "Pasola",
        "Tradisi",
        "Pasola di Sumba menjadi inspirasi tentang tradisi dan pertemuan masyarakat.",
        "padang terbuka dipenuhi gerak dan ingatan warga",
        "Bagaimana sebuah tradisi menghubungkan masyarakat dengan tempat dan musim?"
      ]
    ]
  ],
  [
    "kalimantan-barat",
    "Kalimantan Barat",
    "61",
    "kalimantan",
    [
      [
        "Tembawang",
        "Tradisi",
        "Tembawang mempertemukan kebun hutan, pohon buah, dan pengetahuan masyarakat Dayak.",
        "pohon buah tumbuh bersama ingatan banyak generasi",
        "Bagaimana kebun hutan menjadi ruang kehidupan sekaligus ingatan keluarga?"
      ],
      [
        "Sungai Kapuas",
        "Alam",
        "Sungai Kapuas menginspirasi kisah air, perjalanan, dan kehidupan masyarakat tepian.",
        "perahu kecil mengikuti arus yang terus bercerita",
        "Bagaimana kehidupan tokoh terhubung dengan perubahan sungainya?"
      ],
      [
        "Tenun Ikat Dayak",
        "Seni & Budaya",
        "Tenun ikat Dayak membuka tema keterampilan dan ragam cerita pada kain.",
        "motif lahir dari benang yang ditata dengan sabar",
        "Bagaimana cerita keluarga dapat kamu hadirkan melalui gambaran sebuah kain?"
      ]
    ]
  ],
  [
    "kalimantan-tengah",
    "Kalimantan Tengah",
    "62",
    "kalimantan",
    [
      [
        "Rumah Betang",
        "Seni & Budaya",
        "Rumah betang menjadi inspirasi tentang ruang tinggal dan kehidupan bersama.",
        "rumah panjang menampung percakapan banyak keluarga",
        "Bagaimana tokoh menyeimbangkan kebutuhan sendiri dan kepentingan bersama?"
      ],
      [
        "Hutan Sebangau",
        "Alam",
        "Sebangau membuka tema hutan rawa gambut dan kelestarian habitat.",
        "air, akar, dan gambut menyimpan kehidupan hutan",
        "Mengapa tokoh perlu memahami air ketika ingin menjaga hutan gambut?"
      ],
      [
        "Kerajinan Rotan",
        "Kehidupan Lokal",
        "Kerajinan rotan menghubungkan bahan alam, keterampilan, dan kehidupan perajin.",
        "batang lentur dianyam menjadi benda yang berguna",
        "Bagaimana bahan alam dimanfaatkan sambil menjaga sumbernya?"
      ]
    ]
  ],
  [
    "kalimantan-selatan",
    "Kalimantan Selatan",
    "63",
    "kalimantan",
    [
      [
        "Pasar Terapung",
        "Kehidupan Lokal",
        "Pasar terapung membuka kisah pertemuan, perdagangan, dan kehidupan di atas sungai.",
        "perahu-perahu bertemu membawa hasil kebun",
        "Bagaimana sungai mempertemukan kebutuhan dan kehidupan warga?"
      ],
      [
        "Sasirangan",
        "Seni & Budaya",
        "Sasirangan menjadi inspirasi tentang kain, corak, dan keterampilan masyarakat Banjar.",
        "lipatan kain menunggu warna yang akan meninggalkan jejak",
        "Bagaimana warna dan proses berkarya dapat menjadi bagian cerita?"
      ],
      [
        "Pegunungan Meratus",
        "Alam",
        "Bentang Meratus membuka tema hutan, sumber air, dan kehidupan masyarakat.",
        "bukit berhutan mengalirkan air ke tempat yang jauh",
        "Bagaimana tokoh melihat hubungan hutan di hulu dengan kehidupan di hilir?"
      ]
    ]
  ],
  [
    "kalimantan-timur",
    "Kalimantan Timur",
    "64",
    "kalimantan",
    [
      [
        "Sungai Mahakam",
        "Alam",
        "Mahakam menjadi inspirasi tentang aliran sungai dan ruang hidup masyarakat.",
        "arus menyambungkan kampung dengan cerita di tepian",
        "Bagaimana perubahan sungai memengaruhi keputusan seorang tokoh?"
      ],
      [
        "Manik-manik Dayak",
        "Seni & Budaya",
        "Kerajinan manik-manik membuka tema ketelitian dan ekspresi budaya masyarakat Dayak.",
        "butir-butir kecil menyusun pola yang bermakna",
        "Bagaimana benda kecil dapat menyimpan cerita yang besar?"
      ],
      [
        "Pesut Mahakam",
        "Alam",
        "Pesut Mahakam menjadi inspirasi tentang satwa sungai dan perawatan habitatnya.",
        "permukaan air menyimpan kehidupan yang perlu dijaga",
        "Bagaimana tokoh mengajak orang lain peduli pada penghuni sungai?"
      ]
    ]
  ],
  [
    "kalimantan-utara",
    "Kalimantan Utara",
    "65",
    "kalimantan",
    [
      [
        "Sungai Kayan",
        "Alam",
        "Kayan membuka tema aliran air, hutan, dan kehidupan masyarakat tepian.",
        "air sungai membawa cerita dari hulu yang hijau",
        "Bagaimana menjaga hubungan antara hulu dan hilir sungai?"
      ],
      [
        "Iraw Tengkayu",
        "Tradisi",
        "Iraw Tengkayu menjadi pengantar mengenal tradisi masyarakat Tidung di Tarakan.",
        "pesisir menjadi ruang pertemuan dan ingatan masyarakat",
        "Bagaimana tradisi mempertemukan rasa syukur dan perhatian pada pesisir?"
      ],
      [
        "Mangrove Tarakan",
        "Alam",
        "Mangrove Tarakan menginspirasi cerita tentang habitat dan ruang hijau pesisir.",
        "akar dan pasang menciptakan ruang bagi banyak kehidupan",
        "Apa yang dapat dilakukan warga untuk menjaga mangrove di dekat kotanya?"
      ]
    ]
  ],
  [
    "sulawesi-utara",
    "Sulawesi Utara",
    "71",
    "sulawesi",
    [
      [
        "Bunaken",
        "Alam",
        "Bunaken membuka tema kehidupan laut dan tanggung jawab menjaga terumbu karang.",
        "cahaya laut menyingkap rumah-rumah kecil di antara karang",
        "Bagaimana menikmati laut sambil melindungi penghuninya?"
      ],
      [
        "Kolintang",
        "Seni & Budaya",
        "Kolintang menjadi inspirasi tentang alat musik dan kerja sama para pemain.",
        "bunyi kayu bertemu menjadi irama yang utuh",
        "Bagaimana kerja sama pemain musik dapat menjadi gagasan sebuah cerita?"
      ],
      [
        "Kabasaran",
        "Seni & Budaya",
        "Kabasaran membuka tema gerak, pertunjukan, dan identitas budaya Minahasa.",
        "langkah pertunjukan membawa perhatian seluruh penonton",
        "Bagaimana kamu menggambarkan suasana pertunjukan dengan pilihan kata?"
      ]
    ]
  ],
  [
    "sulawesi-tengah",
    "Sulawesi Tengah",
    "72",
    "sulawesi",
    [
      [
        "Tenun Donggala",
        "Seni & Budaya",
        "Tenun Donggala menjadi inspirasi tentang corak kain dan keterampilan perajin.",
        "benang menyimpan warna dan ketekunan tangan",
        "Bagaimana keterampilan menenun menjadi cerita tentang kesabaran?"
      ],
      [
        "Danau Poso",
        "Alam",
        "Danau Poso membuka tema air, kehidupan tepian, dan perawatan lingkungan.",
        "tepian danau merekam pertemuan air dan kampung",
        "Bagaimana tokoh menjaga danau yang dekat dengan kesehariannya?"
      ],
      [
        "Lembah Bada",
        "Seni & Budaya",
        "Bentang Lembah Bada dan tinggalan megalitiknya menginspirasi tema waktu dan warisan budaya.",
        "batu-batu berdiri ditemani ruang lembah yang luas",
        "Bagaimana menjaga warisan masa lalu dan bentang alamnya?"
      ]
    ]
  ],
  [
    "sulawesi-selatan",
    "Sulawesi Selatan",
    "73",
    "sulawesi",
    [
      [
        "Pinisi",
        "Seni & Budaya",
        "Pembuatan perahu pinisi membuka tema keterampilan maritim dan pewarisan pengetahuan.",
        "kayu disusun menjadi perahu yang menghadap cakrawala",
        "Bagaimana pembuat perahu meneruskan pengetahuan kepada generasi berikutnya?"
      ],
      [
        "Tenun Sengkang",
        "Seni & Budaya",
        "Tenun Sengkang menginspirasi kisah kain dan kehidupan perajin di Wajo.",
        "helaian benang bertemu dalam pekerjaan yang tekun",
        "Bagaimana kehidupan perajin dapat dihadirkan melalui sudut pandang tokoh?"
      ],
      [
        "Karst Maros-Pangkep",
        "Alam",
        "Bentang karst Maros-Pangkep membuka tema batuan, air, dan kelestarian lingkungan.",
        "tebing batu dan lembah menyimpan jejak waktu",
        "Bagaimana manusia memperlakukan bentang alam yang menyimpan banyak cerita?"
      ]
    ]
  ],
  [
    "sulawesi-tenggara",
    "Sulawesi Tenggara",
    "74",
    "sulawesi",
    [
      [
        "Wakatobi",
        "Alam",
        "Wakatobi membuka tema laut, kehidupan pulau, dan kelestarian terumbu.",
        "biru laut mempertemukan pulau dan kehidupan di bawahnya",
        "Bagaimana tokoh menjaga laut yang menjadi sumber penghidupannya?"
      ],
      [
        "Tenun Buton",
        "Seni & Budaya",
        "Tenun Buton menjadi inspirasi tentang kain dan keberlanjutan keterampilan perajin.",
        "pola dan warna lahir dari benang yang dirawat",
        "Bagaimana tradisi berkarya dapat tetap hidup di tengah perubahan?"
      ],
      [
        "Kabhanti",
        "Seni & Budaya",
        "Kabhanti membuka tema tradisi sastra lisan dan pesan yang disampaikan melalui bahasa.",
        "kata-kata bertemu suara dalam ruang kebersamaan",
        "Bagaimana pesan menjaga alam dapat kamu sampaikan melalui karya lisan?"
      ]
    ]
  ],
  [
    "gorontalo",
    "Gorontalo",
    "75",
    "sulawesi",
    [
      [
        "Karawo",
        "Seni & Budaya",
        "Karawo menjadi inspirasi tentang sulaman dan ketelitian perajin Gorontalo.",
        "benang kecil menuntun tangan menyusun pola",
        "Bagaimana ketekunan dapat menjadi kekuatan seorang tokoh?"
      ],
      [
        "Tumbilotohe",
        "Tradisi",
        "Tumbilotohe membuka tema cahaya, kebersamaan, dan kehidupan masyarakat Gorontalo.",
        "cahaya lampu menghubungkan rumah-rumah dengan malam",
        "Bagaimana sebuah perayaan menjadi ruang berbagi dan peduli?"
      ],
      [
        "Danau Limboto",
        "Alam",
        "Danau Limboto mengajakmu menulis tentang air dan perubahan lingkungan.",
        "tepian danau menyimpan ingatan tentang air yang berubah",
        "Bagaimana tokoh menanggapi perubahan alam yang ia saksikan?"
      ]
    ]
  ],
  [
    "sulawesi-barat",
    "Sulawesi Barat",
    "76",
    "sulawesi",
    [
      [
        "Sandeq",
        "Seni & Budaya",
        "Perahu sandeq menghubungkan tradisi bahari Mandar dengan keterampilan dan pengetahuan laut.",
        "layar putih menangkap angin di atas lautan",
        "Bagaimana pelaut membaca alam dalam sebuah perjalanan?"
      ],
      [
        "Tenun Mandar",
        "Seni & Budaya",
        "Tenun Mandar menjadi inspirasi tentang kain dan kehidupan para perajin.",
        "gerak tangan menghubungkan benang dengan ingatan",
        "Bagaimana tokoh memaknai keterampilan yang diwariskan keluarganya?"
      ],
      [
        "Mangrove Pesisir Mandar",
        "Alam",
        "Mangrove pesisir membuka tema hubungan antara daratan, laut, dan kehidupan kampung.",
        "akar merapatkan tepi daratan saat air pasang datang",
        "Bagaimana warga menjaga benteng alami pesisirnya?"
      ]
    ]
  ],
  [
    "maluku",
    "Maluku",
    "81",
    "maluku",
    [
      [
        "Sasi",
        "Tradisi",
        "Sasi di sejumlah komunitas mengatur waktu pemanfaatan sumber daya alam agar dapat pulih.",
        "laut diberi waktu untuk menumbuhkan kehidupan kembali",
        "Bagaimana tokoh belajar menunda keinginan demi kelestarian bersama?"
      ],
      [
        "Pela Gandong",
        "Tradisi",
        "Pela gandong membuka tema persaudaraan dan hubungan antarmasyarakat di Maluku.",
        "tangan yang berbeda bertemu dalam semangat persaudaraan",
        "Bagaimana persaudaraan menjadi kekuatan menghadapi persoalan bersama?"
      ],
      [
        "Rempah Banda",
        "Kehidupan Lokal",
        "Kepulauan Banda membuka kisah pala, sejarah perjumpaan, dan kehidupan pulau.",
        "aroma pala membawa ingatan tentang pulau dan perjalanan",
        "Bagaimana sebuah tanaman menghubungkan tempat, manusia, dan ingatan?"
      ]
    ]
  ],
  [
    "maluku-utara",
    "Maluku Utara",
    "82",
    "maluku",
    [
      [
        "Rempah Ternate-Tidore",
        "Kehidupan Lokal",
        "Ternate dan Tidore menjadi inspirasi tentang rempah serta hubungan manusia dengan pulau.",
        "aroma cengkih menyapa angin di lereng pulau",
        "Bagaimana tumbuhan dapat menjadi penggerak cerita sebuah tempat?"
      ],
      [
        "Cakalele",
        "Seni & Budaya",
        "Cakalele membuka tema gerak pertunjukan dan ekspresi budaya di kawasan Maluku.",
        "irama dan gerak mempertemukan pemain dengan penonton",
        "Bagaimana pilihan kata dapat menghadirkan semangat sebuah pertunjukan?"
      ],
      [
        "Lanskap Halmahera",
        "Alam",
        "Bentang Halmahera menginspirasi hubungan hutan, pesisir, dan kehidupan masyarakat.",
        "hijau hutan bertemu biru pesisir pulau",
        "Bagaimana tokoh melihat hubungan antara daratan dan laut?"
      ]
    ]
  ],
  [
    "papua",
    "Papua",
    "91-A",
    "papua",
    [
      [
        "Danau Sentani",
        "Alam",
        "Danau Sentani menginspirasi cerita tentang air dan kehidupan masyarakat di sekitarnya.",
        "rumah dan perahu bercermin di permukaan danau",
        "Bagaimana tokoh memaknai danau sebagai bagian dari rumahnya?"
      ],
      [
        "Isolo Sentani",
        "Tradisi",
        "Isolo menjadi pengantar untuk mengenal ekspresi budaya masyarakat di kawasan Sentani.",
        "perahu dan suara berkumpul di atas air danau",
        "Bagaimana pertemuan budaya dan alam dapat menjadi sebuah cerita?"
      ],
      [
        "Sagu",
        "Kehidupan Lokal",
        "Sagu membuka tema pangan dan pengetahuan masyarakat yang berhubungan dengan bentang alam.",
        "rumpun sagu menyimpan harapan tentang pangan dan kehidupan",
        "Bagaimana mengenal sumber pangan dapat menumbuhkan kepedulian pada lingkungan?"
      ]
    ]
  ],
  [
    "papua-barat",
    "Papua Barat",
    "92-A",
    "papua",
    [
      [
        "Pegunungan Arfak",
        "Alam",
        "Pegunungan Arfak menjadi inspirasi tentang hutan dan keanekaragaman kehidupan.",
        "kabut bergerak di antara tajuk hutan pegunungan",
        "Bagaimana tokoh belajar mengamati alam tanpa mengganggunya?"
      ],
      [
        "Rumah Kaki Seribu",
        "Seni & Budaya",
        "Rumah tradisional masyarakat Arfak membuka tema arsitektur dan pengetahuan lokal.",
        "tiang-tiang rumah menopang ingatan sebuah keluarga",
        "Bagaimana bentuk rumah berhubungan dengan lingkungan dan kehidupan penghuninya?"
      ],
      [
        "Mangrove Teluk Bintuni",
        "Alam",
        "Teluk Bintuni menginspirasi kisah ekosistem mangrove dan kehidupan pesisir.",
        "akar mangrove bertaut di antara lumpur dan air pasang",
        "Bagaimana menjaga pesisir yang dihuni banyak makhluk hidup?"
      ]
    ]
  ],
  [
    "papua-barat-daya",
    "Papua Barat Daya",
    "92-B",
    "papua",
    [
      [
        "Raja Ampat",
        "Alam",
        "Bentang Raja Ampat membuka tema laut, kepulauan, dan kelestarian habitat.",
        "pulau-pulau hijau tumbuh di antara hamparan biru",
        "Bagaimana menikmati keindahan alam sambil ikut menjaganya?"
      ],
      [
        "Hutan Waigeo",
        "Alam",
        "Hutan Waigeo menginspirasi cerita tentang ruang hidup satwa dan pepohonan.",
        "suara hutan mengisi ruang di bawah tajuk pohon",
        "Bagaimana tokoh mengajak orang lain menghargai penghuni hutan?"
      ],
      [
        "Kehidupan Pesisir Sorong",
        "Kehidupan Lokal",
        "Pesisir Sorong membuka tema pertemuan kota, laut, dan kehidupan masyarakat.",
        "perahu pulang saat cahaya senja menyentuh pesisir",
        "Bagaimana menjaga hubungan antara kehidupan kota dan laut di dekatnya?"
      ]
    ]
  ],
  [
    "papua-tengah",
    "Papua Tengah",
    "91-D",
    "papua",
    [
      [
        "Danau Paniai",
        "Alam",
        "Danau Paniai menginspirasi kisah air dan hubungan masyarakat dengan bentang pegunungan.",
        "danau menyimpan bayangan bukit dan langit pagi",
        "Bagaimana tokoh menggambarkan arti danau bagi kehidupannya?"
      ],
      [
        "Budaya Kamoro",
        "Seni & Budaya",
        "Budaya Kamoro menjadi pengantar untuk mengenal ekspresi seni dengan menghormati keragaman masyarakatnya.",
        "tangan perajin menghubungkan bahan dengan kisah yang dirawat",
        "Bagaimana menulis tentang karya budaya tanpa melepaskannya dari masyarakat pembuatnya?"
      ],
      [
        "Pesisir Mimika",
        "Alam",
        "Pesisir Mimika membuka tema rawa, muara, dan kehidupan masyarakat.",
        "aliran sungai bertemu laut di antara tumbuhan pesisir",
        "Bagaimana perubahan di muara memengaruhi kehidupan tokoh?"
      ]
    ]
  ],
  [
    "papua-pegunungan",
    "Papua Pegunungan",
    "91-B",
    "papua",
    [
      [
        "Lembah Baliem",
        "Alam",
        "Bentang Lembah Baliem membuka tema pegunungan dan kehidupan masyarakat lembah.",
        "pagi menyusuri lembah di antara barisan pegunungan",
        "Bagaimana bentang alam memengaruhi pengalaman dan pilihan tokoh?"
      ],
      [
        "Noken",
        "Seni & Budaya",
        "Noken menjadi inspirasi tentang keterampilan, bahan, dan pengetahuan masyarakat Papua.",
        "serat bertemu tangan menjadi benda yang menemani keseharian",
        "Bagaimana sebuah benda sehari-hari menyimpan pengetahuan dan ingatan?"
      ],
      [
        "Kebun Ubi",
        "Kehidupan Lokal",
        "Kebun ubi membuka tema pangan dan hubungan masyarakat dengan tanah di dataran tinggi.",
        "tanah kebun menyimpan kerja dan harapan keluarga",
        "Bagaimana tokoh memaknai kegiatan merawat tanah dan pangan?"
      ]
    ]
  ],
  [
    "papua-selatan",
    "Papua Selatan",
    "91-C",
    "papua",
    [
      [
        "Ukiran Asmat",
        "Seni & Budaya",
        "Ukiran Asmat menginspirasi tema seni dan ingatan masyarakat dengan menghormati makna budayanya.",
        "kayu bertemu tangan perajin yang menyimpan cerita",
        "Bagaimana mengapresiasi sebuah karya sambil menghormati masyarakat penciptanya?"
      ],
      [
        "Wasur",
        "Alam",
        "Bentang Wasur membuka tema lahan basah dan keanekaragaman kehidupan.",
        "air dan hamparan terbuka menjadi tempat singgah banyak kehidupan",
        "Bagaimana tokoh menjaga ruang hidup yang dihuni banyak makhluk?"
      ],
      [
        "Lanskap Boven Digoel",
        "Alam",
        "Bentang Boven Digoel menjadi inspirasi tentang hutan, sungai, dan kehidupan masyarakat.",
        "aliran sungai menyusuri hutan yang menyimpan banyak kisah",
        "Bagaimana tokoh melihat hutan sebagai bagian dari rumah dan masa depannya?"
      ]
    ]
  ]
] as const;
export const slugify = (text:string) => text.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
export const provinces:Province[] = rows.map(([id,name,shapeId,regionId,themes])=>({id,name,shapeId,regionId,themes:themes.map(([title,category,description,imagery,question])=>({id:slugify(title),title,category,description,imagery,question}))}));
const genreIds:Genre[]=['puisi','prosa','drama'];
const names={puisi:'Puisi',prosa:'Prosa',drama:'Drama'};
const catalog = new Map(provinces.flatMap(province=>province.themes.flatMap(theme=>genreIds.map(genre=>[province.id+'-'+theme.id+'-'+genre,{province,theme,genre}] as const))));
export const thematicLessonIds = [...catalog.keys()];
export function thematicLessonId(province:Province,theme:LocalTheme,genre:Genre){return province.id+'-'+theme.id+'-'+genre}
export function getThematicLesson(id:string) {
 const selected=catalog.get(id);
 if(!selected)return null;
 const {province,theme,genre:kind}=selected;
 const poem='Di '+province.name+', pagi membuka cerita,\n'+theme.imagery+'.\n'+theme.title+' mengajak kita mendengar,\njejak kehidupan yang patut dijaga.\n\nBukan sekadar indah untuk dipandang,\nada tangan dan ingatan yang saling menopang.\nKujaga tanah, air, dan cerita,\nagar esok masih punya makna.';
 const story='Nara meletakkan foto '+theme.title+' di atas meja kelas. Foto itu mengingatkannya pada '+province.name+'. Ia menulis satu kalimat di bawahnya: “'+theme.description+'”\n\nPada tugas kali ini, Nara tidak ingin hanya menyebut nama tempat atau budaya. Ia ingin menemukan hubungan antara kehidupan manusia dan lingkungannya. Dalam catatannya, ia membayangkan '+theme.imagery+'.\n\n“Keindahan bukan hanya untuk dilihat,” kata Bima saat membaca draf itu. “Apa yang dapat kita rawat?” Nara terdiam, lalu menambahkan sebuah pertanyaan: '+theme.question+'\n\nMereka sepakat mengembangkan cerita itu dengan pengamatan dan rujukan yang lebih dekat pada masyarakat setempat. Nara menutup bukunya dengan satu tekad: kata-kata yang ia tulis harus menumbuhkan perhatian, bukan sekadar kekaguman.';
 const drama='Tokoh: Nara, Bima, dan Guru\nLatar: ruang belajar; foto '+theme.title+' dari '+province.name+' dipajang di depan kelas.\n\nNara: Aku ingin menulis tentang '+theme.title+'.\nBima: Apa yang membuatmu tertarik?\nNara: '+theme.description+' Aku membayangkan '+theme.imagery+'.\n\n(Guru mendekati foto dan memberi waktu keduanya mengamati.)\nGuru: Karya yang baik dimulai dari perhatian. Apa pertanyaan yang ingin kalian bawa?\nBima: '+theme.question+'\nNara: Kita juga perlu mendengar cerita masyarakatnya, bukan menambahkan makna sesuka kita.\nGuru: Benar. Hubungkan pengamatan dengan kepedulian pada manusia dan alam.\n\n(Nara membuka buku catatan.)\nBima: Mari mulai dari satu hal yang bisa kita rawat.\nNara: Dan satu cerita yang bisa membuat orang lain ikut peduli.\n\n(Keduanya mulai menulis. Cahaya pagi memenuhi ruang belajar.)';
 const region:Region={id:province.regionId,name:province.name,title:theme.title,ecology:theme.description,wisdom:theme.question,lat:0,lng:0,x:0,y:0,poem,story};
 return {id,province,theme,region,genre:{id:kind,name:names[kind],description:theme.description,subtitle:'Sastra dari '+province.name},title:names[kind]+' tentang '+theme.title,text:kind==='puisi'?poem:kind==='prosa'?story:drama,writingPrompt:'Buatlah '+names[kind].toLowerCase()+' bertema '+theme.title+' dari '+province.name+'. '+theme.question+' Hadirkan gambaran indrawi dan pesan kepedulian pada manusia, budaya, atau lingkungan.'};
}
