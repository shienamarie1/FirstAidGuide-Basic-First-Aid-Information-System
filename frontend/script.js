const sidebar = document.getElementById("sidebar");
const menuButton = document.getElementById("menuButton");
const overlay = document.getElementById("overlay");
const emergencyModal = document.getElementById("emergencyModal");
const emergencyButton = document.getElementById("emergencyButton");
const modalClose = document.getElementById("modalClose");
const searchInput = document.getElementById("searchInput");
const searchClear = document.getElementById("searchClear");
const searchStatus = document.getElementById("searchStatus");
const guideCards = [...document.querySelectorAll(".guide-card")];
const emptyState = document.getElementById("emptyState");
const guideModal = document.getElementById("guideModal");
const guideModalClose = document.getElementById("guideModalClose");
const checklistModal = document.getElementById("checklistModal");
const checklistModalClose = document.getElementById("checklistModalClose");
const checklistButton = document.getElementById("checklistButton");
const notificationButton = document.getElementById("notificationButton");
const notificationDropdown = document.getElementById("notificationDropdown");
const profileButton = document.getElementById("profileButton");
const profileDropdown = document.getElementById("profileDropdown");
const toast = document.getElementById("toast");
const profileModal = document.getElementById("profileModal");
const profileModalClose = document.getElementById("profileModalClose");
const settingsModal = document.getElementById("settingsModal");
const settingsModalClose = document.getElementById("settingsModalClose");
const savedGuidesModal = document.getElementById("savedGuidesModal");
const savedGuidesModalClose = document.getElementById("savedGuidesModalClose");
const plotTwistModal = document.getElementById("plotTwistModal");
const plotTwistModalClose = document.getElementById("plotTwistModalClose");
const plotTwistAction = document.getElementById("plotTwistAction");
const secondPlotTwistModal = document.getElementById("secondPlotTwistModal");
const secondPlotTwistModalClose = document.getElementById("secondPlotTwistModalClose");
const secondPlotTwistAction = document.getElementById("secondPlotTwistAction");
const saveGuideButton = document.getElementById("saveGuideButton");
let activeGuideId = null;

