export interface EnquiryData {
  reference: string;
  first_name: string;
  last_name: string;
  phone: string;
  email: string;
  occasion: string;
  event_date: string;
  start_time: string;
  guests?: string;
  day_of_week?: string;
  duration_hours?: number;
  hire_cost?: number;
  pkg_cost?: number;
  dessert_cost?: number;
  total_cost?: number;
  deposit_due?: number;
  package_id?: string;
  package_name?: string;
  dessert?: string;
  music_option?: string;
  dj_name?: string;
  external_food?: string;
  notes?: string;
  hear_about?: string;
}

function row(
  label: string,
  value: string,
  bold = false,
  color?: string
): string {
  return `
    <tr style="border-bottom:1px solid #f0f4ea;">
      <td style="padding:8px 0;font-size:12px;color:#888;width:40%;">${label}</td>
      <td style="padding:8px 0;font-size:13px;color:${color || "#333"};font-weight:${bold ? "800" : "500"};">
        ${value}
      </td>
    </tr>`;
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-AU", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function buildOwnerEmail(data: EnquiryData): string {
  const G = "#6abf3a";
  const BLK = "#0a120a";

  return `
<div style="max-width:600px;margin:0 auto;background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.08);margin-top:20px;">
  <div style="background:${BLK};padding:28px 32px;text-align:center;">
    <div style="font-weight:900;font-size:28px;letter-spacing:4px;color:#fff;text-transform:uppercase;">🐢 THE TURTLE SHELL</div>
    <div style="color:${G};font-size:12px;margin-top:6px;letter-spacing:2px;">NEW FUNCTION ENQUIRY</div>
  </div>
  <div style="background:${G};padding:14px 32px;text-align:center;">
    <span style="color:#fff;font-weight:900;font-size:22px;letter-spacing:4px;">REF: ${data.reference}</span>
  </div>
  <div style="padding:32px;">
    <h2 style="font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#4a6e38;margin:0 0 12px;">Contact Details</h2>
    <table style="width:100%;border-collapse:collapse;margin-bottom:24px;">
      ${row("Name", `${data.first_name} ${data.last_name}`)}
      ${row("Mobile", data.phone)}
      ${row("Email", data.email)}
    </table>
    <h2 style="font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#4a6e38;margin:0 0 12px;">Event Details</h2>
    <table style="width:100%;border-collapse:collapse;margin-bottom:24px;">
      ${row("Occasion", data.occasion)}
      ${row("Date", formatDate(data.event_date))}
      ${row("Start Time", data.start_time)}
      ${row("Day", data.day_of_week || "—")}
      ${row("Duration", data.duration_hours ? `${data.duration_hours} hours` : "—")}
      ${row("Guests", data.guests || "—")}
    </table>
    <h2 style="font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#4a6e38;margin:0 0 12px;">Quote Summary</h2>
    <table style="width:100%;border-collapse:collapse;margin-bottom:24px;">
      ${row("Venue Hire", data.hire_cost ? `$${data.hire_cost.toLocaleString()}` : "—")}
      ${row("Food Package", data.package_name ? `${data.package_name} — $${data.pkg_cost?.toLocaleString()}` : "None")}
      ${row("Dessert Add-on", data.dessert ? `${data.dessert} — $${data.dessert_cost?.toLocaleString()}` : "None")}
      ${row("TOTAL", `$${data.total_cost?.toLocaleString()}`, true)}
      ${row("Deposit Due (50%)", `$${data.deposit_due?.toLocaleString()}`, false, G)}
    </table>
    <h2 style="font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#4a6e38;margin:0 0 12px;">Music</h2>
    <table style="width:100%;border-collapse:collapse;margin-bottom:24px;">
      ${row("Option", data.music_option || "—")}
      ${data.dj_name ? row("DJ", data.dj_name) : ""}
    </table>
    ${
      data.external_food
        ? `<h2 style="font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#4a6e38;margin:0 0 12px;">External Food Request</h2>
    <div style="background:#fff8e8;border:1px solid #f0d060;border-radius:8px;padding:12px 16px;font-size:13px;color:#7a5f00;margin-bottom:24px;">⚠️ ${data.external_food}</div>`
        : ""
    }
    ${
      data.notes
        ? `<h2 style="font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#4a6e38;margin:0 0 12px;">Notes</h2>
    <div style="background:#f2f8ee;border:1px solid #c5deb0;border-radius:8px;padding:12px 16px;font-size:13px;color:#333;margin-bottom:24px;">${data.notes}</div>`
        : ""
    }
    <div style="background:#f2f8ee;border-radius:10px;padding:20px;text-align:center;">
      <p style="margin:0 0 10px;font-size:13px;color:#4a6e38;">Reply to this enquiry within 24 hours</p>
      <a href="mailto:${data.email}?subject=Re: Your Turtle Shell Enquiry ${data.reference}"
        style="display:inline-block;background:${G};color:#fff;font-weight:800;font-size:13px;padding:12px 28px;border-radius:8px;text-decoration:none;letter-spacing:2px;text-transform:uppercase;">
        REPLY TO ${data.first_name.toUpperCase()}
      </a>
    </div>
  </div>
  <div style="background:${BLK};padding:18px 32px;text-align:center;">
    <p style="color:#444;font-size:11px;margin:0;letter-spacing:1px;">19 Child's Road, Chipping Norton NSW · 0451 333 363</p>
  </div>
</div>`;
}

