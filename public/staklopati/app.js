// SIMULATOR BOOT ANIMACIJA, IZBOR GRADA, KALKULATOR EKONOMIJE I EVIDENCIJA KANALA
document.addEventListener("DOMContentLoaded", () => {
  const bootOverlay = document.getElementById("bootOverlay");
  if (bootOverlay) {
    setTimeout(() => {
      bootOverlay.style.opacity = "0";
      setTimeout(() => {
        bootOverlay.style.display = "none";
      }, 400);
    }, 950);
  }

  if (document.getElementById("gradoviSlider")) {
    updateCalc();
  }

  // Evidencija dolaznog kanala (?ref=prdc | ?ref=kabinet | ?ref=linkedin)
  try {
    const params = new URLSearchParams(window.location.search);
    const refSource = params.get("ref");
    if (refSource) {
      sessionStorage.setItem("staklopati_partner_ref", refSource);
    }
  } catch (_) {
    // Tiha degradacija ako je storage blokiran
  }
});

function selectSimCity(btnEl, cityName) {
  const cityLabel = document.getElementById("simActiveCity");
  if (cityLabel) {
    cityLabel.innerText = `${cityName} · Lokalni centar`;
  }
  const allBtns = document.querySelectorAll(".sim-city-btn");
  allBtns.forEach((b) => b.classList.remove("active"));
  if (btnEl) {
    btnEl.classList.add("active");
  }
}

function switchTab(tabName) {
  const tabs = ["restorani", "chat", "radio", "oglasi"];
  tabs.forEach((t) => {
    const el = document.getElementById(`tab-${t}`);
    if (el) el.classList.remove("active");
  });

  const activeContent = document.getElementById(`tab-${tabName}`);
  if (activeContent) activeContent.classList.add("active");

  const btns = document.querySelectorAll(".tab-btn");
  btns.forEach((btn, idx) => {
    if (tabs[idx] === tabName) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });
}

function setRangeProgress(sliderEl) {
  if (!sliderEl) return;
  const min = parseFloat(sliderEl.min || "0");
  const max = parseFloat(sliderEl.max || "100");
  const val = parseFloat(sliderEl.value || "0");
  const pct = ((val - min) / (max - min)) * 100;
  sliderEl.style.setProperty("--progress", `${pct.toFixed(1)}%`);
}

function updateCalc() {
  const gradoviEl = document.getElementById("gradoviSlider");
  const restoraniEl = document.getElementById("restoraniSlider");
  if (!gradoviEl || !restoraniEl) return;

  setRangeProgress(gradoviEl);
  setRangeProgress(restoraniEl);

  const gradovi = parseInt(gradoviEl.value, 10);
  const premiumPerCity = parseInt(restoraniEl.value, 10);

  document.getElementById("gradoviValue").innerText = gradovi;
  document.getElementById("restoraniValue").innerText = premiumPerCity;

  // Jedinice ekonomije (Etapa 1, bez troškova kurirske flote):
  // AdMob po gradu ~ 225 EUR (Radio + Aplikacija zadržavanje)
  const admobTotal = gradovi * 225;

  // B2B lokalni baneri po gradu ~ 300 EUR
  const bannerTotal = gradovi * 300;

  // Istaknuti restorani ~ 50 EUR prosek
  const premiumTotal = gradovi * (premiumPerCity * 50);

  const mrr = admobTotal + bannerTotal + premiumTotal;
  const arr = mrr * 12;

  document.getElementById("admobRes").innerText = `${admobTotal.toLocaleString("sr-RS")} €`;
  document.getElementById("bannerRes").innerText = `${bannerTotal.toLocaleString("sr-RS")} €`;
  document.getElementById("premiumRes").innerText = `${premiumTotal.toLocaleString("sr-RS")} €`;
  document.getElementById("mrrRes").innerText = `${mrr.toLocaleString("sr-RS")} € / mesec`;
  document.getElementById("arrRes").innerText = `${arr.toLocaleString("sr-RS")} € / godišnje`;
}