const guideKnowledge = {
  cpr: {
    title: "CPR & Chest Compressions",
    category: "Emergency",
    summary: "For someone who is unresponsive and not breathing normally.",
    steps: [
      "Call emergency services or ask someone else to call.",
      "Place the heel of your hand in the center of the chest and begin firm compressions.",
      "Push hard and fast at a depth and rate recommended by emergency professionals.",
      "Use an AED as soon as one is available and follow its prompts.",
    ],
  },
  bleeding: {
    title: "Bleeding & Wounds",
    category: "Injury",
    summary: "Control bleeding and protect a wound from infection.",
    steps: [
      "Apply firm, continuous pressure using clean cloth or gauze.",
      "Do not remove soaked dressings; add more layers on top if needed.",
      "Keep the injured area still and elevate it only if it does not cause more pain.",
      "For severe or uncontrolled bleeding, call emergency services immediately.",
    ],
  },
  burns: {
    title: "Burns",
    category: "Injury",
    summary: "Cool, cover, and assess burns before they cause further damage.",
    steps: [
      "Cool the burn with cool running water for at least 20 minutes.",
      "Remove jewelry or tight items only if they are not stuck to the burn.",
      "Cover the burn loosely with clean, non-fluffy material.",
      "Do not apply ice, creams, or adhesive dressings to the burn.",
    ],
  },
  choking: {
    title: "Choking",
    category: "Emergency",
    summary:
      "Recognize and respond to a blocked airway in adults and children.",
    steps: [
      "Ask if the person is choking and can speak or cough.",
      "If the person cannot cough or breathe, call emergency services.",
      "Give five back blows, followed by five abdominal thrusts, until the airway clears.",
      "If the person becomes unresponsive, begin CPR and use an AED if available.",
    ],
  },
  shock: {
    title: "Shock",
    category: "Emergency",
    summary:
      "Recognize warning signs and help maintain circulation until help arrives.",
    steps: [
      "Call emergency services if the person is pale, confused, breathing rapidly, or losing consciousness.",
      "Have the person lie down and keep them comfortable.",
      "Control severe bleeding and loosen tight clothing.",
      "Keep the person warm and do not give food or drink.",
    ],
  },
  fracture: {
    title: "Fractures & Sprains",
    category: "Injury",
    summary:
      "Support an injured limb and reduce movement until professional care is available.",
    steps: [
      "Keep the injured area still and avoid trying to straighten it.",
      "Apply a wrapped cold pack for up to 20 minutes.",
      "Support the limb with a pad or improvised splint only if movement can be reduced safely.",
      "Seek urgent care if circulation, sensation, or movement is reduced.",
    ],
  },
  allergy: {
    title: "Allergic Reactions",
    category: "Emergency",
    summary: "Respond quickly to a severe allergic reaction or anaphylaxis.",
    steps: [
      "Call emergency services immediately for facial swelling, wheezing, or trouble breathing.",
      "Help the person use their prescribed epinephrine auto-injector if available.",
      "Keep the person lying flat and on their side if they are vomiting.",
      "Use additional doses only according to the device instructions or emergency guidance.",
    ],
  },
  nosebleed: {
    title: "Nosebleeds",
    category: "Common",
    summary: "Control a nosebleed using forward posture and steady pressure.",
    steps: [
      "Sit upright and lean slightly forward to prevent blood from entering the throat.",
      "Pinch the soft part of the nose continuously for 10 minutes.",
      "Avoid blowing or probing the nose.",
      "Call for help if bleeding is heavy or does not stop after 20 minutes.",
    ],
  },
  heat: {
    title: "Heat Exhaustion",
    category: "Environmental",
    summary: "Recognize heat illness and cool the person promptly.",
    steps: [
      "Move the person to shade or a cool, air-conditioned place.",
      "Remove excess clothing and apply cool packs or damp cloths.",
      "Offer small sips of water if the person is fully alert.",
      "Call emergency services if consciousness decreases or symptoms worsen.",
    ],
  },
  hypothermia: {
    title: "Hypothermia",
    category: "Environmental",
    summary: "Prevent further heat loss and warm the person gradually.",
    steps: [
      "Move the person indoors or to a sheltered, warm area.",
      "Remove wet clothing and cover the person with blankets.",
      "Warm the center of the body first: chest, neck, head, and groin.",
      "Call emergency services and do not give alcohol or vigorous massage.",
    ],
  },
  poisoning: {
    title: "Poisoning",
    category: "Emergency",
    summary:
      "Keep the person safe and obtain specialist poison-control advice.",
    steps: [
      "Move away from the source of poison without risking your own exposure.",
      "Call emergency services or a poison center and provide the substance details.",
      "Do not induce vomiting unless instructed by a professional.",
      "Keep the packaging and follow the emergency responder's instructions.",
    ],
  },
  seizure: {
    title: "Seizures",
    category: "Emergency",
    summary: "Protect someone during a seizure and monitor recovery.",
    steps: [
      "Protect the person from nearby hazards and clear hard objects away.",
      "Place something soft under the head and turn the person onto their side after movement stops.",
      "Do not restrain the person or place anything in their mouth.",
      "Call emergency services if the seizure lasts more than five minutes or the person is injured.",
    ],
  },
};

function setMenu(open) {
  sidebar.classList.toggle("open", open);
  overlay.classList.toggle("visible", open);
  menuButton.setAttribute("aria-expanded", String(open));
}

function setModal(open) {
  emergencyModal.classList.toggle("visible", open);
  overlay.classList.toggle("visible", open);
  if (open) modalClose.focus();
}

