const recipes = [
  {
    id: 1,
    image: require('../assets/images/images-1.jpg'),
    title: "Sarma",
    servings: 4,
    prepTime: 60,
    ingredients: [
      "asma yaprağı (Taze veya salamurada)",
      "pirinç",
      "soğan",
      "zeytinyağı",
      "çam fıstığı",
      "kuş üzümü",
      "nane",
      "maydanoz",
      "tuz",
      "karabiber",
      "limon (servis için)"
    ],
    description: "İç harcı pirinç, soğan, çam fıstığı ve kuş üzümlerinden oluşan, asma yapraklarına sarılarak pişirilen geleneksel bir meze/yemek."
  },
  {
    id: 2,
    image:require('../assets/images/images-2.jpg'),
    title: "Mantı",
    servings: 4,
    prepTime: 90,
    ingredients: [
      "un",
      "yumurta",
      "su",
      "kıyma (yağlı tercih edilir)",
      "soğan",
      "tuz",
      "karabiber",
      "yoğurt",
      "sarımsak",
      "tereyağı",
      "pul biber veya nane"
    ],
    description: "İçli hamur parçalarının küçük bohça şeklinde kapatılıp haşlandığı, sarımsaklı yoğurt ve yağlı sosla servis edilen Türk mutfağı klasiği."
  },
  {
    id: 3,
    image:require('../assets/images/images-3.jpg'),
    title: "Maş Fasulye Salatası",
    servings: 2,
    prepTime: 20,
    ingredients: [
      "haşlanmış maş fasulyesi",
      "nar taneleri",
      "greyfurt dilimleri",
      "maydanoz",
      "zeytinyağı",
      "limon suyu",
      "bal (isteğe bağlı, tat dengesi için)",
      "tuz",
      "karabiber"
    ],
    description: "Protein açısından zengin maş fasulyesini nar ve greyfurtun taze ekşiliğiyle birleştiren ferah ve besleyici bir salata."
  },
  {
    id: 4,
    image:require('../assets/images/images-4.jpg'),
    title: "Karnıyarık",
    servings: 4,
    prepTime: 50,
  ingredients: [
      "5 adet orta boy patlıcan",
      "250 gram kıyma",
      "1 adet soğan",
      "2 diş sarımsak",
      "2 adet domates",
      "2 yemek kaşığı domates salçası",
      "1/2 çay bardağı sıvı yağ",
      "Tuz",
      "Karabiber",
      "Maydanoz"
    ],
    description: "Patlıcanlar kızartılır, iç harç hazırlanır. Kızarmış patlıcanlar açılır ve kıymalı harç ile doldurulur. Üzerine domates dilimleri yerleştirilip fırında pişirilir."
  },
  {
    id: 5,
    image:require('../assets/images/images-5.jpg'),
    title: "Çikolatalı Kek",
    servings: 6,
    prepTime: 45,
    ingredients: [
      "un",
      "kakao",
      "şeker",
      "yumurta",
      "süt",
      "tereyağı veya sıvı yağ",
      "kabartma tozu",
      "vanilin",
      "isteğe bağlı çikolata parçacıkları"
    ],
    description: "Yumuşak dokulu, kakaolu klasik bir kek; kahve yanında ya da tatlı olarak servis edilmeye uygun."
  },
  {
    id: 6,
    image:require('../assets/images/images-6.jpg'),
    title: "Künefe",
    servings: 2,
    prepTime: 60,
    ingredients: [
      "tel kadayıf",
      "tuzsuz künefe peyniri (veya tuzsuz taze dil peyniri)",
      "tereyağı",
      "toz şeker",
      "su",
      "biraz limon suyu (şerbet için)",
      "isteğe bağlı Antep fıstığı (üzeri için)"
    ],
    description: "Tel kadayıfın peynirle buluştuğu, tereyağında çıtır çıtır kızartılıp şerbetle tatlandırılan sıcak bir tatlı; servis sırasında üzerine antep fıstığı serpilir."
  }
];


export default recipes;