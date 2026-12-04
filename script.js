let currentLang = "te";
let activeCategory = null;

const translations = {
  te: {
    shopTitle: "సుమలత ఫ్యాన్సీ సెంటర్",
    shopSubtitle: "మెయిన్ సెంటర్, నూజండ్ల — అన్నీ ఒకే చోట",
    welcomeBtn: "షాప్ వివరాలు చూడండి",
    aboutHeading: "మా దుకాణం వివరాలు",
    addressHTML: "📍 <strong>చిరునామా:</strong> మెయిన్ సెంటర్, నూజండ్ల, 522660, గుంటూరు జిల్లా",
    mapsBtn: "🗺️ Google Maps లో దారి చూడండి",
    phoneHTML: "📞 <strong>ఫోన్ నంబర్లు:</strong> 7036340874, 9985512267",
    hoursHTML: "🕒 <strong>సమయం:</strong> ఉదయం 8:00 నుండి రాత్రి 10:00 వరకు",
    thanksText: "ధన్యవాదాలు! మళ్లీ రండి ❤️",
    shareBtn: "📤 వాట్సాప్‌లో షేర్ చేయండి",
    contactHeading: "మమ్మల్ని సంప్రదించండి",
    callBtn1: "📞 కాల్ చేయండి: 7036340874",
    callBtn2: "📞 కాల్ చేయండి: 9985512267",
    defaultTitle: "సుమలత ఫ్యాన్సీ సెంటర్‌కు స్వాగతం!",
    defaultText: "వివరాల కోసం పైన ఏదైనా కేటగిరీ కార్డ్ నొక్కండి.",
    defaultWaBtn: "💬 వాట్సాప్‌లో అడగండి",
    defaultWaMsg: "నమస్కారం సుమలత ఫ్యాన్సీ సెంటర్, నూజండ్ల — నాకు షాప్ వివరాలు కావాలి.",
    categories: {
      grocery: {
        cardTitle: "🛒 కిరాణా సామాగ్రి",
        cardSub: "నిత్యావసర సరుకులు",
        detailTitle: "🛒 కిరాణా & నిత్యావసర సరుకులు",
        detailText: "బియ్యం, పప్పులు, వంట నూనెలు, మసాలాలు, సబ్బులు, డిటర్జెంట్లు మరియు ఇంటికి అవసరమైన అన్ని తాజా కిరాణా వస్తువులు సరసమైన ధరలకు లభిస్తాయి.",
        waBtn: "💬 కిరాణా గురించి వాట్సాప్‌లో అడగండి",
        waMsg: "నమస్కారం, సుమలత ఫ్యాన్సీ సెంటర్ — నాకు కిరాణా సరుకుల వివరాలు కావాలి."
      },
      fancy: {
        cardTitle: "✨ ఫ్యాన్సీ వస్తువులు",
        cardSub: "బ్యాంగిల్స్, గిఫ్ట్స్ & అలంకరణ",
        detailTitle: "✨ ఫ్యాన్సీ & గిఫ్ట్ ఐటమ్స్",
        detailText: "గాజులు, హెయిర్ యాక్సెసరీస్, కాస్మెటిక్స్, బర్త్‌డే గిఫ్ట్ ఐటమ్స్ మరియు పండుగ అలంకరణ వస్తువులు అందుబాటులో ఉన్నాయి.",
        waBtn: "💬 ఫ్యాన్సీ ఐటమ్స్ గురించి అడగండి",
        waMsg: "నమస్కారం, సుమలత ఫ్యాన్సీ సెంటర్ — నాకు ఫ్యాన్సీ/గిఫ్ట్ ఐటమ్స్ వివరాలు కావాలి."
      },
      coolDrinks: {
        cardTitle: "🥤 కూల్ డ్రింక్స్",
        cardSub: "శీతల పానీయాలు & ఐస్ క్రీమ్స్",
        detailTitle: "🥤 కూల్ డ్రింక్స్ & రిఫ్రెష్‌మెంట్స్",
        detailText: "అన్ని రకాల కూల్ డ్రింక్స్, మినరల్ వాటర్ బాటిల్స్, జ్యూస్‌లు, లస్సీ మరియు ఐస్ క్రీమ్స్ ఎల్లప్పుడూ చల్లగా లభిస్తాయి.",
        waBtn: "💬 కూల్ డ్రింక్స్ గురించి అడగండి",
        waMsg: "నమస్కారం, సుమలత ఫ్యాన్సీ సెంటర్ — కూల్ డ్రింక్స్ అందుబాటు గురించి తెలుసుకోవాలి."
      },
      sbiPoint: {
        cardTitle: "🏦 SBI పాయింట్",
        cardSub: "నగదు విత్‌డ్రా & బ్యాంకింగ్",
        detailTitle: "🏦 SBI కస్టమర్ సర్వీస్ పాయింట్",
        detailText: "ఆధార్ కార్డ్ / ATM ద్వారా నగదు విత్‌డ్రా, నగదు డిపాజిట్, మనీ ట్రాన్స్‌ఫర్ మరియు బ్యాలెన్స్ చెక్ సేవలు సురక్షితంగా అందించబడతాయి.",
        waBtn: "💬 SBI పాయింట్ సేవల గురించి అడగండి",
        waMsg: "నమస్కారం, సుమలత ఫ్యాన్సీ సెంటర్ — SBI పాయింట్ సేవల గురించి వివరాలు కావాలి."
      },
      recharges: {
        cardTitle: "📱 రీఛార్జ్‌లు",
        cardSub: "మొబైల్ & DTH రీఛార్జ్‌లు",
        detailTitle: "📱 మొబైల్ & DTH రీఛార్జ్‌లు",
        detailText: "Jio, Airtel, Vi, BSNL మొబైల్ రీఛార్జ్‌లు, అన్ని DTH రీఛార్జ్‌లు మరియు కరెంట్/ఫోన్ బిల్లు చెల్లింపులు వెంటనే చేయబడతాయి.",
        waBtn: "💬 రీఛార్జ్ కోసం వాట్సాప్ చేయండి",
        waMsg: "నమస్కారం, సుమలత ఫ్యాన్సీ సెంటర్ — నాకు మొబైల్/DTH రీఛార్జ్ చేయించుకోవాలి."
      },
      stationery: {
        cardTitle: "📚 స్టేషనరీ",
        cardSub: "బుక్స్, పెన్నులు & స్కూల్ ఐటమ్స్",
        detailTitle: "📚 స్కూల్ & ఆఫీస్ స్టేషనరీ",
        detailText: "నోట్‌బుక్స్, పెన్నులు, పెన్సిళ్లు, జామెట్రీ బాక్స్‌లు, చార్ట్ పేపర్లు మరియు విద్యార్థులకు అవసరమైన అన్ని స్టేషనరీ వస్తువులు లభిస్తాయి.",
        waBtn: "💬 స్టేషనరీ గురించి అడగండి",
        waMsg: "నమస్కారం, సుమలత ఫ్యాన్సీ సెంటర్ — నాకు స్టేషనరీ వస్తువుల వివరాలు కావాలి."
      }
    }
  },
  en: {
    shopTitle: "Sumalatha Fancy Centre",
    shopSubtitle: "Main Centre, Nuzendla — Everything Under One Roof",
    welcomeBtn: "View Shop Info",
    aboutHeading: "About Our Shop",
    addressHTML: "📍 <strong>Address:</strong> Main centre, Nuzendla, 522660, Guntur district",
    mapsBtn: "🗺️ Get Directions on Google Maps",
    phoneHTML: "📞 <strong>Contact:</strong> 7036340874, 9985512267",
    hoursHTML: "🕒 <strong>Opening Hours:</strong> 8:00 AM – 10:00 PM",
    thanksText: "Thank You! Visit Again ❤️",
    shareBtn: "📤 Share on WhatsApp",
    contactHeading: "Contact Us",
    callBtn1: "📞 Call 7036340874",
    callBtn2: "📞 Call 9985512267",
    defaultTitle: "Welcome to Sumalatha Fancy Centre!",
    defaultText: "Tap any category card above to view available items and services.",
    defaultWaBtn: "💬 Enquire on WhatsApp",
    defaultWaMsg: "Hello Sumalatha Fancy Centre, Nuzendla — I would like to know more about your shop.",
    categories: {
      grocery: {
        cardTitle: "🛒 Grocery",
        cardSub: "Daily Essentials",
        detailTitle: "🛒 Grocery & Daily Essentials",
        detailText: "Rice, pulses, cooking oils, spices, soaps, detergents, and all fresh household essentials available at fair prices.",
        waBtn: "💬 Enquire Grocery on WhatsApp",
        waMsg: "Hello Sumalatha Fancy Centre — I would like to enquire about grocery items."
      },
      fancy: {
        cardTitle: "✨ Fancy",
        cardSub: "Accessories & Gifts",
        detailTitle: "✨ Fancy & Gift Items",
        detailText: "Bangles, hair accessories, cosmetics, birthday gifts, and festive decorative items available in latest designs.",
        waBtn: "💬 Enquire Fancy Items on WhatsApp",
        waMsg: "Hello Sumalatha Fancy Centre — I would like to enquire about fancy and gift items."
      },
      coolDrinks: {
        cardTitle: "🥤 Cool Drinks",
        cardSub: "Refreshments & Ice Creams",
        detailTitle: "🥤 Cool Drinks & Refreshments",
        detailText: "Chilled soft drinks, mineral water bottles, fruit juices, lassi, and ice creams available throughout the day.",
        waBtn: "💬 Enquire Cool Drinks on WhatsApp",
        waMsg: "Hello Sumalatha Fancy Centre — I would like to check cool drinks availability."
      },
      sbiPoint: {
        cardTitle: "🏦 SBI Point",
        cardSub: "Cash Withdrawal & Banking",
        detailTitle: "🏦 SBI Customer Service Point",
        detailText: "Safe and quick Aadhaar / ATM cash withdrawal, cash deposit, money transfer, and balance enquiry services.",
        waBtn: "💬 Enquire SBI Point on WhatsApp",
        waMsg: "Hello Sumalatha Fancy Centre — I need details about SBI Point banking services."
      },
      recharges: {
        cardTitle: "📱 Recharges",
        cardSub: "Mobile & DTH Recharges",
        detailTitle: "📱 Mobile & DTH Recharges",
        detailText: "Instant Jio, Airtel, Vi, BSNL mobile recharges, all DTH recharges, and utility bill payments.",
        waBtn: "💬 Enquire Recharge on WhatsApp",
        waMsg: "Hello Sumalatha Fancy Centre — I need a mobile/DTH recharge."
      },
      stationery: {
        cardTitle: "📚 Stationery",
        cardSub: "Books & School Supplies",
        detailTitle: "📚 School & Office Stationery",
        detailText: "Notebooks, pens, pencils, geometry boxes, chart papers, and complete student and office stationery supplies.",
        waBtn: "💬 Enquire Stationery on WhatsApp",
        waMsg: "Hello Sumalatha Fancy Centre — I would like to enquire about stationery items."
      }
    }
  }
};