function setGuideModal(open, guideId) {
  if (open) {
    const guide = guideKnowledge[guideId];
    if (!guide) return;
    activeGuideId = guideId;
    document.getElementById("guideModalCategory").textContent = guide.category;
    document.getElementById("guideModalTitle").textContent = guide.title;
    document.getElementById("guideModalSummary").textContent = guide.summary;
    document.getElementById("guideModalSteps").innerHTML = guide.steps
      .map((step) => `<li>${step}</li>`)
      .join("");
    const saved = getSavedGuides();
    saveGuideButton.textContent = saved.includes(guideId)
      ? "Remove from saved guides"
      : "Save guide";
    saveGuideButton.classList.toggle("saved", saved.includes(guideId));
  }
  guideModal.classList.toggle("visible", open);
  overlay.classList.toggle("visible", open);
  if (open) guideModalClose.focus();
}

function setChecklistModal(open) {
  checklistModal.classList.toggle("visible", open);
  overlay.classList.toggle("visible", open);
  if (open) checklistModalClose.focus();
}

function setProfileModal(open) {
  if (open) {
    const profile = getProfile();
    document.getElementById("displayNameInput").value = profile.name;
    document.getElementById("emailInput").value = profile.email;
    document.getElementById("accountPreference").value = profile.preference;
  }
  profileModal.classList.toggle("visible", open);
  overlay.classList.toggle("visible", open);
  if (open) profileModalClose.focus();
}

function setSettingsModal(open) {
  if (open) {
    const settings = getSettings();
    document.getElementById("themeSetting").value = settings.theme;
    document.getElementById("reduceMotionSetting").checked =
      settings.reduceMotion;
    document.getElementById("notificationsSetting").checked =
      settings.notifications;
    document.getElementById("kitReminderSetting").checked =
      settings.kitReminder;
    document.getElementById("emergencyNumberSetting").value =
      settings.emergencyNumber;
    document.getElementById("confirmCallSetting").checked =
      settings.confirmCall;
  }
  settingsModal.classList.toggle("visible", open);
  overlay.classList.toggle("visible", open);
  if (open) settingsModalClose.focus();
}

function getSettings() {
  const defaults = {
    theme: "light",
    reduceMotion: false,
    notifications: true,
    kitReminder: true,
    emergencyNumber: "911",
    confirmCall: true,
  };
  try {
    return {
      ...defaults,
      ...JSON.parse(localStorage.getItem("firstAidSettings") || "{}"),
    };
  } catch {
    return defaults;
  }
}

function applySettings(settings) {
  document.body.classList.remove("theme-soft", "theme-dark", "reduce-motion");
  if (settings.theme === "soft") document.body.classList.add("theme-soft");
  if (settings.theme === "dark") document.body.classList.add("theme-dark");
  if (settings.reduceMotion) document.body.classList.add("reduce-motion");
  document.querySelector(".call-button").href =
    `tel:${settings.emergencyNumber}`;
}

function getSavedGuides() {
  try {
    return JSON.parse(localStorage.getItem("firstAidSavedGuides") || "[]");
  } catch {
    return [];
  }
}

function setSavedGuides(ids) {
  localStorage.setItem("firstAidSavedGuides", JSON.stringify(ids));
  updateNotifications();
}

function setSavedGuidesModal(open) {
  if (open) renderSavedGuides();
  savedGuidesModal.classList.toggle("visible", open);
  overlay.classList.toggle("visible", open);
  if (open) savedGuidesModalClose.focus();
}

function setPlotTwistModal(open) {
  plotTwistModal.classList.toggle("visible", open);
  overlay.classList.toggle("visible", open);
  if (open) plotTwistModalClose.focus();
}

function setSecondPlotTwistModal(open) {
  secondPlotTwistModal.classList.toggle("visible", open);
  overlay.classList.toggle("visible", open);
  if (open) secondPlotTwistModalClose.focus();
}

let brandClickCount = 0;
let secretWord = "";
let guideViewCount = 0;

