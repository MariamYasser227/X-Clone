import { notificationData } from "./notificationData.js"; 

export function initNotificationsPage() {
  console.log("initNotificationsPage called ✅");

  const notifContainer = document.getElementById("notificationFeed");
  const notifTabs = document.querySelectorAll(".allSec, .VerifiedSec, .mentionSec");

  console.log("notifContainer:", notifContainer);
  console.log("tabs count:", notifTabs.length);

  if (!notifContainer) return;

  function render(type) {
    console.log("render:", type);
    notifContainer.innerHTML = notificationData[type] || "";
  }

  notifTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tab.parentElement.querySelector(".active")?.classList.remove("active");
      tab.classList.add("active");

      if (tab.classList.contains("allSec")) render("all");
      else if (tab.classList.contains("VerifiedSec")) render("verified");
      else if (tab.classList.contains("mentionSec")) render("mentions");
    });
  });

  render("all"); 
}