function setLanguage(lang) {
  currentLang = lang;
  const t = translations[lang];

  document.getElementById("btn-te").classList.toggle("active", lang === "te");
  document.getElementById("btn-en").classList.toggle("active", lang === "en");

  document.getElementById("shop-title").textContent = t.shopTitle;
  document.getElementById("shop-subtitle").textContent = t.shopSubtitle;
  document.getElementById("welcome-btn").textContent = t.welcomeBtn;

  document.getElementById("cat-grocery-title").textContent = t.categories.grocery.cardTitle;
  document.getElementById("cat-grocery-sub").textContent = t.categories.grocery.cardSub;
  document.getElementById("cat-fancy-title").textContent = t.categories.fancy.cardTitle;
  document.getElementById("cat-fancy-sub").textContent = t.categories.fancy.cardSub;
  document.getElementById("cat-drinks-title").textContent = t.categories.coolDrinks.cardTitle;
  document.getElementById("cat-drinks-sub").textContent = t.categories.coolDrinks.cardSub;
  document.getElementById("cat-sbi-title").textContent = t.categories.sbiPoint.cardTitle;
  document.getElementById("cat-sbi-sub").textContent = t.categories.sbiPoint.cardSub;
  document.getElementById("cat-recharge-title").textContent = t.categories.recharges.cardTitle;
  document.getElementById("cat-recharge-sub").textContent = t.categories.recharges.cardSub;
  document.getElementById("cat-stationery-title").textContent = t.categories.stationery.cardTitle;
  document.getElementById("cat-stationery-sub").textContent = t.categories.stationery.cardSub;

  document.getElementById("about-heading").textContent = t.aboutHeading;
  document.getElementById("address-text").innerHTML = t.addressHTML;
  document.getElementById("maps-btn").textContent = t.mapsBtn;
  document.getElementById("phone-text").innerHTML = t.phoneHTML;
  document.getElementById("hours-text").innerHTML = t.hoursHTML;
  document.getElementById("thanks-text").textContent = t.thanksText;

  document.getElementById("share-btn").textContent = t.shareBtn;
  document.getElementById("contact-heading").textContent = t.contactHeading;
  document.getElementById("call-btn-1").textContent = t.callBtn1;
  document.getElementById("call-btn-2").textContent = t.callBtn2;

  if (activeCategory) {
    showServiceInfo(activeCategory);
  } else {
    updateDefaultBox();
  }
}