function activateSecondPlotTwist() {
  if (localStorage.getItem("secondPlotTwistSeen") === "true") return;
  localStorage.setItem("secondPlotTwistSeen", "true");
  document.body.classList.add("emergency-override");
  setSecondPlotTwistModal(true);
  window.setTimeout(() => {
    document.body.classList.remove("emergency-override");
  }, 8000);
}

function renderSavedGuides() {
  const list = document.getElementById("savedGuidesList");
  const ids = getSavedGuides();
  if (!ids.length) {
    list.innerHTML =
      '<div class="saved-guide-empty">No saved guides yet. Open a guide and choose “Save guide”.</div>';
    return;
  }
  list.innerHTML = ids
    .map((id) => {
      const guide = guideKnowledge[id];
      return `<div class="saved-guide-item">
      <div><strong>${guide.title}</strong><small>${guide.category} guide</small></div>
      <div class="saved-guide-actions">
        <button type="button" data-open-guide="${id}">Open</button>
        <button type="button" data-remove-guide="${id}">Remove</button>
      </div>
    </div>`;
    })
    .join("");

  list.querySelectorAll("[data-open-guide]").forEach((button) => {
    button.addEventListener("click", () => {
      setSavedGuidesModal(false);
      setGuideModal(true, button.dataset.openGuide);
    });
  });
  list.querySelectorAll("[data-remove-guide]").forEach((button) => {
    button.addEventListener("click", () => {
      setSavedGuides(
        getSavedGuides().filter((id) => id !== button.dataset.removeGuide),
      );
      renderSavedGuides();
      showToast("Guide removed");
    });
  });
}

function getProfile() {
  try {
    return {
      name: "Jamie Miles",
      email: "",
      preference: "personal",
      ...JSON.parse(localStorage.getItem("firstAidProfile") || "{}"),
    };
  } catch {
    return { name: "Jamie Miles", email: "", preference: "personal" };
  }
}

function initials(name) {
  return (
    name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join("") || "JM"
  );
}

function updateProfileDisplay(profile) {
  document.querySelector(".profile-text strong").textContent = profile.name;
  document.querySelector(".profile-text small").textContent =
    profile.preference === "personal"
      ? "Personal account"
      : profile.preference === "family"
        ? "Family account"
        : "Student account";
  document.querySelector(".avatar").textContent = initials(profile.name);
  document.querySelector(".profile-modal-avatar").textContent = initials(
    profile.name,
  );
  document.getElementById("profileModalName").textContent = profile.name;
  const greetingName = document.querySelector(".welcome-row h1");
  if (greetingName)
    greetingName.textContent = `Good morning, ${profile.name.split(/\s+/)[0]}`;
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("visible");
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(
    () => toast.classList.remove("visible"),
    2400,
  );
}

function closeDropdowns() {
  notificationDropdown.classList.remove("open");
  profileDropdown.classList.remove("open");
  notificationButton.setAttribute("aria-expanded", "false");
  profileButton.setAttribute("aria-expanded", "false");
}

menuButton.addEventListener("click", () =>
  setMenu(!sidebar.classList.contains("open")),
);
overlay.addEventListener("click", () => {
  setMenu(false);
  setModal(false);
  setGuideModal(false);
  setChecklistModal(false);
  setProfileModal(false);
  setSettingsModal(false);
  setSavedGuidesModal(false);
  setPlotTwistModal(false);
  setSecondPlotTwistModal(false);
  closeDropdowns();
});
emergencyButton.addEventListener("click", () => {
  const settings = getSettings();
  if (settings.confirmCall) {
    setModal(true);
  } else {
    window.location.href = `tel:${settings.emergencyNumber}`;
  }
});
modalClose.addEventListener("click", () => setModal(false));
guideModalClose.addEventListener("click", () => setGuideModal(false));
checklistModalClose.addEventListener("click", () => setChecklistModal(false));
profileModalClose.addEventListener("click", () => setProfileModal(false));
settingsModalClose.addEventListener("click", () => setSettingsModal(false));
savedGuidesModalClose.addEventListener("click", () =>
  setSavedGuidesModal(false),
);
plotTwistModalClose.addEventListener("click", () => setPlotTwistModal(false));
plotTwistAction.addEventListener("click", () => {
  setPlotTwistModal(false);
  document.getElementById("guides").scrollIntoView({ behavior: "smooth" });
});
secondPlotTwistModalClose.addEventListener("click", () => {
  setSecondPlotTwistModal(false);
  document.body.classList.remove("emergency-override");
});
secondPlotTwistAction.addEventListener("click", () => {
  setSecondPlotTwistModal(false);
  document.body.classList.remove("emergency-override");
  document.getElementById("preparedness").scrollIntoView({ behavior: "smooth" });
});