export function buildClientEmail(data: EnquiryData): string {
  const G = "#6abf3a";
  const BLK = "#0a120a";

  return `
<div style="max-width:600px;margin:0 auto;background:#fff;border-radius:12px;overflow:hidden;">
  <div style="background:${BLK};padding:28px 32px;text-align:center;">
    <div style="font-weight:900;font-size:28px;letter-spacing:4px;color:#fff;">🐢 THE TURTLE SHELL</div>
    <div style="color:${G};font-size:12px;margin-top:6px;letter-spacing:2px;">ENQUIRY RECEIVED</div>
  </div>
  <div style="background:${G};padding:14px 32px;text-align:center;">
    <span style="color:#fff;font-weight:900;font-size:20px;letter-spacing:4px;">Your Reference: ${data.reference}</span>
  </div>
  <div style="padding:32px;">
    <p style="font-size:15px;color:#333;line-height:1.7;">Hi ${data.first_name},</p>
    <p style="font-size:14px;color:#555;line-height:1.8;">
      Thanks for your interest in hiring <strong>The Turtle Shell</strong> for your
      ${data.occasion}! We've received your enquiry and will be in touch within
      <strong>24 hours</strong> to confirm availability and next steps.
    </p>
    <div style="background:#f2f8ee;border:1px solid #c5deb0;border-radius:10px;padding:20px;margin:24px 0;">
      <h3 style="margin:0 0 14px;font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#4a6e38;">Your Booking Summary</h3>
      <table style="width:100%;border-collapse:collapse;">
        ${row("Date", formatDate(data.event_date))}
        ${row("Start Time", data.start_time)}
        ${row("Duration", data.duration_hours ? `${data.duration_hours} hours` : "—")}
        ${row("Guests", data.guests || "—")}
        ${data.total_cost ? row("Estimated Total", `$${data.total_cost.toLocaleString()}`) : ""}
        ${data.deposit_due ? row("Deposit to Confirm (50%)", `$${data.deposit_due.toLocaleString()}`) : ""}
      </table>
    </div>
    <p style="font-size:13px;color:#777;line-height:1.7;">
      Keep your reference number <strong style="color:#333;">${data.reference}</strong>
      handy. Questions? Call <strong>0451 333 363</strong>.
    </p>
    <p style="font-size:14px;color:#333;margin-top:24px;">See you soon! 🐢<br><strong>The Turtle Shell Team</strong></p>
  </div>
  <div style="background:${BLK};padding:18px 32px;text-align:center;">
    <p style="color:#444;font-size:11px;margin:0;">19 Child's Road, Chipping Norton NSW · 0451 333 363</p>
    <p style="color:#333;font-size:10px;margin:6px 0 0;">Pressed to Perfection. Made to Crave.</p>
  </div>
</div>`;
}
