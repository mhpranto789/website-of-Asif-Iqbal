export type GalleryTheme = 'corporate' | 'academic' | 'community';

export interface ProgramPhotoItem {
  id: string;
  fileName: string;
  subFolderId?: string;
}

export interface ProgramSubFolder {
  id: string;
  driveFolderId: string;
  titleEn: string;
  titleBn: string;
  count: number;
}

export interface ProgramFolder {
  id: string;
  driveFolderId: string;
  titleEn: string;
  titleBn: string;
  theme: GalleryTheme;
  locationEn: string;
  locationBn: string;
  descEn: string;
  descBn: string;
  coverPhotoId: string;
  subFolders?: ProgramSubFolder[];
  photos: ProgramPhotoItem[];
}

export interface CoverflowSlide {
  photoId: string;
  folderId: string;
  titleEn: string;
  titleBn: string;
  subtitleEn: string;
  subtitleBn: string;
  theme: GalleryTheme;
}

/**
 * Returns a fast, responsive CDN image rendition URL for a photo ID.
 */
export function getDrivePhotoUrl(fileId: string, width: 480 | 640 | 1000 | 1200 | 1800 = 1000): string {
  return `https://lh3.googleusercontent.com/d/${fileId}=w${width}`;
}

export const programFolders: ProgramFolder[] = [
  {
    "id": "achieve-consulting",
    "driveFolderId": "1RZOewnIKWJEnSJKEojGrhqORmQqs1ugV",
    "titleEn": "Achieve Consulting",
    "titleBn": "অ্যাচিভ কনসাল্টিং",
    "theme": "corporate",
    "locationEn": "Executive Transformation & Kickoff Workshops",
    "locationBn": "প্রাতিষ্ঠানিক রূপান্তর ও কিকঅফ কর্মশালা",
    "descEn": "Strategic transformation kickoffs and leadership alignment sessions led by Achieve Consulting, organized into LHB Kickoff and RBBS Kickoff cohorts.",
    "descBn": "অ্যাচিভ কনসাল্টিংয়ের নেতৃত্বে এলএইচবি ও আরবিবিএস কিকঅফসহ করপোরেট রূপান্তর ও নেতৃত্ব বিকাশের কর্মশালা।",
    "coverPhotoId": "1dYNlSFqoccljSceywEFUn3_BlZM1JIXN",
    "subFolders": [
      {
        "id": "lhb-kickoff",
        "driveFolderId": "1dOCSVGOF1tYhX0OqLtBX53XCKNUSh1yd",
        "titleEn": "LHB Kickoff",
        "titleBn": "এলএইচবি কিকঅফ",
        "count": 43
      },
      {
        "id": "rbbs-kickoff",
        "driveFolderId": "1XaPa5pBLsrDX3yOpZvdO8511RfIuW0DR",
        "titleEn": "RBBS Kickoff",
        "titleBn": "আরবিবিএস কিকঅফ",
        "count": 7
      }
    ],
    "photos": [
      {
        "id": "18fo6QbzFnjXpZptZmBSU6W_mjIB_3OfN",
        "fileName": "20260825_103635.jpg",
        "subFolderId": "lhb-kickoff"
      },
      {
        "id": "12EgZcZnRMrH7WNptue7_xa7tV3vt1Kqr",
        "fileName": "20260825_103650.jpg",
        "subFolderId": "lhb-kickoff"
      },
      {
        "id": "1U3g2athYpIKrK-_ENTVaY_rmbDUeUw_f",
        "fileName": "20260825_103817.jpg",
        "subFolderId": "lhb-kickoff"
      },
      {
        "id": "1HVhBPxpGhDN-LF3yp97bw7etf_0E_nXD",
        "fileName": "20260825_103903.jpg",
        "subFolderId": "lhb-kickoff"
      },
      {
        "id": "1O0P2HH8GqHq4Y5JnK-qMYjXuV0S84y5C",
        "fileName": "20260825_103921.jpg",
        "subFolderId": "lhb-kickoff"
      },
      {
        "id": "1dk2MqDOglCRVAcelUK756wpe2i3CvYxN",
        "fileName": "20260825_104216.jpg",
        "subFolderId": "lhb-kickoff"
      },
      {
        "id": "16kNSVXCr3XV-VSFOQwhlPWn1W4g2Iehp",
        "fileName": "20260825_104351.jpg",
        "subFolderId": "lhb-kickoff"
      },
      {
        "id": "16toLGSEdD5mZRPl7j3ELLeOPPzi-lxXd",
        "fileName": "20260825_104400.jpg",
        "subFolderId": "lhb-kickoff"
      },
      {
        "id": "1WTJkYbpTr3z9BidQ39Z-7eIeLGFRpDGx",
        "fileName": "20260825_105213.jpg",
        "subFolderId": "lhb-kickoff"
      },
      {
        "id": "1ghjfuBD61a4Z1h2TzfCvEmlbwk8dAX5_",
        "fileName": "20260825_105231.jpg",
        "subFolderId": "lhb-kickoff"
      },
      {
        "id": "1iqq_qXPmO-da8yDuUJ18CDsHFaDFBmwM",
        "fileName": "20260825_105234.jpg",
        "subFolderId": "lhb-kickoff"
      },
      {
        "id": "1nQENwd7uQGC0N0KklxV-tU4Oetydk9TK",
        "fileName": "20260825_105306.jpg",
        "subFolderId": "lhb-kickoff"
      },
      {
        "id": "10VuKvL5Pf7N_x57Cnk3bUuPGdpT2dZl8",
        "fileName": "20260825_105313.jpg",
        "subFolderId": "lhb-kickoff"
      },
      {
        "id": "1s1YOc3pHwFIjpmI_GeicJQVE5XpcSRAo",
        "fileName": "20260825_105319.jpg",
        "subFolderId": "lhb-kickoff"
      },
      {
        "id": "1AMMfhxIvf4Fasw5IOY4w-VNSUskTvsBV",
        "fileName": "20260825_105409.jpg",
        "subFolderId": "lhb-kickoff"
      },
      {
        "id": "1eQAN-vfXVcStx31oy8SP0kTWOBlT3zmU",
        "fileName": "20260825_105457.jpg",
        "subFolderId": "lhb-kickoff"
      },
      {
        "id": "1fTcnXLVOye0xNZytcqZPJVD1fCfdjt7K",
        "fileName": "20260825_105510.jpg",
        "subFolderId": "lhb-kickoff"
      },
      {
        "id": "1KMFwfuZeGHPpXEQvP6Ol8XDavjqp8naB",
        "fileName": "20260825_105513.jpg",
        "subFolderId": "lhb-kickoff"
      },
      {
        "id": "1_VAjEzCDrSOga_jWYCLggU0KrL-29MOk",
        "fileName": "IMG-20260825-WA0094.jpg",
        "subFolderId": "lhb-kickoff"
      },
      {
        "id": "1IgD5PfknPjsozcjxpHSqhr1vXvlTb_7Y",
        "fileName": "IMG-20260825-WA0140.jpg",
        "subFolderId": "lhb-kickoff"
      },
      {
        "id": "1rnBrDTY4gZwlLxMUmD8RFQ7M6m5lex7I",
        "fileName": "IMG-20260825-WA0163.jpg",
        "subFolderId": "lhb-kickoff"
      },
      {
        "id": "1iMkS3_JMKWagIKmWnLqwMRjLtoOyUvlU",
        "fileName": "IMG-20260825-WA0175.jpg",
        "subFolderId": "lhb-kickoff"
      },
      {
        "id": "1WhgHLbKaXqK6_Q_gHRh6fiPkqklkq4Rm",
        "fileName": "IMG-20260825-WA0177.jpg",
        "subFolderId": "lhb-kickoff"
      },
      {
        "id": "1dYNlSFqoccljSceywEFUn3_BlZM1JIXN",
        "fileName": "IMG-20260825-WA0179.jpg",
        "subFolderId": "lhb-kickoff"
      },
      {
        "id": "1znOQIP31zShLeTzQHnAY375mBnORnPLd",
        "fileName": "IMG-20260825-WA0205.jpg",
        "subFolderId": "lhb-kickoff"
      },
      {
        "id": "1E9scxrWwvohpWpsGT6XWmc0_adZQIrXy",
        "fileName": "IMG-20260825-WA0206.jpg",
        "subFolderId": "lhb-kickoff"
      },
      {
        "id": "1YA1KFmIiwrbTl1EDbpFismPyoYmtvYap",
        "fileName": "IMG-20260825-WA0211.jpg",
        "subFolderId": "lhb-kickoff"
      },
      {
        "id": "13S2cTUWTR6qv9iTs8SBDrpzL2sVFBQ3I",
        "fileName": "IMG-20260825-WA0218.jpg",
        "subFolderId": "lhb-kickoff"
      },
      {
        "id": "1HPammUWuXPl35nJL_GK2LBza3zFfy_2y",
        "fileName": "IMG-20260825-WA0227.jpg",
        "subFolderId": "lhb-kickoff"
      },
      {
        "id": "1rgw6O81zjbqJ0-y4CSFbBojY_I_tn9YH",
        "fileName": "IMG-20260825-WA0243.jpg",
        "subFolderId": "lhb-kickoff"
      },
      {
        "id": "1nhXmcgwjeIRVbZXryi2sRNSikX21IyAB",
        "fileName": "IMG-20260825-WA0250.jpg",
        "subFolderId": "lhb-kickoff"
      },
      {
        "id": "1Y8B5S9PCy1s-hkCcEnNFy6z2aeZbUSyz",
        "fileName": "IMG-20260825-WA0263.jpg",
        "subFolderId": "lhb-kickoff"
      },
      {
        "id": "17MS6Cz7oBX4CDvKJ_YfLjj5lba732vj0",
        "fileName": "IMG-20260825-WA0268.jpg",
        "subFolderId": "lhb-kickoff"
      },
      {
        "id": "1Z7JfGxPz2X97NCHA6j5at04v7j7Xv7um",
        "fileName": "IMG-20260825-WA0284.jpg",
        "subFolderId": "lhb-kickoff"
      },
      {
        "id": "1RicVoZmK0RnaT3DR3NrRB-Tu2cCi97A7",
        "fileName": "IMG-20260825-WA0286.jpg",
        "subFolderId": "lhb-kickoff"
      },
      {
        "id": "1uONiGPmy6dwFgk0haxUQKLJKRCMaBx77",
        "fileName": "IMG-20260825-WA0311.jpg",
        "subFolderId": "lhb-kickoff"
      },
      {
        "id": "1-NRuV6MHahBnMz9KPi-TvFsUs5VR3JJN",
        "fileName": "IMG-20260825-WA0330.jpg",
        "subFolderId": "lhb-kickoff"
      },
      {
        "id": "1GMKTlng3OeF1q8aTfRgsUIOIEE5R447N",
        "fileName": "IMG-20260825-WA0333.jpg",
        "subFolderId": "lhb-kickoff"
      },
      {
        "id": "1t8AkxaZ4tSQVF7msk7gkNHD5r3GpnwA_",
        "fileName": "IMG-20260825-WA0335.jpg",
        "subFolderId": "lhb-kickoff"
      },
      {
        "id": "1g5-ZnVn2qSyO9iEQpqhxHh9zlEo1XCyB",
        "fileName": "IMG-20260825-WA0336.jpg",
        "subFolderId": "lhb-kickoff"
      },
      {
        "id": "1UPn-xo7GMgtI6UM7IQ3eOkJ54G-yNKcp",
        "fileName": "IMG-20260825-WA0340.jpg",
        "subFolderId": "lhb-kickoff"
      },
      {
        "id": "1mCvo53J_vLb3t2k2RblCp-I3PzSTal2e",
        "fileName": "IMG-20260825-WA0342.jpg",
        "subFolderId": "lhb-kickoff"
      },
      {
        "id": "1thY5RkisifOYgwd5dhdf1Z6fG_i06fIt",
        "fileName": "Untitled-1-1.jpg",
        "subFolderId": "lhb-kickoff"
      },
      {
        "id": "1ZrgPW0yBAvQ_noNtFVufSDdCz9iPKcpD",
        "fileName": "FB_IMG_1797160321493.jpg",
        "subFolderId": "rbbs-kickoff"
      },
      {
        "id": "1bl3jbqdWfE_pgyuC8_Ly2dKLqoBBFXnp",
        "fileName": "FB_IMG_1797160323935.jpg",
        "subFolderId": "rbbs-kickoff"
      },
      {
        "id": "1mueR7f-cfyrX5d_58SD251xEvvZ8vhlb",
        "fileName": "FB_IMG_1797160328357.jpg",
        "subFolderId": "rbbs-kickoff"
      },
      {
        "id": "1vXxeyRQy1LudlqdhjLeIC7jlngBW9-wB",
        "fileName": "FB_IMG_1797160330001.jpg",
        "subFolderId": "rbbs-kickoff"
      },
      {
        "id": "1Np1IZPGCwjxjzLoxDynt8ip9B39d5oJa",
        "fileName": "FB_IMG_1797160333683.jpg",
        "subFolderId": "rbbs-kickoff"
      },
      {
        "id": "1vvVNd1Bchn48GHQ-vEuBNCq-epjbkSOo",
        "fileName": "FB_IMG_1797160335834.jpg",
        "subFolderId": "rbbs-kickoff"
      },
      {
        "id": "1JbAxy2GNg5QvAEEwng9xYgYCzKybgfzL",
        "fileName": "FB_IMG_1797160339206.jpg",
        "subFolderId": "rbbs-kickoff"
      }
    ]
  },
  {
    "id": "admission-fair-session",
    "driveFolderId": "19OInoMMsMycPHx4xpUg6gb0WEXnrIx2i",
    "titleEn": "Admission Fair Session",
    "titleBn": "অ্যাডমিশন ফেয়ার সেশন",
    "theme": "academic",
    "locationEn": "Higher Education & Career Guidance Forum",
    "locationBn": "উচ্চশিক্ষা ও ক্যারিয়ার দিকনির্দেশনা সেশন",
    "descEn": "Interactive mentoring sessions guiding prospective university students on purposeful academic choices and future-ready skills.",
    "descBn": "বিশ্ববিদ্যালয়ে ভর্তিচ্ছু শিক্ষার্থীদের লক্ষ্য নির্ধারণ ও ভবিষ্যৎ দক্ষতা অর্জনে দিকনির্দেশনামূলক সেশন।",
    "coverPhotoId": "1UdJKadP4bxkpM6ZZ0sTmZ27CpufoQbv6",
    "photos": [
      {
        "id": "1UdJKadP4bxkpM6ZZ0sTmZ27CpufoQbv6",
        "fileName": "FB_IMG_1797155252749.jpg"
      },
      {
        "id": "100K3HhsdOPGRR23i9bFiT4f8W8DhX53B",
        "fileName": "FB_IMG_1797155254233.jpg"
      },
      {
        "id": "1kfc2Wu5pCd3FbTOSnE1LzE09Hu29ZA6F",
        "fileName": "FB_IMG_1797155257403.jpg"
      },
      {
        "id": "1SPU-E5vgSfbgDtRKszY1lj9nJ-AuWmab",
        "fileName": "FB_IMG_1797155258978.jpg"
      },
      {
        "id": "1oIkgvJQqpI_g-2iAHqCCqhLm-dPkKoq1",
        "fileName": "FB_IMG_1797155261376.jpg"
      },
      {
        "id": "1B_-uNOh0kcspjCyuh5v2WjfMH4AriO2Y",
        "fileName": "FB_IMG_1797155264306.jpg"
      },
      {
        "id": "1h_epQb2W37Lvmdi57AX4lXeo2w7PHc9H",
        "fileName": "FB_IMG_1797155268727.jpg"
      },
      {
        "id": "1pR995CQjasHoyuFYln9-FbMPzhWjcJsH",
        "fileName": "FB_IMG_1797155272020.jpg"
      },
      {
        "id": "1E2cbu2A331m6TtIwRSZzge4UNAemSRu_",
        "fileName": "FB_IMG_1797155274610.jpg"
      },
      {
        "id": "1jKg18nNkleUT2oISQ9OUS1CklqvYCg0j",
        "fileName": "FB_IMG_1797155277619.jpg"
      },
      {
        "id": "1alHUBGH2_kBrSfUC5mKq8Skk5jSdagB8",
        "fileName": "FB_IMG_1797155282695.jpg"
      },
      {
        "id": "1z-DE5iSEwF0F9rMDBMBM081b8WnkBKFn",
        "fileName": "FB_IMG_1797155285373.jpg"
      },
      {
        "id": "11KWSrToS3jTQgAvL8ud0O9_vnbx7KlvY",
        "fileName": "FB_IMG_1797155287753.jpg"
      }
    ]
  },
  {
    "id": "as-sunnah-foundation",
    "driveFolderId": "1O08mVaKy_WVh3_F-5EuwqU0s52vNu4s9",
    "titleEn": "As Sunnah Foundation",
    "titleBn": "আস-সুন্নাহ ফাউন্ডেশন",
    "theme": "community",
    "locationEn": "Values, Philanthropy & Social Service Dialogue",
    "locationBn": "মূল্যবোধ ও সামাজিক কল্যাণমূলক আয়োজন",
    "descEn": "Engagements at As Sunnah Foundation exploring ethical leadership, community upliftment, and youth skill empowerment.",
    "descBn": "নৈতিক নেতৃত্ব, সামাজিক দায়বদ্ধতা এবং তরুণদের দক্ষতা উন্নয়নে আস-সুন্নাহ ফাউন্ডেশনের আয়োজনে অংশগ্রহণ।",
    "coverPhotoId": "15_VPnsKenv3Zs5qo-qt2fPVsGvKebpWP",
    "photos": [
      {
        "id": "1mfNqWGbcJ6lZxzwkezuvBV1siWMycmXh",
        "fileName": "FB_IMG_1797161114977.jpg"
      },
      {
        "id": "15_VPnsKenv3Zs5qo-qt2fPVsGvKebpWP",
        "fileName": "FB_IMG_1797161118121.jpg"
      },
      {
        "id": "1M8W_Bfg-g24qiCTaJK8MLWXW3jiwwMc5",
        "fileName": "FB_IMG_1797161119309.jpg"
      },
      {
        "id": "1ol_WE_-TjONgwE0ZHXmX-OgdNkTjJR-1",
        "fileName": "FB_IMG_1797161122414.jpg"
      },
      {
        "id": "1hurX3sjc7rN_25y0BWhj_QCzIO3nKZvP",
        "fileName": "FB_IMG_1797161123492.jpg"
      }
    ]
  },
  {
    "id": "aust-career-day",
    "driveFolderId": "1VjeC3DnzBZHUur9TcDE6tzxIDj7Rvy5w",
    "titleEn": "AUST - Career Day",
    "titleBn": "আহছানউল্লাহ বিশ্ববিদ্যালয় — ক্যারিয়ার ডে",
    "theme": "academic",
    "locationEn": "Ahsanullah University of Science & Technology",
    "locationBn": "আহছানউল্লাহ বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয়",
    "descEn": "Career Day keynote and Q&A dialogue with engineering and business undergraduates on navigating the transition from campus to leadership.",
    "descBn": "বিশ্ববিদ্যালয় থেকে কর্মজীবনে উত্তরণ ও দীর্ঘমেয়াদি নেতৃত্ব গঠনের কৌশল নিয়ে শিক্ষার্থীদের সাথে ক্যারিয়ার ডে সংলাপ।",
    "coverPhotoId": "1Gm9CZgfwtcvfamOEAYJWIwoCtguv_n0J",
    "photos": [
      {
        "id": "11psPtEIA_F_3FeQ6Upeh9nvrdjkejbsP",
        "fileName": "FB_IMG_1797161990362.jpg"
      },
      {
        "id": "1Gm9CZgfwtcvfamOEAYJWIwoCtguv_n0J",
        "fileName": "FB_IMG_1797161993265.jpg"
      },
      {
        "id": "1uhSWADp-bG2a6Z8QoDCBlrnlz3w1fJh_",
        "fileName": "FB_IMG_1797161997690.jpg"
      },
      {
        "id": "1isj-gRmRCs6jAszHDNt5cgqdeJtIHhUJ",
        "fileName": "FB_IMG_1797162004903.jpg"
      },
      {
        "id": "1MGsTemHOV_DzjiN_s5n9qaQldpUnX8yl",
        "fileName": "FB_IMG_1797162008160.jpg"
      },
      {
        "id": "1P8FWtXxwQk7jFOwv8r1B6jB4_XpzqViM",
        "fileName": "FB_IMG_1797162020748.jpg"
      },
      {
        "id": "1Bmtskc3agpEZVuM_mnvGVhNokl16N9FZ",
        "fileName": "FB_IMG_1797162021142.jpg"
      },
      {
        "id": "1ixPuHxBgMK3zUW7CmBbTGcIrXPfuMzom",
        "fileName": "FB_IMG_1797162024724.jpg"
      },
      {
        "id": "19JeH6_tu07hvKWH4tQyUYb8Rdxh2btMZ",
        "fileName": "FB_IMG_1797162029361.jpg"
      },
      {
        "id": "1fIKY_4CvoNK94TzHkHgypkiIEOm2qSVh",
        "fileName": "FB_IMG_1797162032324.jpg"
      },
      {
        "id": "106fJ6k804KtFMwLhc8KhCs3wNG6ZCYzJ",
        "fileName": "FB_IMG_1797162034862.jpg"
      }
    ]
  },
  {
    "id": "drishti-debate-program",
    "driveFolderId": "1GdNLUfTPmQAZTIfEfvrWmHnO0JxOKpjN",
    "titleEn": "Drishti Debate Program",
    "titleBn": "দৃষ্টি বিতর্ক ও মেধা চর্চা অনুষ্ঠান",
    "theme": "community",
    "locationEn": "Drishti Chattogram · Youth Debate & Ideas",
    "locationBn": "দৃষ্টি চট্টগ্রাম · তারুণ্য ও যুক্তিচর্চা",
    "descEn": "Judging, mentoring, and celebrating critical reasoning alongside Drishti Chattogram’s vibrant youth debate community.",
    "descBn": "দৃষ্টি চট্টগ্রামের বিতর্ক ও মেধাচর্চার আসরে বিচারক ও মেন্টর হিসেবে তরুণদের সাথে ভাবনার আদান-প্রদান।",
    "coverPhotoId": "1fOSsu1mHgS5gNz_dGgK6kD4_XyLf3vLs",
    "photos": [
      {
        "id": "1fOSsu1mHgS5gNz_dGgK6kD4_XyLf3vLs",
        "fileName": "FB_IMG_1797155749015.jpg"
      },
      {
        "id": "1qIGVNNFPpP5SDdvupUuXIdUCRV5Gdlhh",
        "fileName": "FB_IMG_1797155751314.jpg"
      },
      {
        "id": "11hu1P2RopPaMC800F9KN-kNMhcykg5W4",
        "fileName": "FB_IMG_1797155753665.jpg"
      }
    ]
  },
  {
    "id": "du-skill-jobs-seminar",
    "driveFolderId": "1LfezG7k-kONDqDj11ZAr_fQU54CDlsyF",
    "titleEn": "DU - Skill Jobs Seminar",
    "titleBn": "ঢাকা বিশ্ববিদ্যালয় — স্কিল ও ক্যারিয়ার সেমিনার",
    "theme": "academic",
    "locationEn": "University of Dhaka · Employability & Skills",
    "locationBn": "ঢাকা বিশ্ববিদ্যালয় · দক্ষতা ও কর্মসংস্থান সেমিনার",
    "descEn": "Addressing University of Dhaka students on real-world market readiness, communication mastery, and building resilient careers.",
    "descBn": "বাস্তব কর্মক্ষেত্রের প্রস্তুতি, যোগাযোগ দক্ষতা এবং টেকসই ক্যারিয়ার গড়া নিয়ে ঢাকা বিশ্ববিদ্যালয়ে বিশেষ সেমিনার।",
    "coverPhotoId": "1ukBeOtvd2rkbKRuvBZTRvQQWnDpZWeW2",
    "photos": [
      {
        "id": "1ukBeOtvd2rkbKRuvBZTRvQQWnDpZWeW2",
        "fileName": "FB_IMG_1797154742781.jpg"
      },
      {
        "id": "1CnIVQX4atveyaVvt7FxEuTJ3fkjoXH_Q",
        "fileName": "FB_IMG_1797154745569.jpg"
      },
      {
        "id": "1UCWdx1tVOiFqHgFCYqby2-i2G9F_qXLu",
        "fileName": "FB_IMG_1797154746858.jpg"
      },
      {
        "id": "1B0_1SE9C9epoxFyQOVBqvHJKTRROhLxZ",
        "fileName": "FB_IMG_1797154749890.jpg"
      }
    ]
  },
  {
    "id": "du-class",
    "driveFolderId": "1taSKJKY51I6w0RdmzIqevoCVfAOq0vsh",
    "titleEn": "DU Class",
    "titleBn": "ঢাকা বিশ্ববিদ্যালয় শ্রেণিকক্ষ (আইবিএ)",
    "theme": "academic",
    "locationEn": "Classroom Teaching · University of Dhaka",
    "locationBn": "অ্যাকাডেমিক পাঠদান · ঢাকা বিশ্ববিদ্যালয়",
    "descEn": "An intimate classroom session with business students—bridging boardroom case experience with foundational management principles.",
    "descBn": "ব্যবসায় প্রশাসনের শিক্ষার্থীদের সাথে সরাসরি শ্রেণিকক্ষে বাস্তব করপোরেট অভিজ্ঞতা ও কৌশলগত পাঠদান।",
    "coverPhotoId": "1SUE0xxrXwfq5vJTi2CIMlGmzRyne5_nC",
    "photos": [
      {
        "id": "1SUE0xxrXwfq5vJTi2CIMlGmzRyne5_nC",
        "fileName": "FB_IMG_1797155583867.jpg"
      }
    ]
  },
  {
    "id": "nusdf-skill-development-summit",
    "driveFolderId": "1MNh783DnsU5DLmjwS8blmADnRamDIkgS",
    "titleEn": "NUSDF Skill Development Summit",
    "titleBn": "এনইউএসডিএফ স্কিল ডেভেলপমেন্ট সামিট",
    "theme": "academic",
    "locationEn": "National Youth Leadership & Skills Summit",
    "locationBn": "জাতীয় তারুণ্য ও দক্ষতা উন্নয়ন সম্মেলন",
    "descEn": "Full-stage keynote and panel conversations at the NUSDF Skill Development Summit inspiring young leaders across Bangladesh.",
    "descBn": "সারা দেশের তরুণদের অনুপ্রাণিত করতে এনইউএসডিএফ স্কিল ডেভেলপমেন্ট সামিটে মূল বক্তব্য ও প্যানেল আলোচনা।",
    "coverPhotoId": "1fo0IWDY1VZEX77BONGHVOHrm9H-C5pIn",
    "photos": [
      {
        "id": "1fo0IWDY1VZEX77BONGHVOHrm9H-C5pIn",
        "fileName": "FB_IMG_1797160374913.jpg"
      },
      {
        "id": "1TCxwWRbqqmx3zRc5KpgTbZaZVirBU3I7",
        "fileName": "FB_IMG_1797160378724.jpg"
      },
      {
        "id": "10IMLK_zcZMfoBQ5rqPUadKrhiIheA9su",
        "fileName": "FB_IMG_1797160387404.jpg"
      },
      {
        "id": "1B1hseqsn3RAOcgtYMNBv0CCbVwKbXLXQ",
        "fileName": "FB_IMG_1797160491167.jpg"
      },
      {
        "id": "1aGy7gViolWjGnrEfMWwyfo0H2WMa4ytE",
        "fileName": "FB_IMG_1797160495542.jpg"
      },
      {
        "id": "1EZJjtceMjhvEJ2QQ_m-woQJYOIhQ9tnh",
        "fileName": "FB_IMG_1797160497231.jpg"
      },
      {
        "id": "10hAPMNvDi58NlmilX0ft99qc7RF6oxN6",
        "fileName": "FB_IMG_1797160499786.jpg"
      },
      {
        "id": "15DKBI_xQVCymR9QQm4ydGpCkL5oe3u_1",
        "fileName": "FB_IMG_1797160506857.jpg"
      },
      {
        "id": "1bNIgS9HqwRjiS98S1ST8wEXUO2hWAc_c",
        "fileName": "FB_IMG_1797160552325.jpg"
      },
      {
        "id": "10Q-M0MwgnmYmjYL8mMTFq3SVkobZCgsF",
        "fileName": "FB_IMG_1797160608915.jpg"
      },
      {
        "id": "1kT8kP3ZYdhByn0iHfNkFzIuESxOVYAy4",
        "fileName": "FB_IMG_1797160610524.jpg"
      },
      {
        "id": "1vyuzYBMqQGTGM_H6tGh2ziTyNvMFpr0h",
        "fileName": "FB_IMG_1797160612575.jpg"
      },
      {
        "id": "16gMLpEhGBYMZGycT6s996HKYJcSUbgVM",
        "fileName": "FB_IMG_1797160615257.jpg"
      },
      {
        "id": "1wXR-Ta7_8BXObFAILpqo6quJBO43oFOi",
        "fileName": "FB_IMG_1797160619870.jpg"
      },
      {
        "id": "1Lq5AGIulwOyPbxOMqsrspP2-JzX0kR08",
        "fileName": "FB_IMG_1797160634310.jpg"
      },
      {
        "id": "1Yd2M0aCIqFPjWkuiav6rjyqU8ANDVKl5",
        "fileName": "FB_IMG_1797160639420.jpg"
      },
      {
        "id": "18zZR0GrbU7umw-nSMneYMB9LtXhFfHZg",
        "fileName": "FB_IMG_1797160644347.jpg"
      },
      {
        "id": "1T_4v2t4i7a8KKEfZahEi7ip_FHh7yVGr",
        "fileName": "FB_IMG_1797160646214.jpg"
      },
      {
        "id": "1pG1Ltl2_3PbP1ZCQSYoPT4vlGOwc_nsJ",
        "fileName": "FB_IMG_1797160686784.jpg"
      }
    ]
  },
  {
    "id": "premiere-university",
    "driveFolderId": "1poKYu6kc54oSbUFdHZrbas0zqFSDW4H6",
    "titleEn": "Premiere University",
    "titleBn": "প্রিমিয়ার বিশ্ববিদ্যালয় সেশন",
    "theme": "academic",
    "locationEn": "Premiere University · Chattogram",
    "locationBn": "প্রিমিয়ার বিশ্ববিদ্যালয় · চট্টগ্রাম",
    "descEn": "Returning to Chattogram to share marketing craft, creative ambition, and personal resilience with Premiere University students.",
    "descBn": "চট্টগ্রামের প্রিমিয়ার বিশ্ববিদ্যালয়ের শিক্ষার্থীদের সাথে ব্র্যান্ডিং, সৃজনশীলতা ও আত্মবিশ্বাস নিয়ে প্রাণবন্ত সেশন।",
    "coverPhotoId": "1i-tK27UbAo9BugmPsf6TaEh1K1lN1-hx",
    "photos": [
      {
        "id": "1i-tK27UbAo9BugmPsf6TaEh1K1lN1-hx",
        "fileName": "FB_IMG_1797155886193.jpg"
      },
      {
        "id": "1mBnNMKbYTZMomDC2LPK_5DNknoXH7urU",
        "fileName": "FB_IMG_1797155887708.jpg"
      },
      {
        "id": "1YiRs-t4ruFMVfLGJaA924IeWVZlbgHVQ",
        "fileName": "FB_IMG_1797155892933.jpg"
      },
      {
        "id": "17W2coBlAyjfhEygGjK1RF588w563jtof",
        "fileName": "FB_IMG_1797155897289.jpg"
      }
    ]
  },
  {
    "id": "sales-training",
    "driveFolderId": "1ZwqfwQ35Yhugsk5z3LyFFwSZaqMnp7S-",
    "titleEn": "Sales Training",
    "titleBn": "সেলস ও বাণিজ্যিক নেতৃত্ব প্রশিক্ষণ",
    "theme": "corporate",
    "locationEn": "Commercial Excellence & High-Performance Sales",
    "locationBn": "বাণিজ্যিক উৎকর্ষ ও সেলস টিম প্রশিক্ষণ",
    "descEn": "Intensive field-tested sales training workshops equipping commercial teams with consultative selling habits and execution rigor.",
    "descBn": "করপোরেট সেলস টিমের দক্ষতা, গ্রাহক সংযোগ ও লক্ষ্য অর্জনের বাস্তব কৌশল নিয়ে নিবিড় প্রশিক্ষণ কর্মশালা।",
    "coverPhotoId": "1PDf5DI_fcPMXsbSGjDBCoQXl75p0jCOC",
    "photos": [
      {
        "id": "1PDf5DI_fcPMXsbSGjDBCoQXl75p0jCOC",
        "fileName": "FB_IMG_1797160165259.jpg"
      },
      {
        "id": "1mWb3nqRXBlsPeilwrDZ0Em4FRNOMTZvx",
        "fileName": "FB_IMG_1797160167496.jpg"
      },
      {
        "id": "16iSsJgY5Szq5gskMAwDHNomXvN9ULb8V",
        "fileName": "FB_IMG_1797160178495.jpg"
      },
      {
        "id": "1FXMg0f5PxQtkKofDAklOrH3FJfkmlcMS",
        "fileName": "FB_IMG_1797160182603.jpg"
      },
      {
        "id": "1NBEER0ilrVbS-3qQ9P2ZJoqc5taPCrKz",
        "fileName": "FB_IMG_1797160186503.jpg"
      },
      {
        "id": "1gL5ttEzk7JUxHf4tsA2DavGH0E_VFkf4",
        "fileName": "FB_IMG_1797160191503.jpg"
      },
      {
        "id": "11G0Lx6rB1scIfM-QTpp1m1eEYeMXrixD",
        "fileName": "FB_IMG_1797160402363.jpg"
      },
      {
        "id": "191vZga0G2q-ZEj9rERo5NZlHaX19vq6k",
        "fileName": "FB_IMG_1797160407071.jpg"
      },
      {
        "id": "1rydV2aSMW_ZOzqXfsltXr_14941Mr_Ld",
        "fileName": "FB_IMG_1797160411758.jpg"
      },
      {
        "id": "11NpXXi0TKmQ5pca-QQNWXyXxT6DN-PQ3",
        "fileName": "FB_IMG_1797160416755.jpg"
      }
    ]
  },
  {
    "id": "shahjalal-islami-bank",
    "driveFolderId": "1bVAgYAji61DQMoim_sRtZBJgvHLVnaB_",
    "titleEn": "Shahjalal Islami Bank",
    "titleBn": "শাহজালাল ইসলামী ব্যাংক কর্মশালা",
    "theme": "corporate",
    "locationEn": "Banking Leadership & Service Culture Session",
    "locationBn": "ব্যাংকিং নেতৃত্ব ও গ্রাহক সেবা কর্মশালা",
    "descEn": "Executive leadership and customer-centric mindset session delivered for managers and officers of Shahjalal Islami Bank.",
    "descBn": "শাহজালাল ইসলামী ব্যাংকের কর্মকর্তাদের সাথে গ্রাহকবান্ধব মানসিকতা ও প্রাতিষ্ঠানিক নেতৃত্ব বিষয়ক বিশেষ সেশন।",
    "coverPhotoId": "1y-LPXSUxyYwfgLHvX8DtQZdtU5Vd2lhx",
    "photos": [
      {
        "id": "1dZeXYwkSIsympw9Yri2HBuoc6hX_-Fzr",
        "fileName": "FB_IMG_1797154867724.jpg"
      },
      {
        "id": "1jD5s_pXqBxT5FOrfTuJtQATvEF0pzpQe",
        "fileName": "FB_IMG_1797154870381.jpg"
      },
      {
        "id": "1y-LPXSUxyYwfgLHvX8DtQZdtU5Vd2lhx",
        "fileName": "FB_IMG_1797154873406.jpg"
      }
    ]
  },
  {
    "id": "sub-session",
    "driveFolderId": "1ACjHNGw3fGQonYB5GVFoPqaUnJmaUqSB",
    "titleEn": "SUB Session",
    "titleBn": "স্টেট ইউনিভার্সিটি অব বাংলাদেশ সেশন",
    "theme": "academic",
    "locationEn": "State University of Bangladesh · Guest Lecture",
    "locationBn": "স্টেট ইউনিভার্সিটি অব বাংলাদেশ · অতিথি বক্তৃতা",
    "descEn": "Interactive campus seminar at State University of Bangladesh exploring brand building, personal clarity, and creative longevity.",
    "descBn": "ব্র্যান্ড ভাবনা, জীবনের লক্ষ্য এবং সৃজনশীল ধারাবাহিকতা নিয়ে স্টেট ইউনিভার্সিটি অব বাংলাদেশে বিশেষ সেশন।",
    "coverPhotoId": "1lrumPS4RkCSmUVvtNVPY3ekt6MdwPNZn",
    "photos": [
      {
        "id": "1JO-MKlbXKSyK-RDnijqqaryvvqDN1iJb",
        "fileName": "FB_IMG_1797155395157.jpg"
      },
      {
        "id": "1CxWroSA8wPLPBhGhooxBNZ4Oe2eq_dLi",
        "fileName": "FB_IMG_1797155398901.jpg"
      },
      {
        "id": "17V8hwDnvB_AmteuXGqBkbqbL1pRqKsK6",
        "fileName": "FB_IMG_1797155399717.jpg"
      },
      {
        "id": "1lrumPS4RkCSmUVvtNVPY3ekt6MdwPNZn",
        "fileName": "FB_IMG_1797155401435.jpg"
      },
      {
        "id": "16R_ZC_dIJMfLZCQiUnjb7Vy8prPC2a30",
        "fileName": "FB_IMG_1797155403330.jpg"
      },
      {
        "id": "1ktzdyAVKy30rTbsegb-PKb4bWFjneRhS",
        "fileName": "FB_IMG_1797155405283.jpg"
      },
      {
        "id": "1tcvQosUd26rjg4s1fOo90RA6fupeFLEE",
        "fileName": "FB_IMG_1797155407924.jpg"
      },
      {
        "id": "1EMv-jpczypcgUTzbRnkPyXwhu9D-CTRx",
        "fileName": "FB_IMG_1797155411317.jpg"
      }
    ]
  },
  {
    "id": "uap-behind-the-brand",
    "driveFolderId": "1Seq5Q01WvXHB4QR_14gjFikSwp5TRwwt",
    "titleEn": "UAP - Behind the Brand",
    "titleBn": "ইউএপি — বিহাইন্ড দ্য ব্র্যান্ড",
    "theme": "academic",
    "locationEn": "University of Asia Pacific · Branding Forum",
    "locationBn": "ইউনিভার্সিটি অব এশিয়া প্যাসিফিক · ব্র্যান্ডিং ফোরাম",
    "descEn": "Behind the Brand at UAP: unpacking real stories of consumer trust, emotional storytelling, and iconic Bangladeshi brands.",
    "descBn": "ভোক্তার আস্থা অর্জন ও সফল ব্র্যান্ড গড়ে তোলার নেপথ্যের গল্প নিয়ে ইউএপি-তে ‘বিহাইন্ড দ্য ব্র্যান্ড’ অনুষ্ঠান।",
    "coverPhotoId": "1Gqp44NJGhwIe3RmCbSDajd4a1KUBj1am",
    "photos": [
      {
        "id": "1v3lkefiRESjcWXqSjy76gbmm-IInrrUO",
        "fileName": "1.jpg"
      },
      {
        "id": "1TLLTTdsEv9uOCDjdXsPrWXyMrjwbZL-2",
        "fileName": "2.jpg"
      },
      {
        "id": "1BH77xWNio8n3WtR6e7lgr7T6rMVd5rJP",
        "fileName": "20260412_112136.jpg"
      },
      {
        "id": "1yYGIqvlkmjHCxTSXYJeqoYIZUng_Uo3R",
        "fileName": "20260412_112208.jpg"
      },
      {
        "id": "1WUkMZJ18M9xTmRcoGCPmrYcFntpCRTfJ",
        "fileName": "20260412_113852.jpg"
      },
      {
        "id": "1TwF2Y_EkzCO55evmLrJ-yJrjFbYQxDIX",
        "fileName": "20260412_114122.jpg"
      },
      {
        "id": "1xLn4WMEk6yatfjoI80SC3aRyL3mjIR3C",
        "fileName": "20260412_114641.jpg"
      },
      {
        "id": "1-a-cNGvB0bzzn-sFcdRYU9FxvYI3YUxp",
        "fileName": "20260412_121631.jpg"
      },
      {
        "id": "128wfJCbvmHGWmSbHCSckQaNypicDfEhM",
        "fileName": "20260412_132808.jpg"
      },
      {
        "id": "1NSt6-MwbPyaMMXbHTlZnHpUeJWrD97U6",
        "fileName": "20260412_133628.jpg"
      },
      {
        "id": "1e0IYwvbw7X91b_9sxvn1B51_uwj007-3",
        "fileName": "20260412_133952.jpg"
      },
      {
        "id": "1JfaH13JjYbGjWKetmam7YyZxzqIuDFNh",
        "fileName": "20260412_134249.jpg"
      },
      {
        "id": "1p_XcW3ozNm10Kc7qITzNRIMG058gh0y7",
        "fileName": "3.jpg"
      },
      {
        "id": "1O-CZKTtilQGQrp4HmTfik7aTfXBxxDhy",
        "fileName": "4.jpg"
      },
      {
        "id": "10XEkrxQMR-_Q6QM0LDNjlOERu_VfVh5W",
        "fileName": "5.jpg"
      },
      {
        "id": "10vx9UR2JCfEtfiXFWdBNmMYU0Y0f6sTd",
        "fileName": "IMG20260412112418.jpg"
      },
      {
        "id": "1EaTJ2AA1jy3jKVURSZPlrvaBgDXSW9cz",
        "fileName": "IMG20260412113334.jpg"
      },
      {
        "id": "1ZOMfK5VRwlb1Ibj6it95nYuPaM0jOHgc",
        "fileName": "IMG_3909.JPG"
      },
      {
        "id": "1Rl2sFQCiOBTrpei8CkpdlWcSP8zCb0h-",
        "fileName": "IMG_3996.HEIC"
      },
      {
        "id": "1Gqp44NJGhwIe3RmCbSDajd4a1KUBj1am",
        "fileName": "IMG_3996.jpg"
      },
      {
        "id": "1H6pWLNK5fKpgR9h8D8Cw6fOx4ybvxBy-",
        "fileName": "IMG_4008.HEIC"
      },
      {
        "id": "1-X3mVHBhU6oJwEAl1x3ebiTR2Ytyq17l",
        "fileName": "IMG_4008.jpg"
      },
      {
        "id": "1JVd3XJfnm-6qGCzyLtxyZ-esASzsou9i",
        "fileName": "IMG_4109.HEIC"
      },
      {
        "id": "1RKzj0lVbSTwiv-Pp0ElS9bMgZDH68330",
        "fileName": "IMG_4109.jpg"
      }
    ]
  }
];