document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    searchInput.focus();
  }
  if (/^[a-z]$/i.test(event.key)) {
    secretWord = (secretWord + event.key.toLowerCase()).slice(-5);
    if (secretWord === "twist") activateSecondPlotTwist();
  }
  if (event.key === "Escape") {
    setModal(false);
    setGuideModal(false);
    setChecklistModal(false);
    setProfileModal(false);
    setSettingsModal(false);
    setPlotTwistModal(false);
    setSecondPlotTwistModal(false);
    setMenu(false);
    closeDropdowns();
  }
});

function runGuideSearch() {
  const query = searchInput.value.trim().toLowerCase();
  if (query === "plot twist") {
    setPlotTwistModal(true);
    return;
  }
  if (query === "plot twist 2") {
    activateSecondPlotTwist();
    return;
  }
  const terms = query.split(/\s+/).filter(Boolean);
  let matches = 0;

  guideCards.forEach((card) => {
    const searchableText = [
      card.dataset.title,
      card.querySelector("h3")?.textContent,
      card.querySelector("p")?.textContent,
      card.querySelector(".guide-category")?.textContent,
    ]
      .join(" ")
      .toLowerCase();
    const matchesQuery = terms.every((term) => searchableText.includes(term));
    card.hidden = !matchesQuery;
    if (matchesQuery) matches += 1;
  });

  searchClear.hidden = !query;
  emptyState.classList.toggle("visible", matches === 0);
  searchStatus.textContent = query
    ? `${matches} ${matches === 1 ? "guide" : "guides"} found`
    : "";
  emptyState.innerHTML = query
    ? `No guides match “${searchInput.value.trim()}”. <button type="button" id="emptySearchClear">Clear search</button>`
    : "No guides match your search.";

  document
    .getElementById("emptySearchClear")
    ?.addEventListener("click", clearGuideSearch);
}

function clearGuideSearch() {
  searchInput.value = "";
  runGuideSearch();
  searchInput.focus();
}

searchInput.addEventListener("input", runGuideSearch);
searchClear.addEventListener("click", clearGuideSearch);

searchInput.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && searchInput.value) {
    event.preventDefault();
    clearGuideSearch();
  }
  if (event.key === "Enter") {
    if (searchInput.value.trim().toLowerCase() === "plot twist") {
      event.preventDefault();
      setPlotTwistModal(true);
      return;
    }
    const firstResult = guideCards.find((card) => !card.hidden);
    if (firstResult) {
      event.preventDefault();
      firstResult.click();
    }
  }
});