function updateDefaultBox() {
  const t = translations[currentLang];
  document.getElementById("infoTitle").textContent = t.defaultTitle;
  document.getElementById("infoText").textContent = t.defaultText;
  const waLink = document.getElementById("whatsappLink");
  waLink.textContent = t.defaultWaBtn;
  waLink.href = "https://wa.me/917036340874?text=" + encodeURIComponent(t.defaultWaMsg);
}

function showServiceInfo(categoryKey) {
  activeCategory = categoryKey;
  const cat = translations[currentLang].categories[categoryKey];
  if (!cat) return;

  document.getElementById("infoTitle").textContent = cat.detailTitle;
  document.getElementById("infoText").textContent = cat.detailText;

  const waLink = document.getElementById("whatsappLink");
  waLink.textContent = cat.waBtn;
  waLink.href = "https://wa.me/917036340874?text=" + encodeURIComponent(cat.waMsg);

  const box = document.getElementById("infoBox");
  box.classList.remove("hidden");
  box.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function toggleWelcomeBox() {
  const box = document.getElementById("infoBox");
  if (!box.classList.contains("hidden") && activeCategory === null) {
    box.classList.add("hidden");
    return;
  }
  activeCategory = null;
  updateDefaultBox();
  box.classList.remove("hidden");
}

function closeInfoBox() {
  document.getElementById("infoBox").classList.add("hidden");
}