export const TOTAL_PROGRAM_PHOTOS = programFolders.reduce(
  (sum, folder) => sum + folder.photos.length,
  0
);

/**
 * Curated Top 12 Highlight Photographs for the Curved 3D Editorial Coverflow Stage
 * (Every selected photograph visually verified to clearly feature Asif Iqbal)
 */
export const top12CoverflowSlides: CoverflowSlide[] = [
  {
    photoId: '1fo0IWDY1VZEX77BONGHVOHrm9H-C5pIn',
    folderId: 'nusdf-skill-development-summit',
    titleEn: 'NUSDF Skill Development Summit',
    titleBn: 'এনইউএসডিএফ স্কিল ডেভেলপমেন্ট সামিট',
    subtitleEn: 'Keynote address at the national youth leadership forum',
    subtitleBn: 'জাতীয় তারুণ্য ও দক্ষতা উন্নয়ন সম্মেলনে মূল বক্তব্য',
    theme: 'academic',
  },
  {
    photoId: '1dYNlSFqoccljSceywEFUn3_BlZM1JIXN',
    folderId: 'achieve-consulting',
    titleEn: 'Achieve Consulting · LHB Kickoff',
    titleBn: 'অ্যাচিভ কনসাল্টিং · এলএইচবি কিকঅফ',
    subtitleEn: 'Enterprise transformation kickoff & leadership alignment',
    subtitleBn: 'প্রাতিষ্ঠানিক রূপান্তর ও করপোরেট নেতৃত্ব কর্মশালা',
    theme: 'corporate',
  },
  {
    photoId: '1Gqp44NJGhwIe3RmCbSDajd4a1KUBj1am',
    folderId: 'uap-behind-the-brand',
    titleEn: 'UAP · Behind the Brand',
    titleBn: 'ইউএপি · বিহাইন্ড দ্য ব্র্যান্ড',
    subtitleEn: 'Unpacking consumer trust & iconic brand stories',
    subtitleBn: 'ভোক্তার আস্থা ও সফল ব্র্যান্ড গড়ার নেপথ্যের গল্প',
    theme: 'academic',
  },
  {
    photoId: '1SUE0xxrXwfq5vJTi2CIMlGmzRyne5_nC',
    folderId: 'du-class',
    titleEn: 'University of Dhaka · Classroom',
    titleBn: 'ঢাকা বিশ্ববিদ্যালয় · শ্রেণিকক্ষ পাঠদান',
    subtitleEn: 'Executive insights shared directly with business cohorts',
    subtitleBn: 'ব্যবসায় প্রশাসনের শিক্ষার্থীদের সাথে সরাসরি পাঠদান',
    theme: 'academic',
  },
  {
    photoId: '1PDf5DI_fcPMXsbSGjDBCoQXl75p0jCOC',
    folderId: 'sales-training',
    titleEn: 'Commercial Sales Training',
    titleBn: 'সেলস ও বাণিজ্যিক নেতৃত্ব প্রশিক্ষণ',
    subtitleEn: 'Field-tested habits for high-performing sales teams',
    subtitleBn: 'উচ্চ-কার্যকরী সেলস টিম গঠনে নিবিড় প্রশিক্ষণ',
    theme: 'corporate',
  },
  {
    photoId: '1y-LPXSUxyYwfgLHvX8DtQZdtU5Vd2lhx',
    folderId: 'shahjalal-islami-bank',
    titleEn: 'Shahjalal Islami Bank',
    titleBn: 'শাহজালাল ইসলামী ব্যাংক কর্মশালা',
    subtitleEn: 'Service culture & executive mindset dialogue',
    subtitleBn: 'গ্রাহকবান্ধব মানসিকতা ও নেতৃত্ব বিকাশ সেশন',
    theme: 'corporate',
  },
  {
    photoId: '15_VPnsKenv3Zs5qo-qt2fPVsGvKebpWP',
    folderId: 'as-sunnah-foundation',
    titleEn: 'As Sunnah Foundation',
    titleBn: 'আস-সুন্নাহ ফাউন্ডেশন',
    subtitleEn: 'Ethical leadership, community upliftment & youth skills',
    subtitleBn: 'নৈতিক নেতৃত্ব ও সামাজিক কল্যাণমূলক সংলাপ',
    theme: 'community',
  },
  {
    photoId: '1fOSsu1mHgS5gNz_dGgK6kD4_XyLf3vLs',
    folderId: 'drishti-debate-program',
    titleEn: 'Drishti Debate Program',
    titleBn: 'দৃষ্টি বিতর্ক ও মেধা চর্চা অনুষ্ঠান',
    subtitleEn: 'Mentoring critical reasoning with Chattogram youth',
    subtitleBn: 'চট্টগ্রামের তরুণদের সাথে যুক্তি ও মেধাচর্চার আসর',
    theme: 'community',
  },
  {
    photoId: '1ukBeOtvd2rkbKRuvBZTRvQQWnDpZWeW2',
    folderId: 'du-skill-jobs-seminar',
    titleEn: 'DU · Skill Jobs Seminar',
    titleBn: 'ঢাকা বিশ্ববিদ্যালয় · স্কিল ও ক্যারিয়ার সেমিনার',
    subtitleEn: 'Preparing graduates for real-world executive excellence',
    subtitleBn: 'বাস্তব কর্মক্ষেত্রের জন্য শিক্ষার্থীদের প্রস্তুত করা',
    theme: 'academic',
  },
  {
    photoId: '1vvVNd1Bchn48GHQ-vEuBNCq-epjbkSOo',
    folderId: 'achieve-consulting',
    titleEn: 'Achieve Consulting · RBBS Kickoff',
    titleBn: 'অ্যাচিভ কনসাল্টিং · আরবিবিএস কিকঅফ',
    subtitleEn: 'Building execution discipline across corporate teams',
    subtitleBn: 'প্রাতিষ্ঠানিক কৌশল ও দলগত সমন্বয় সেশন',
    theme: 'corporate',
  },
  {
    photoId: '1Gm9CZgfwtcvfamOEAYJWIwoCtguv_n0J',
    folderId: 'aust-career-day',
    titleEn: 'AUST · Career Day',
    titleBn: 'আহছানউল্লাহ বিশ্ববিদ্যালয় · ক্যারিয়ার ডে',
    subtitleEn: 'Navigating the transition from campus to leadership',
    subtitleBn: 'বিশ্ববিদ্যালয় থেকে কর্মজীবনে উত্তরণের দিকনির্দেশনা',
    theme: 'academic',
  },
  {
    photoId: '1lrumPS4RkCSmUVvtNVPY3ekt6MdwPNZn',
    folderId: 'sub-session',
    titleEn: 'State University of Bangladesh',
    titleBn: 'স্টেট ইউনিভার্সিটি অব বাংলাদেশ সেশন',
    subtitleEn: 'Campus conversation on brand clarity & resilience',
    subtitleBn: 'ব্র্যান্ড ভাবনা ও মানসিক দৃঢ়তা নিয়ে বিশেষ বক্তৃতা',
    theme: 'academic',
  },
];