document.querySelectorAll(".nav-item").forEach((item) => {
  item.addEventListener("click", () => {
    document
      .querySelectorAll(".nav-item")
      .forEach((navItem) => navItem.classList.remove("active"));
    item.classList.add("active");

    const section = item.dataset.section;

    if (section === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (section === "emergency") {
      setModal(true);
    } else {
      const target = document.getElementById(section);

      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    }
    if (window.innerWidth <= 760) setMenu(false);
  });
});

document.getElementById("exploreButton").addEventListener("click", () => {
  document.getElementById("guides").scrollIntoView({ behavior: "smooth" });
});

document.getElementById("brandLogo").addEventListener("click", (event) => {
  event.preventDefault();
  brandClickCount += 1;
  if (brandClickCount === 3) activateSecondPlotTwist();
});

document.getElementById("viewAllButton").addEventListener("click", () => {
  searchInput.value = "";
  searchInput.dispatchEvent(new Event("input"));
  document.getElementById("guides").scrollIntoView({ behavior: "smooth" });
});

const guideIds = [
  "cpr",
  "bleeding",
  "burns",
  "choking",
  "shock",
  "fracture",
  "allergy",
  "nosebleed",
  "heat",
  "hypothermia",
  "poisoning",
  "seizure",
];
guideCards.forEach((card, index) => {
  card.addEventListener("click", () => {
    guideViewCount += 1;
    if (guideViewCount === 3) activateSecondPlotTwist();
    setGuideModal(true, guideIds[index]);
  });
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setGuideModal(true, guideIds[index]);
    }
  });
});

checklistButton.addEventListener("click", () => setChecklistModal(true));

const checklistInputs = [...document.querySelectorAll("#checklistItems input")];
const savedKit = JSON.parse(localStorage.getItem("firstAidKit") || "[]");

checklistInputs.forEach((input) => {
  input.checked = savedKit.includes(input.value);
  input.addEventListener("change", updateKitProgress);
});

function updateKitProgress() {
  const checked = checklistInputs.filter((input) => input.checked);
  const percent = (checked.length / checklistInputs.length) * 100;
  document.getElementById("kitProgressBar").style.width = `${percent}%`;
  document.getElementById("kitProgressText").textContent =
    `${checked.length} of ${checklistInputs.length} ready`;
  localStorage.setItem(
    "firstAidKit",
    JSON.stringify(checked.map((input) => input.value)),
  );
  updateNotifications();
}

updateKitProgress();

notificationButton.addEventListener("click", (event) => {
  event.stopPropagation();
  const open = !notificationDropdown.classList.contains("open");
  closeDropdowns();
  notificationDropdown.classList.toggle("open", open);
  notificationButton.setAttribute("aria-expanded", String(open));
});

profileButton.addEventListener("click", (event) => {
  event.stopPropagation();
  const open = !profileDropdown.classList.contains("open");
  closeDropdowns();
  profileDropdown.classList.toggle("open", open);
  profileButton.setAttribute("aria-expanded", String(open));
});

document.getElementById("markReadButton").addEventListener("click", () => {
  document.getElementById("notificationDot").hidden = true;
  localStorage.setItem("firstAidNotificationsRead", "true");
  notificationDropdown.classList.remove("open");
  notificationButton.setAttribute("aria-expanded", "false");
  showToast("Notifications marked as read");
});

document.querySelectorAll("[data-profile-action]").forEach((button) => {
  button.addEventListener("click", () => {
    closeDropdowns();
    if (button.dataset.profileAction === "profile") {
      setProfileModal(true);
      return;
    }
    if (button.dataset.profileAction === "saved") {
      setSavedGuidesModal(true);
      return;
    }
    if (button.dataset.profileAction === "settings") {
      setSettingsModal(true);
      return;
    }
  });
});

document.getElementById("profileForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const profile = {
    name: document.getElementById("displayNameInput").value.trim(),
    email: document.getElementById("emailInput").value.trim(),
    preference: document.getElementById("accountPreference").value,
  };
  localStorage.setItem("firstAidProfile", JSON.stringify(profile));
  updateProfileDisplay(profile);
  setProfileModal(false);
  showToast("Profile saved");
});

updateProfileDisplay(getProfile());

document.querySelector(".settings-button").addEventListener("click", () => {
  setSettingsModal(true);
});

document.getElementById("settingsForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const settings = {
    theme: document.getElementById("themeSetting").value,
    reduceMotion: document.getElementById("reduceMotionSetting").checked,
    notifications: document.getElementById("notificationsSetting").checked,
    kitReminder: document.getElementById("kitReminderSetting").checked,
    emergencyNumber:
      document.getElementById("emergencyNumberSetting").value.trim() || "911",
    confirmCall: document.getElementById("confirmCallSetting").checked,
  };
  localStorage.setItem("firstAidSettings", JSON.stringify(settings));
  applySettings(settings);
  localStorage.removeItem("firstAidNotificationsRead");
  updateNotifications();
  setSettingsModal(false);
  showToast("Settings saved");
});

