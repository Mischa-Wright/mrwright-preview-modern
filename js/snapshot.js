/* Interactive LTC Planning Snapshot — 100% client-side, stores & sends nothing
   Source: Genworth & CareScout 2024 Cost of Care Survey (released March 2025)
   National annual medians (USD):
   - Adult Day Health Care: $26,000/yr
   - Assisted Living Community: $70,800/yr
   - Home Health Aide (In-Home Care): $77,792/yr
   - Nursing Home (Semi-Private Room): $111,325/yr
   - Nursing Home (Private Room): $127,750/yr
*/
(function () {
  const CARE_SETTINGS = [
    { id: "home", label: "In-Home Care (Home Health Aide)", annual: 77792, short: "Home Health Aide" },
    { id: "assisted", label: "Assisted Living Community", annual: 70800, short: "Assisted Living" },
    { id: "semi", label: "Nursing Home (Semi-Private)", annual: 111325, short: "Nursing (Semi-Private)" },
    { id: "private", label: "Nursing Home (Private Room)", annual: 127750, short: "Nursing (Private)" },
    { id: "adultday", label: "Adult Day Health Care", annual: 26000, short: "Adult Day Care" }
  ];

  const AGE_HORIZONS = {
    "45-54": { yearsUntilCare: 25, label: "Age 45–54 (illustrative ~25-yr horizon)" },
    "55-64": { yearsUntilCare: 18, label: "Age 55–64 (illustrative ~18-yr horizon)" },
    "65-74": { yearsUntilCare: 10, label: "Age 65–74 (illustrative ~10-yr horizon)" },
    "75+":   { yearsUntilCare: 5,  label: "Age 75+ (illustrative ~5-yr horizon)" }
  };

  const INFLATION_RATE = 0.03; // Illustrative 3% annual compounding option
  const REGIONAL_SPREAD = 0.15; // Illustrative +/-15% regional variation around national median

  const fmt = (n) =>
    "$" + Math.round(n).toLocaleString("en-US");

  document.querySelectorAll("[data-ltc-snapshot]").forEach((root) => {
    const state = {
      age: "55-64",
      setting: "home",
      years: 3,
      projectInflation: false
    };

    const elTotal = root.querySelector("[data-out-total]");
    const elAnnual = root.querySelector("[data-out-annual]");
    const elMonthly = root.querySelector("[data-out-monthly]");
    const elContext = root.querySelector("[data-out-context]");
    const elBars = root.querySelector("[data-out-bars]");
    const elInflation = root.querySelector("[data-in-inflation]");

    function render() {
      const setting = CARE_SETTINGS.find((s) => s.id === state.setting) || CARE_SETTINGS[0];
      const horizon = AGE_HORIZONS[state.age] || AGE_HORIZONS["55-64"];
      const mult = state.projectInflation ? Math.pow(1 + INFLATION_RATE, horizon.yearsUntilCare) : 1;

      const annualMedian = setting.annual * mult;
      const annualLow = annualMedian * (1 - REGIONAL_SPREAD);
      const annualHigh = annualMedian * (1 + REGIONAL_SPREAD);

      const totalLow = annualLow * state.years;
      const totalHigh = annualHigh * state.years;
      const monthlyMedian = annualMedian / 12;

      if (elTotal) elTotal.textContent = fmt(totalLow) + " – " + fmt(totalHigh);
      if (elAnnual) elAnnual.textContent = fmt(annualLow) + " – " + fmt(annualHigh) + "/yr";
      if (elMonthly) elMonthly.textContent = fmt(monthlyMedian) + "/mo median";
      if (elContext) {
        const modeText = state.projectInflation
          ? "Projected with illustrative 3%/yr inflation over " + horizon.yearsUntilCare + " years (" + state.age + ")"
          : "Shown in 2024 survey dollars (national median ±15% illustrative regional band)";
        elContext.textContent =
          setting.label + " × " + state.years + " years · " + modeText;
      }

      if (elBars) {
        const maxVal = Math.max(...CARE_SETTINGS.map((c) => c.annual * mult * state.years));
        elBars.innerHTML = CARE_SETTINGS.map((c) => {
          const val = c.annual * mult * state.years;
          const pct = Math.max(8, Math.round((val / maxVal) * 100));
          const active = c.id === state.setting ? " is-active" : "";
          return (
            '<div class="bar-item' + active + '">' +
              '<div class="bar-item-head">' +
                '<span>' + c.short + '</span>' +
                '<span class="mono">' + fmt(val) + '</span>' +
              '</div>' +
              '<div class="bar-track"><div class="bar-fill" style="width:' + pct + '%"></div></div>' +
            '</div>'
          );
        }).join("");
      }
    }

    root.querySelectorAll("[data-age]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.age = btn.getAttribute("data-age");
        root.querySelectorAll("[data-age]").forEach((b) =>
          b.setAttribute("aria-pressed", String(b === btn))
        );
        render();
      });
    });

    root.querySelectorAll("[data-setting]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.setting = btn.getAttribute("data-setting");
        root.querySelectorAll("[data-setting]").forEach((b) =>
          b.setAttribute("aria-pressed", String(b === btn))
        );
        render();
      });
    });

    root.querySelectorAll("[data-years]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.years = Number(btn.getAttribute("data-years")) || 3;
        root.querySelectorAll("[data-years]").forEach((b) =>
          b.setAttribute("aria-pressed", String(b === btn))
        );
        render();
      });
    });

    if (elInflation) {
      elInflation.addEventListener("change", () => {
        state.projectInflation = Boolean(elInflation.checked);
        render();
      });
    }

    render();
  });
})();