/**
 * Contextual editorial photo selections mapped cleanly onto existing pages
 */
export const contextualPagePhotos = {
  story: [
    {
      photoId: '1SUE0xxrXwfq5vJTi2CIMlGmzRyne5_nC',
      folderId: 'du-class',
      captionEn: 'Classroom Dialogue · University of Dhaka',
      captionBn: 'শ্রেণিকক্ষে পাঠদান · ঢাকা বিশ্ববিদ্যালয়',
    },
    {
      photoId: '1fOSsu1mHgS5gNz_dGgK6kD4_XyLf3vLs',
      folderId: 'drishti-debate-program',
      captionEn: 'Youth Debate Mentorship · Drishti Chattogram',
      captionBn: 'বিতর্ক ও মেধাচর্চা · দৃষ্টি চট্টগ্রাম',
    },
    {
      photoId: '15_VPnsKenv3Zs5qo-qt2fPVsGvKebpWP',
      folderId: 'as-sunnah-foundation',
      captionEn: 'Community & Ethical Leadership · As Sunnah Foundation',
      captionBn: 'মানবিক নেতৃত্ব ও মূল্যবোধ · আস-সুন্নাহ ফাউন্ডেশন',
    },
  ],
  work: [
    {
      photoId: '1dYNlSFqoccljSceywEFUn3_BlZM1JIXN',
      folderId: 'achieve-consulting',
      captionEn: 'Achieve Consulting · LHB Kickoff Workshop',
      captionBn: 'অ্যাচিভ কনসাল্টিং · এলএইচবি কিকঅফ কর্মশালা',
    },
    {
      photoId: '1vvVNd1Bchn48GHQ-vEuBNCq-epjbkSOo',
      folderId: 'achieve-consulting',
      captionEn: 'Achieve Consulting · RBBS Kickoff Alignment',
      captionBn: 'অ্যাচিভ কনসাল্টিং · আরবিবিএস কিকঅফ সেশন',
    },
    {
      photoId: '1PDf5DI_fcPMXsbSGjDBCoQXl75p0jCOC',
      folderId: 'sales-training',
      captionEn: 'Commercial Excellence · Sales Leadership Training',
      captionBn: 'বাণিজ্যিক উৎকর্ষ · সেলস লিডারশিপ ট্রেনিং',
    },
    {
      photoId: '1y-LPXSUxyYwfgLHvX8DtQZdtU5Vd2lhx',
      folderId: 'shahjalal-islami-bank',
      captionEn: 'Executive Culture · Shahjalal Islami Bank',
      captionBn: 'করপোরেট নেতৃত্ব · শাহজালাল ইসলামী ব্যাংক',
    },
  ],
  speaking: [
    {
      photoId: '1fo0IWDY1VZEX77BONGHVOHrm9H-C5pIn',
      folderId: 'nusdf-skill-development-summit',
      captionEn: 'Keynote Stage · NUSDF Skill Development Summit',
      captionBn: 'মূল বক্তব্য · এনইউএসডিএফ স্কিল ডেভেলপমেন্ট সামিট',
    },
    {
      photoId: '1Gqp44NJGhwIe3RmCbSDajd4a1KUBj1am',
      folderId: 'uap-behind-the-brand',
      captionEn: 'Behind the Brand · University of Asia Pacific',
      captionBn: 'বিহাইন্ড দ্য ব্র্যান্ড · ইউএপি ফোরাম',
    },
    {
      photoId: '1Gm9CZgfwtcvfamOEAYJWIwoCtguv_n0J',
      folderId: 'aust-career-day',
      captionEn: 'Career Day Dialogue · AUST',
      captionBn: 'ক্যারিয়ার ডে সংলাপ · আহছানউল্লাহ বিশ্ববিদ্যালয়',
    },
    {
      photoId: '1ukBeOtvd2rkbKRuvBZTRvQQWnDpZWeW2',
      folderId: 'du-skill-jobs-seminar',
      captionEn: 'Employability & Strategy · DU Skill Jobs Seminar',
      captionBn: 'দক্ষতা ও কর্মসংস্থান · ঢাকা বিশ্ববিদ্যালয় সেমিনার',
    },
    {
      photoId: '1i-tK27UbAo9BugmPsf6TaEh1K1lN1-hx',
      folderId: 'premiere-university',
      captionEn: 'Campus Session · Premiere University, Chattogram',
      captionBn: 'ক্যাম্পাস সেশন · প্রিমিয়ার বিশ্ববিদ্যালয়, চট্টগ্রাম',
    },
    {
      photoId: '1UdJKadP4bxkpM6ZZ0sTmZ27CpufoQbv6',
      folderId: 'admission-fair-session',
      captionEn: 'Student Mentoring · Admission Fair Session',
      captionBn: 'শিক্ষার্থী দিকনির্দেশনা · অ্যাডমিশন ফেয়ার সেশন',
    },
  ],
} as const;