document.getElementById("resetSettingsButton").addEventListener("click", () => {
  localStorage.removeItem("firstAidSettings");
  applySettings(getSettings());
  setSettingsModal(true);
  showToast("Settings reset");
});

applySettings(getSettings());

saveGuideButton.addEventListener("click", () => {
  if (!activeGuideId) return;
  const saved = getSavedGuides();
  const alreadySaved = saved.includes(activeGuideId);
  setSavedGuides(
    alreadySaved
      ? saved.filter((id) => id !== activeGuideId)
      : [...saved, activeGuideId],
  );
  saveGuideButton.textContent = alreadySaved
    ? "Save guide"
    : "Remove from saved guides";
  saveGuideButton.classList.toggle("saved", !alreadySaved);
  showToast(alreadySaved ? "Guide removed" : "Guide saved");
});

function updateNotifications() {
  const settings = getSettings();
  const notifications = [];
  if (!settings.notifications) {
    notificationDropdown.querySelector("#notificationList").innerHTML =
      '<div class="notification-item"><strong>Notifications disabled</strong><small>Enable app notifications in Settings.</small></div>';
    document.getElementById("notificationDot").hidden = true;
    return;
  }

  const kitCount = [
    ...document.querySelectorAll("#checklistItems input"),
  ].filter((input) => input.checked).length;
  const kitTotal = document.querySelectorAll("#checklistItems input").length;
  if (settings.kitReminder && kitCount < kitTotal) {
    notifications.push({
      title: "Emergency kit checklist",
      text: `${kitCount} of ${kitTotal} essentials are ready.`,
      time: "Updated now",
    });
  }
  if (getSavedGuides().length) {
    notifications.push({
      title: "Saved guides available",
      text: `${getSavedGuides().length} first aid guide${getSavedGuides().length === 1 ? "" : "s"} in your collection.`,
      time: "Updated now",
    });
  }
  if (!notifications.length) {
    notifications.push({
      title: "You are prepared",
      text: "No urgent preparation reminders.",
      time: "Updated now",
    });
  }

  notificationDropdown.querySelector("#notificationList").innerHTML =
    notifications
      .map(
        (item) =>
          `<div class="notification-item"><strong>${item.title}</strong>${item.text}<br><small>${item.time}</small></div>`,
      )
      .join("");

  const hasUnread =
    localStorage.getItem("firstAidNotificationsRead") !== "true";
  document.getElementById("notificationDot").hidden = !hasUnread;
}

notificationButton.addEventListener("click", updateNotifications);
updateNotifications();

document.querySelectorAll(".symptom-option").forEach((button) => {
  button.addEventListener("click", async () => {
    const guideBySymptom = {
      breathing: "cpr",
      bleeding: "bleeding",
      burn: "burns",
      choking: "choking",
      allergy: "allergy",
      heat: "heat",
    };
    let guideId = guideBySymptom[button.dataset.symptom];
    try {
      const response = await fetch(
        `../src/prolog_api.php?action=triage&symptoms=${encodeURIComponent(button.dataset.symptom)}`,
      );
      if (response.ok) {
        const result = await response.json();
        if (result.guide && result.guide !== "general") {
          guideId = result.guide;
          showToast(
            result.status === "urgent"
              ? "SWI-Prolog marked this as urgent"
              : "SWI-Prolog found a matching guide",
          );
        }
      }
    } catch {
      showToast("SWI-Prolog unavailable; using the built-in guide");
    }
    setGuideModal(true, guideId);
  });
});

document.addEventListener("click", (event) => {
  if (!event.target.closest(".topbar-popover")) closeDropdowns();
});
