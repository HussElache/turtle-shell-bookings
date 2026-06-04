// Replace the submit() function in BookingForm with this version.
// Add near the top of BookingForm: const [loading, setLoading] = useState(false);

async function submit() {
  const req = ["firstName","lastName","phone","email","occasion","eventDate","startTime"];
  const errs = {};
  req.forEach(k => { if (!form[k]) errs[k] = true; });
  if (!selDay) { alert("Please select a day."); return; }
  if (!selHrs) { alert("Please select a duration."); return; }
  if (!musicSel) { alert("Please select a music option."); return; }
  if (!terms.every(Boolean)) { alert("Please agree to all terms."); return; }
  if (Object.keys(errs).length) { setErrors(errs); return; }
  setErrors({});

  setLoading(true);
  try {
    const res = await fetch("/api/enquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        guests: guestVal,
        selDay,
        selHrs,
        selPkg,
        dessertChoice: dessertOn ? dessertChoice : null,
        musicSel,
        hire,
        pkgCost,
        dessertCost,
        total,
        deposit,
      }),
    });
    const json = await res.json();
    if (json.success) {
      setRef(json.reference);
      setSubmitted(true);
    } else {
      alert("Something went wrong. Please try again or call us on 0451 333 363.");
    }
  } catch {
    alert("Connection error. Please try again.");
  } finally {
    setLoading(false);
  }
}
