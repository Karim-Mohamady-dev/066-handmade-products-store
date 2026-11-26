export type Spec = { labelEn: string; labelAr: string; valueEn: string; valueAr: string }
export type Product = {
  id: string; category: string; icon: string; color: string; image: string; price: number; oldPrice?: number
  nameEn: string; nameAr: string; descEn: string; descAr: string
  rating: number; reviews: number; stock: number; badge?: string
  specs: Spec[]; extra?: Record<string, string>
}
export type Creator = {
  id: string; nameEn: string; nameAr: string; craftEn: string; craftAr: string
  cityEn: string; cityAr: string; bioEn: string; bioAr: string; icon: string; color: string
}
export const PRODUCTS: Product[] = [
  {
    "id": "h01",
    "category": "ceramics",
    "icon": "Flower",
    "color": "#8A5A44",
    "image": "https://images.pexels.com/photos/29286721/pexels-photo-29286721/free-photo-of-handcrafted-ceramic-vases-on-display.jpeg?cs=tinysrgb&dpr=1&w=500",
    "price": 649.37,
    "nameEn": "Hand thrown vase",
    "nameAr": "مزهرية يدوية",
    "descEn": "A stoneware vase thrown on the wheel, glazed in warm sand, 24 cm tall",
    "descAr": "مزهرية خزفية مشكّلة على الدولاب، مطلية بلون رملي دافئ، ارتفاع 24 سم",
    "rating": 4.9,
    "reviews": 61,
    "stock": 9,
    "specs": [
      {
        "labelEn": "Height",
        "labelAr": "الارتفاع",
        "valueEn": "24 cm",
        "valueAr": "24 سم"
      },
      {
        "labelEn": "Material",
        "labelAr": "الخامة",
        "valueEn": "Stoneware",
        "valueAr": "خزف حجري"
      },
      {
        "labelEn": "Care",
        "labelAr": "العناية",
        "valueEn": "Hand wash",
        "valueAr": "غسل يدوي"
      },
      {
        "labelEn": "Made by",
        "labelAr": "صنعها",
        "valueEn": "Layla Hassan",
        "valueAr": "ليلى حسن"
      }
    ],
    "badge": "best",
    "extra": {
      "creator": "c1"
    }
  },
  {
    "id": "h02",
    "category": "textiles",
    "icon": "Scissors",
    "color": "#7A5C8A",
    "image": "https://images.pexels.com/photos/1239298/pexels-photo-1239298.jpeg?cs=tinysrgb&dpr=1&w=500",
    "price": 899.13,
    "nameEn": "Indigo woven throw",
    "nameAr": "بطانية منسوجة نيلي",
    "descEn": "A cotton throw woven on a wooden loom and dyed with natural indigo",
    "descAr": "بطانية قطنية منسوجة على نول خشبي ومصبوغة بالنيلة الطبيعية",
    "rating": 4.8,
    "reviews": 43,
    "stock": 6,
    "specs": [
      {
        "labelEn": "Size",
        "labelAr": "المقاس",
        "valueEn": "130 x 180 cm",
        "valueAr": "130 × 180 سم"
      },
      {
        "labelEn": "Material",
        "labelAr": "الخامة",
        "valueEn": "Cotton",
        "valueAr": "قطن"
      },
      {
        "labelEn": "Dye",
        "labelAr": "الصبغة",
        "valueEn": "Natural indigo",
        "valueAr": "نيلة طبيعية"
      },
      {
        "labelEn": "Made by",
        "labelAr": "صنعها",
        "valueEn": "Sara Adel",
        "valueAr": "سارة عادل"
      }
    ],
    "extra": {
      "creator": "c3"
    }
  },
  {
    "id": "h03",
    "category": "candles",
    "icon": "FlowerLotus",
    "color": "#B07A2A",
    "image": "https://images.pexels.com/photos/7649762/pexels-photo-7649762.jpeg?cs=tinysrgb&dpr=1&w=500",
    "price": 349.71,
    "nameEn": "Orange blossom candle",
    "nameAr": "شمعة زهر البرتقال",
    "descEn": "A soy candle with orange blossom and neroli, 45 hours of burn time",
    "descAr": "شمعة صويا بزهر البرتقال والنيرولي، 45 ساعة احتراق",
    "rating": 4.7,
    "reviews": 118,
    "stock": 19,
    "specs": [
      {
        "labelEn": "Burn time",
        "labelAr": "مدة الاحتراق",
        "valueEn": "45 hours",
        "valueAr": "45 ساعة"
      },
      {
        "labelEn": "Wax",
        "labelAr": "الشمع",
        "valueEn": "Soy",
        "valueAr": "صويا"
      },
      {
        "labelEn": "Scent",
        "labelAr": "الرائحة",
        "valueEn": "Orange blossom",
        "valueAr": "زهر البرتقال"
      },
      {
        "labelEn": "Made by",
        "labelAr": "صنعها",
        "valueEn": "Karim Youssef",
        "valueAr": "كريم يوسف"
      }
    ],
    "badge": "best",
    "extra": {
      "creator": "c4"
    }
  },
  {
    "id": "h04",
    "category": "wood",
    "icon": "Tree",
    "color": "#5F7A54",
    "image": "https://images.pexels.com/photos/12277129/pexels-photo-12277129.jpeg?cs=tinysrgb&dpr=1&w=500",
    "price": 749.29,
    "nameEn": "Olive wood board",
    "nameAr": "لوح خشب زيتون",
    "descEn": "A serving board cut from reclaimed olive wood and finished with food safe oil",
    "descAr": "لوح تقديم مقطوع من خشب زيتون معاد تدويره ومشطّب بزيت آمن للطعام",
    "rating": 4.8,
    "reviews": 52,
    "stock": 8,
    "specs": [
      {
        "labelEn": "Size",
        "labelAr": "المقاس",
        "valueEn": "40 x 25 cm",
        "valueAr": "40 × 25 سم"
      },
      {
        "labelEn": "Material",
        "labelAr": "الخامة",
        "valueEn": "Olive wood",
        "valueAr": "خشب زيتون"
      },
      {
        "labelEn": "Finish",
        "labelAr": "التشطيب",
        "valueEn": "Food safe oil",
        "valueAr": "زيت آمن للطعام"
      },
      {
        "labelEn": "Made by",
        "labelAr": "صنعها",
        "valueEn": "Omar Nabil",
        "valueAr": "عمر نبيل"
      }
    ],
    "extra": {
      "creator": "c2"
    }
  },
  {
    "id": "h05",
    "category": "ceramics",
    "icon": "Coffee",
    "color": "#8A5A44",
    "image": "https://images.pexels.com/photos/29286722/pexels-photo-29286722/free-photo-of-rustic-pottery-cups-and-bowls-on-wooden-shelves.jpeg?cs=tinysrgb&dpr=1&w=500",
    "price": 299.63,
    "nameEn": "Speckled clay mug",
    "nameAr": "كوب طيني منقّط",
    "descEn": "A wheel thrown mug with a speckled glaze, holds 320 ml of your morning coffee",
    "descAr": "كوب مشكّل على الدولاب بطلاء منقّط، سعة 320 مل لقهوة الصباح",
    "rating": 4.6,
    "reviews": 87,
    "stock": 15,
    "specs": [
      {
        "labelEn": "Capacity",
        "labelAr": "السعة",
        "valueEn": "320 ml",
        "valueAr": "320 مل"
      },
      {
        "labelEn": "Material",
        "labelAr": "الخامة",
        "valueEn": "Stoneware",
        "valueAr": "خزف حجري"
      },
      {
        "labelEn": "Care",
        "labelAr": "العناية",
        "valueEn": "Hand wash",
        "valueAr": "غسل يدوي"
      },
      {
        "labelEn": "Made by",
        "labelAr": "صنعها",
        "valueEn": "Layla Hassan",
        "valueAr": "ليلى حسن"
      }
    ],
    "badge": "new",
    "extra": {
      "creator": "c1"
    }
  },
  {
    "id": "h06",
    "category": "paper",
    "icon": "Book",
    "color": "#6B5B3E",
    "image": "https://images.pexels.com/photos/6893327/pexels-photo-6893327.jpeg?cs=tinysrgb&dpr=1&w=500",
    "price": 449.91,
    "nameEn": "Handbound journal",
    "nameAr": "دفتر مجلّد يدويًا",
    "descEn": "A handbound journal with 96 pages of cotton paper and a linen cover",
    "descAr": "دفتر مجلّد يدويًا بـ96 صفحة ورق قطني وغلاف كتان",
    "rating": 4.7,
    "reviews": 39,
    "stock": 12,
    "specs": [
      {
        "labelEn": "Pages",
        "labelAr": "الصفحات",
        "valueEn": "96 pages",
        "valueAr": "96 صفحة"
      },
      {
        "labelEn": "Paper",
        "labelAr": "الورق",
        "valueEn": "Cotton, 120 gsm",
        "valueAr": "قطن، 120 جرامًا"
      },
      {
        "labelEn": "Cover",
        "labelAr": "الغلاف",
        "valueEn": "Linen",
        "valueAr": "كتان"
      },
      {
        "labelEn": "Made by",
        "labelAr": "صنعها",
        "valueEn": "Sara Adel",
        "valueAr": "سارة عادل"
      }
    ],
    "extra": {
      "creator": "c3"
    }
  },
  {
    "id": "h07",
    "category": "jewelry",
    "icon": "Sparkle",
    "color": "#7A5C8A",
    "image": "https://images.pexels.com/photos/31203667/pexels-photo-31203667/free-photo-of-handcrafted-rustic-ceramic-pottery-collection.jpeg?cs=tinysrgb&dpr=1&w=500",
    "price": 1199.47,
    "nameEn": "Hammered brass ring",
    "nameAr": "خاتم نحاسي مطروق",
    "descEn": "A brass ring hammered by hand, each one slightly different from the next",
    "descAr": "خاتم نحاسي مطروق يدويًا، كل قطعة تختلف قليلًا عن الأخرى",
    "rating": 4.5,
    "reviews": 28,
    "stock": 7,
    "specs": [
      {
        "labelEn": "Material",
        "labelAr": "الخامة",
        "valueEn": "Brass",
        "valueAr": "نحاس"
      },
      {
        "labelEn": "Sizes",
        "labelAr": "المقاسات",
        "valueEn": "16 to 20",
        "valueAr": "16 إلى 20"
      },
      {
        "labelEn": "Finish",
        "labelAr": "التشطيب",
        "valueEn": "Hammered",
        "valueAr": "مطروق"
      },
      {
        "labelEn": "Made by",
        "labelAr": "صنعها",
        "valueEn": "Omar Nabil",
        "valueAr": "عمر نبيل"
      }
    ],
    "badge": "new",
    "extra": {
      "creator": "c2"
    }
  },
  {
    "id": "h08",
    "category": "candles",
    "icon": "Gift",
    "color": "#B07A2A",
    "image": "https://images.pexels.com/photos/6621470/pexels-photo-6621470.jpeg?cs=tinysrgb&dpr=1&w=500",
    "price": 549.19,
    "nameEn": "Herb soap set",
    "nameAr": "طقم صابون أعشاب",
    "descEn": "Three cold process soap bars with rosemary, mint, and lavender",
    "descAr": "ثلاث قطع صابون بارد بإكليل الجبل والنعناع واللافندر",
    "rating": 4.8,
    "reviews": 94,
    "stock": 16,
    "specs": [
      {
        "labelEn": "Bars",
        "labelAr": "القطع",
        "valueEn": "3 bars, 100 g each",
        "valueAr": "3 قطع، 100 جرام لكل قطعة"
      },
      {
        "labelEn": "Process",
        "labelAr": "الطريقة",
        "valueEn": "Cold process",
        "valueAr": "طريقة باردة"
      },
      {
        "labelEn": "Scents",
        "labelAr": "الروائح",
        "valueEn": "Rosemary, mint, lavender",
        "valueAr": "إكليل الجبل، نعناع، لافندر"
      },
      {
        "labelEn": "Made by",
        "labelAr": "صنعها",
        "valueEn": "Karim Youssef",
        "valueAr": "كريم يوسف"
      }
    ],
    "badge": "best",
    "extra": {
      "creator": "c4"
    }
  },
  {
    "id": "h09",
    "category": "textiles",
    "icon": "Heart",
    "color": "#7A5C8A",
    "image": "https://images.pexels.com/photos/6580416/pexels-photo-6580416.jpeg?cs=tinysrgb&dpr=1&w=500",
    "price": 799.83,
    "nameEn": "Embroidered pillow",
    "nameAr": "وسادة مطرزة",
    "descEn": "A linen pillow cover embroidered with a palm motif, 45 by 45 cm",
    "descAr": "غطاء وسادة كتان مطرز بنقشة نخلة، 45 × 45 سم",
    "rating": 4.6,
    "reviews": 47,
    "stock": 10,
    "specs": [
      {
        "labelEn": "Size",
        "labelAr": "المقاس",
        "valueEn": "45 x 45 cm",
        "valueAr": "45 × 45 سم"
      },
      {
        "labelEn": "Material",
        "labelAr": "الخامة",
        "valueEn": "Linen",
        "valueAr": "كتان"
      },
      {
        "labelEn": "Motif",
        "labelAr": "النقشة",
        "valueEn": "Palm",
        "valueAr": "نخلة"
      },
      {
        "labelEn": "Made by",
        "labelAr": "صنعها",
        "valueEn": "Sara Adel",
        "valueAr": "سارة عادل"
      }
    ],
    "extra": {
      "creator": "c3"
    }
  },
  {
    "id": "h10",
    "category": "ceramics",
    "icon": "Flower",
    "color": "#8A5A44",
    "image": "https://images.pexels.com/photos/28867382/pexels-photo-28867382/free-photo-of-handcrafted-ceramic-vases-with-floral-designs.jpeg?cs=tinysrgb&dpr=1&w=500",
    "price": 399.57,
    "nameEn": "Small bud vase",
    "nameAr": "مزهرية صغيرة",
    "descEn": "A small bud vase for a single stem, glazed in soft green",
    "descAr": "مزهرية صغيرة لزهرة واحدة، مطلية بلون أخضر ناعم",
    "rating": 4.7,
    "reviews": 66,
    "stock": 21,
    "specs": [
      {
        "labelEn": "Height",
        "labelAr": "الارتفاع",
        "valueEn": "14 cm",
        "valueAr": "14 سم"
      },
      {
        "labelEn": "Material",
        "labelAr": "الخامة",
        "valueEn": "Stoneware",
        "valueAr": "خزف حجري"
      },
      {
        "labelEn": "Glaze",
        "labelAr": "الطلاء",
        "valueEn": "Soft green",
        "valueAr": "أخضر ناعم"
      },
      {
        "labelEn": "Made by",
        "labelAr": "صنعها",
        "valueEn": "Layla Hassan",
        "valueAr": "ليلى حسن"
      }
    ],
    "extra": {
      "creator": "c1"
    }
  },
  {
    "id": "h11",
    "category": "wood",
    "icon": "Bag",
    "color": "#5F7A54",
    "image": "https://images.pexels.com/photos/6611418/pexels-photo-6611418.jpeg?cs=tinysrgb&dpr=1&w=500",
    "price": 1399.23,
    "nameEn": "Walnut serving tray",
    "nameAr": "صينية تقديم جوز",
    "descEn": "A walnut tray with brass handles, sized for breakfast in bed",
    "descAr": "صينية جوز بمقابض نحاسية، بحجم مناسب لفطور في السرير",
    "rating": 4.9,
    "reviews": 31,
    "stock": 5,
    "specs": [
      {
        "labelEn": "Size",
        "labelAr": "المقاس",
        "valueEn": "45 x 30 cm",
        "valueAr": "45 × 30 سم"
      },
      {
        "labelEn": "Material",
        "labelAr": "الخامة",
        "valueEn": "Walnut, brass",
        "valueAr": "جوز، نحاس"
      },
      {
        "labelEn": "Handles",
        "labelAr": "المقابض",
        "valueEn": "Brass",
        "valueAr": "نحاس"
      },
      {
        "labelEn": "Made by",
        "labelAr": "صنعها",
        "valueEn": "Omar Nabil",
        "valueAr": "عمر نبيل"
      }
    ],
    "badge": "best",
    "extra": {
      "creator": "c2"
    }
  },
  {
    "id": "h12",
    "category": "paper",
    "icon": "Image",
    "color": "#6B5B3E",
    "image": "https://images.pexels.com/photos/9304500/pexels-photo-9304500.jpeg?cs=tinysrgb&dpr=1&w=500",
    "price": 349.11,
    "nameEn": "Pressed flower frame",
    "nameAr": "إطار زهور مجففة",
    "descEn": "Wildflowers pressed by hand and framed under glass, 20 by 25 cm",
    "descAr": "زهور برية مجففة يدويًا ومؤطرة تحت زجاج، 20 × 25 سم",
    "rating": 4.5,
    "reviews": 58,
    "stock": 14,
    "specs": [
      {
        "labelEn": "Size",
        "labelAr": "المقاس",
        "valueEn": "20 x 25 cm",
        "valueAr": "20 × 25 سم"
      },
      {
        "labelEn": "Flowers",
        "labelAr": "الزهور",
        "valueEn": "Wildflowers",
        "valueAr": "زهور برية"
      },
      {
        "labelEn": "Frame",
        "labelAr": "الإطار",
        "valueEn": "Oak, glass",
        "valueAr": "بلوط، زجاج"
      },
      {
        "labelEn": "Made by",
        "labelAr": "صنعها",
        "valueEn": "Sara Adel",
        "valueAr": "سارة عادل"
      }
    ],
    "badge": "new",
    "extra": {
      "creator": "c3"
    }
  }
]
export const CATEGORIES = [
  {
    "id": "all",
    "en": "All",
    "ar": "الكل"
  },
  {
    "id": "ceramics",
    "en": "Ceramics",
    "ar": "خزف"
  },
  {
    "id": "textiles",
    "en": "Textiles",
    "ar": "منسوجات"
  },
  {
    "id": "candles",
    "en": "Candles and soap",
    "ar": "شموع وصابون"
  },
  {
    "id": "jewelry",
    "en": "Jewelry",
    "ar": "مجوهرات"
  },
  {
    "id": "wood",
    "en": "Wood",
    "ar": "خشب"
  },
  {
    "id": "paper",
    "en": "Paper",
    "ar": "ورق"
  }
]
export const CREATORS: Creator[] = [
  {
    "id": "c1",
    "nameEn": "Layla Hassan",
    "nameAr": "ليلى حسن",
    "craftEn": "Ceramics",
    "craftAr": "خزف",
    "cityEn": "Cairo",
    "cityAr": "القاهرة",
    "bioEn": "Layla throws each piece by hand in her Cairo studio and glazes it in small batches",
    "bioAr": "تشكّل ليلى كل قطعة يدويًا في ورشتها بالقاهرة وتطليها بدفعات صغيرة",
    "icon": "Flower",
    "color": "#8A5A44"
  },
  {
    "id": "c2",
    "nameEn": "Omar Nabil",
    "nameAr": "عمر نبيل",
    "craftEn": "Woodwork",
    "craftAr": "أعمال خشبية",
    "cityEn": "Alexandria",
    "cityAr": "الإسكندرية",
    "bioEn": "Omar works with reclaimed olive wood and finishes every board with food safe oil",
    "bioAr": "يعمل عمر بخشب الزيتون المعاد تدويره ويشطّب كل لوح بزيت آمن للطعام",
    "icon": "Tree",
    "color": "#5F7A54"
  },
  {
    "id": "c3",
    "nameEn": "Sara Adel",
    "nameAr": "سارة عادل",
    "craftEn": "Textiles",
    "craftAr": "منسوجات",
    "cityEn": "Fayoum",
    "cityAr": "الفيوم",
    "bioEn": "Sara weaves on a wooden loom and dyes her cotton with natural indigo and madder",
    "bioAr": "تنسج سارة على نول خشبي وتصبغ قطنها بالنيلة الطبيعية والفوة",
    "icon": "Scissors",
    "color": "#7A5C8A"
  },
  {
    "id": "c4",
    "nameEn": "Karim Youssef",
    "nameAr": "كريم يوسف",
    "craftEn": "Candles and soap",
    "craftAr": "شموع وصابون",
    "cityEn": "Giza",
    "cityAr": "الجيزة",
    "bioEn": "Karim pours soy candles and cold process soap with scents from Egyptian herbs",
    "bioAr": "يسكب كريم شموع الصويا والصابون البارد بروائح من الأعشاب المصرية",
    "icon": "FlowerLotus",
    "color": "#B07A2A"
  }
]
export const BRANDS: string[] = []
