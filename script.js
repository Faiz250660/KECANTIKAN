/* ==========================================================================
   Nirmala Atelier — Client-Side Interactivity
   Pure vanilla JS: navigation, filters, lightbox, testimonials, estimator, FAQ
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const formatRupiah = (num) => {
    return "Rp " + Number(num || 0).toLocaleString("id-ID");
  };

  /* ------------------------------------------------------------------------
     1. Sticky Header Scroll State & Mobile Drawer
     ------------------------------------------------------------------------ */
  const header = document.getElementById("siteHeader");
  const menuToggle = document.getElementById("menuToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");

  const updateHeaderScroll = () => {
    header.classList.toggle("scrolled", window.scrollY > 36);
  };
  updateHeaderScroll();
  window.addEventListener("scroll", updateHeaderScroll, { passive: true });

  const toggleDrawer = (forceState) => {
    const isOpen = typeof forceState === "boolean" ? forceState : !mobileDrawer.classList.contains("open");
    mobileDrawer.classList.toggle("open", isOpen);
    menuToggle.classList.toggle("open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    mobileDrawer.setAttribute("aria-hidden", String(!isOpen));
    document.body.style.overflow = isOpen ? "hidden" : "";
  };

  menuToggle.addEventListener("click", () => toggleDrawer());
  mobileDrawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => toggleDrawer(false));
  });

  /* ------------------------------------------------------------------------
     2. Smooth Scroll Reveal via IntersectionObserver
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* ------------------------------------------------------------------------
     3. Service Category Filtering
     ------------------------------------------------------------------------ */
  const serviceFilterBtns = document.querySelectorAll("[data-service-filter]");
  const serviceCards = document.querySelectorAll(".service-card");

  serviceFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-service-filter");

      serviceFilterBtns.forEach((b) => {
        b.classList.toggle("active", b === btn);
        b.setAttribute("aria-selected", String(b === btn));
      });

      serviceCards.forEach((card) => {
        const match = target === "semua" || card.getAttribute("data-category") === target;
        card.classList.toggle("hidden-card", !match);
        if (match) {
          card.classList.add("is-visible");
        }
      });
    });
  });

  /* ------------------------------------------------------------------------
     4. Lookbook Gallery Filtering & Lightbox Modal
     ------------------------------------------------------------------------ */
  const galleryBtns = document.querySelectorAll("[data-gallery-filter]");
  const lookItems = document.querySelectorAll(".look-item");

  galleryBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-gallery-filter");

      galleryBtns.forEach((b) => {
        b.classList.toggle("active", b === btn);
        b.setAttribute("aria-selected", String(b === btn));
      });

      lookItems.forEach((item) => {
        const match = target === "semua" || item.getAttribute("data-look-cat") === target;
        item.classList.toggle("hidden-look", !match);
        if (match) item.classList.add("is-visible");
      });
    });
  });

  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxSubtitle = document.getElementById("lightboxSubtitle");
  const lightboxDesc = document.getElementById("lightboxDesc");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxBackdrop = document.getElementById("lightboxBackdrop");
  const lightboxCta = document.getElementById("lightboxCta");
  const clientNotes = document.getElementById("clientNotes");

  const openLightbox = (item) => {
    const img = item.querySelector("img");
    lightboxImg.src = img.currentSrc || img.src;
    lightboxImg.alt = img.alt;
    lightboxTitle.textContent = item.getAttribute("data-title") || "";
    lightboxSubtitle.textContent = item.getAttribute("data-subtitle") || "";
    lightboxDesc.textContent = item.getAttribute("data-detail") || "";
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    lightbox.hidden = true;
    document.body.style.overflow = "";
  };

  lookItems.forEach((item) => {
    item.addEventListener("click", () => openLightbox(item));
  });

  lightboxClose.addEventListener("click", closeLightbox);
  lightboxBackdrop.addEventListener("click", closeLightbox);

  lightboxCta.addEventListener("click", () => {
    const title = lightboxTitle.textContent;
    if (title && clientNotes) {
      clientNotes.value = `Tertarik dengan referensi look: "${title}". `;
    }
    closeLightbox();
  });

  /* ------------------------------------------------------------------------
     5. Testimonial Slider
     ------------------------------------------------------------------------ */
  const slides = document.querySelectorAll(".testimonial-slide");
  const dots = document.querySelectorAll("#testimonialDots .dot");
  const prevBtn = document.getElementById("prevTestimonial");
  const nextBtn = document.getElementById("nextTestimonial");
  let currentSlide = 0;

  const showSlide = (idx) => {
    currentSlide = (idx + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle("active", i === currentSlide));
    dots.forEach((d, i) => d.classList.toggle("active", i === currentSlide));
  };

  prevBtn.addEventListener("click", () => showSlide(currentSlide - 1));
  nextBtn.addEventListener("click", () => showSlide(currentSlide + 1));
  dots.forEach((dot) => {
    dot.addEventListener("click", () => showSlide(Number(dot.getAttribute("data-index"))));
  });

  /* ------------------------------------------------------------------------
     6. Booking Estimator, Package Pre-Select & Receipt Modal
     ------------------------------------------------------------------------ */
  const serviceSelect = document.getElementById("serviceSelect");
  const locationSelect = document.getElementById("locationSelect");
  const extraPeopleInput = document.getElementById("extraPeople");
  const addonTrial = document.getElementById("addonTrial");
  const addonTouchup = document.getElementById("addonTouchup");
  const eventDate = document.getElementById("eventDate");

  const estPackageName = document.getElementById("estPackageName");
  const estPackagePrice = document.getElementById("estPackagePrice");
  const estLocationRow = document.getElementById("estLocationRow");
  const estLocationName = document.getElementById("estLocationName");
  const estLocationPrice = document.getElementById("estLocationPrice");
  const estExtraRow = document.getElementById("estExtraRow");
  const estExtraName = document.getElementById("estExtraName");
  const estExtraPrice = document.getElementById("estExtraPrice");
  const estTrialRow = document.getElementById("estTrialRow");
  const estTouchupRow = document.getElementById("estTouchupRow");
  const estTotal = document.getElementById("estTotal");
  const estDP = document.getElementById("estDP");

  const EXTRA_PERSON_PRICE = 750000;

  // Set minimum event date to today
  const todayIso = new Date().toISOString().split("T")[0];
  eventDate.min = todayIso;

  const calculateEstimate = () => {
    const pkgOption = serviceSelect.options[serviceSelect.selectedIndex];
    const pkgPrice = Number(pkgOption.getAttribute("data-price")) || 0;
    const pkgLabel = pkgOption.getAttribute("data-label") || pkgOption.textContent;

    const locOption = locationSelect.options[locationSelect.selectedIndex];
    const locPrice = Number(locOption.getAttribute("data-price")) || 0;
    const locLabel = locOption.getAttribute("data-label") || locOption.textContent;

    const extraCount = Math.max(0, Math.min(10, Number(extraPeopleInput.value) || 0));
    const extraPrice = extraCount * EXTRA_PERSON_PRICE;

    const trialPrice = addonTrial.checked ? Number(addonTrial.value) : 0;
    const touchupPrice = addonTouchup.checked ? Number(addonTouchup.value) : 0;

    const total = pkgPrice + locPrice + extraPrice + trialPrice + touchupPrice;
    const dp = Math.round(total * 0.5);

    estPackageName.textContent = pkgLabel;
    estPackagePrice.textContent = formatRupiah(pkgPrice);

    estLocationRow.hidden = locPrice === 0;
    estLocationName.textContent = locLabel;
    estLocationPrice.textContent = formatRupiah(locPrice);

    estExtraRow.hidden = extraCount === 0;
    estExtraName.textContent = `Rias Tambahan (${extraCount} orang)`;
    estExtraPrice.textContent = formatRupiah(extraPrice);

    estTrialRow.hidden = !addonTrial.checked;
    estTouchupRow.hidden = !addonTouchup.checked;

    estTotal.textContent = formatRupiah(total);
    estDP.textContent = formatRupiah(dp);

    return { pkgLabel, pkgPrice, locLabel, locPrice, extraCount, extraPrice, trialPrice, touchupPrice, total, dp };
  };

  [serviceSelect, locationSelect, extraPeopleInput, addonTrial, addonTouchup].forEach((el) => {
    el.addEventListener("change", calculateEstimate);
    el.addEventListener("input", calculateEstimate);
  });
  calculateEstimate();

  // Clicking "Pilih Paket Ini" scrolls smoothly to form and selects it
  document.querySelectorAll(".select-package-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const pkgVal = btn.getAttribute("data-select-package");
      serviceSelect.value = pkgVal;
      calculateEstimate();
      document.getElementById("reservasi").scrollIntoView({ behavior: "smooth" });
      serviceSelect.focus({ preventScroll: true });
    });
  });

  /* Form submission & receipt modal */
  const bookingForm = document.getElementById("bookingForm");
  const formError = document.getElementById("formError");
  const receiptModal = document.getElementById("receiptModal");
  const receiptSummary = document.getElementById("receiptSummary");
  const receiptClose = document.getElementById("receiptClose");
  const receiptBackdrop = document.getElementById("receiptBackdrop");
  const receiptDoneBtn = document.getElementById("receiptDoneBtn");
  const sendWaBtn = document.getElementById("sendWaBtn");

  const closeReceipt = () => {
    receiptModal.hidden = true;
    document.body.style.overflow = "";
  };

  receiptClose.addEventListener("click", closeReceipt);
  receiptBackdrop.addEventListener("click", closeReceipt);
  receiptDoneBtn.addEventListener("click", closeReceipt);

  bookingForm.addEventListener("submit", (e) => {
    e.preventDefault();
    formError.textContent = "";

    const name = document.getElementById("clientName").value.trim();
    const phone = document.getElementById("clientPhone").value.trim();
    const dateVal = eventDate.value;
    const notes = clientNotes.value.trim();

    if (!name || name.length < 2) {
      formError.textContent = "Mohon lengkapi nama lengkap Anda terlebih dahulu.";
      document.getElementById("clientName").focus();
      return;
    }
    if (!phone || phone.replace(/\D/g, "").length < 9) {
      formError.textContent = "Mohon masukkan nomor WhatsApp yang aktif.";
      document.getElementById("clientPhone").focus();
      return;
    }
    if (!dateVal) {
      formError.textContent = "Mohon pilih tanggal acara Anda.";
      eventDate.focus();
      return;
    }

    const est = calculateEstimate();
    const formattedDate = new Date(dateVal + "T00:00:00").toLocaleDateString("id-ID", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });

    const rows = [
      ["Nama", name],
      ["WhatsApp", phone],
      ["Tanggal Acara", formattedDate],
      ["Paket", `${est.pkgLabel} (${formatRupiah(est.pkgPrice)})`],
      ["Lokasi", `${est.locLabel}${est.locPrice ? ` (+${formatRupiah(est.locPrice)})` : ""}`],
    ];
    if (est.extraCount > 0) {
      rows.push(["Tambahan Orang", `${est.extraCount} orang (${formatRupiah(est.extraPrice)})`]);
    }
    if (est.trialPrice > 0) rows.push(["Trial Makeup", formatRupiah(est.trialPrice)]);
    if (est.touchupPrice > 0) rows.push(["Touch-up Tambahan", formatRupiah(est.touchupPrice)]);
    if (notes) rows.push(["Catatan", notes]);
    rows.push(["Total Estimasi (DP 50%)", `${formatRupiah(est.total)} · DP ${formatRupiah(est.dp)}`]);

    receiptSummary.innerHTML = rows
      .map(([k, v]) => `<div><span>${k}</span><strong>${v.replace(/</g, "&lt;")}</strong></div>`)
      .join("");

    const waText = [
      "Halo Nirmala Atelier, saya ingin mengecek ketersediaan jadwal rias:",
      "",
      `• Nama: ${name}`,
      `• Tanggal Acara: ${formattedDate}`,
      `• Paket: ${est.pkgLabel}`,
      `• Lokasi: ${est.locLabel}`,
      est.extraCount > 0 ? `• Tambahan Rias: ${est.extraCount} orang` : null,
      est.trialPrice > 0 ? "• Tambahan: Sesi Trial Makeup" : null,
      est.touchupPrice > 0 ? "• Tambahan: Touch-up 2 jam" : null,
      notes ? `• Catatan: ${notes}` : null,
      `• Estimasi Total: ${formatRupiah(est.total)} (DP 50%: ${formatRupiah(est.dp)})`,
      "",
      "Mohon informasi ketersediaannya. Terima kasih.",
    ]
      .filter(Boolean)
      .join("\n");

    sendWaBtn.href = `https://wa.me/6281288904421?text=${encodeURIComponent(waText)}`;

    receiptModal.hidden = false;
    document.body.style.overflow = "hidden";
  });

  /* ------------------------------------------------------------------------
     7. FAQ Accordion
     ------------------------------------------------------------------------ */
  const accItems = document.querySelectorAll(".acc-item");
  accItems.forEach((item) => {
    const trigger = item.querySelector(".acc-trigger");
    const panel = item.querySelector(".acc-panel");

    trigger.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");

      accItems.forEach((other) => {
        other.classList.remove("open");
        other.querySelector(".acc-trigger").setAttribute("aria-expanded", "false");
        other.querySelector(".acc-panel").style.maxHeight = null;
      });

      if (!isOpen) {
        item.classList.add("open");
        trigger.setAttribute("aria-expanded", "true");
        panel.style.maxHeight = panel.scrollHeight + "px";
      }
    });
  });

  /* Global Escape key handler for modals & drawer */
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!lightbox.hidden) closeLightbox();
      if (!receiptModal.hidden) closeReceipt();
      if (mobileDrawer.classList.contains("open")) toggleDrawer(false);
    }
  });
});
