const serviceDetails = {
  grocery: {
    title: "🛒 Grocery - Daily Needs",
    text: "Rice, pulses, cooking oils, spices, soaps, detergents, and all daily household essentials are available at fair prices."
  },
  fancy: {
    title: "💍 Fancy Items - Beautiful Accessories",
    text: "Bangles, hair clips, bindis, earrings, cosmetics, gift items, and festival accessories for all occasions."
  },
  drinks: {
    title: "🥤 Cool Drinks - Refreshments",
    text: "Chilled soft drinks, fruit juices, buttermilk, lassi, and packaged drinking water available all day."
  },
  sbi: {
    title: "🏦 SBI Point - Banking Services",
    text: "Cash deposit, cash withdrawal, balance enquiry, mini statement, and money transfer services available."
  },
  recharges: {
    title: "📱 Recharges - Mobile & DTH",
    text: "Instant prepaid mobile recharges, data packs, and DTH recharges for all networks."
  },
  stationery: {
    title: "📚 Stationery - School & Office Supplies",
    text: "Notebooks, pens, pencils, geometry boxes, chart papers, files, and exam essentials."
  }
};

function updateWhatsAppLink(messageText) {
  const waLink = document.getElementById("whatsappLink");
  if (!waLink) return;
  const encodedMsg = encodeURIComponent(messageText);
  waLink.href = `https://wa.me/917036340874?text=${encodedMsg}`;
}

function showServiceInfo(key) {
  const infoBox = document.getElementById("infoBox");
  const infoTitle = document.getElementById("infoTitle");
  const infoText = document.getElementById("infoText");

  const item = serviceDetails[key];
  if (!item) return;

  infoTitle.textContent = item.title;
  infoText.textContent = item.text;
  updateWhatsAppLink(`Hello Sumalatha Fancy Centre, I want details about ${item.title}.`);
  infoBox.classList.remove("hidden");
  infoBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function toggleWelcomeBox() {
  const infoBox = document.getElementById("infoBox");
  const infoTitle = document.getElementById("infoTitle");
  const infoText = document.getElementById("infoText");

  infoTitle.textContent = "🙏 Welcome to Sumalatha Fancy Centre!";
  infoText.textContent = "We serve Nuzendla with quality groceries, fancy items, cool drinks, stationery, mobile recharges, and SBI banking services from 8 AM to 10 PM.";
  updateWhatsAppLink("Hello Sumalatha Fancy Centre, I would like to know more about your shop services.");
  infoBox.classList.remove("hidden");
  infoBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function closeInfoBox() {
  document.getElementById("infoBox").classList.add("hidden");
}
function shareWebsite() {
  const siteUrl = window.location.href;
function shareWebsite() {
  const siteUrl = window.location.href;
  const shareText = "Sumalatha Fancy Centre - Nuzendla\nGrocery, Fancy Items, Cool Drinks, SBI Point, Recharges & Stationery\nTimings: 8 AM - 10 PM\nWebsite: " + siteUrl;
  const whatsappShareUrl = "https://wa.me/?text=" + encodeURIComponent(shareText);
  window.open(whatsappShareUrl, "_blank", "noopener,noreferrer");
}

}

