import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { supabaseAdmin } from "@/lib/supabase";
import {
  buildOwnerEmail,
  buildClientEmail,
  type EnquiryData,
} from "@/lib/email-template";

const MUSIC_LABELS: Record<string, string> = {
  inhouse: "In-House Music",
  client: "Client Playlist / USB",
  dj: "External DJ",
};

function musicLabel(id: string | undefined): string | undefined {
  if (!id) return undefined;
  return MUSIC_LABELS[id] ?? id;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const reference = "TB-" + Math.floor(100000 + Math.random() * 900000);
    const music = musicLabel(body.musicSel);

    const data: EnquiryData = {
      reference,
      first_name: body.firstName,
      last_name: body.lastName,
      phone: body.phone,
      email: body.email,
      occasion: body.occasion,
      event_date: body.eventDate,
      start_time: body.startTime,
      guests: body.guests,
      day_of_week: body.selDay?.name,
      duration_hours: body.selHrs,
      hire_cost: body.hire,
      pkg_cost: body.pkgCost,
      dessert_cost: body.dessertCost,
      total_cost: body.total,
      deposit_due: body.deposit,
      package_id: body.selPkg?.id,
      package_name: body.selPkg?.name,
      dessert: Array.isArray(body.dessertChoices)
        ? body.dessertChoices.map((d: { name?: string }) => d?.name).filter(Boolean).join(", ")
        : body.dessertChoice?.name,
      music_option: music,
      dj_name: body.djName,
      external_food: body.externalFood,
      notes: body.notes,
      hear_about: body.hearAbout,
    };

    const { error: dbError } = await supabaseAdmin.from("enquiries").insert({
      reference: data.reference,
      first_name: data.first_name,
      last_name: data.last_name,
      phone: data.phone,
      email: data.email,
      occasion: data.occasion,
      event_date: data.event_date,
      start_time: data.start_time,
      guests: data.guests,
      day_of_week: data.day_of_week,
      duration_hours: data.duration_hours,
      hire_cost: data.hire_cost,
      pkg_cost: data.pkg_cost,
      dessert_cost: data.dessert_cost,
      total_cost: data.total_cost,
      deposit_due: data.deposit_due,
      package_id: data.package_id,
      package_name: data.package_name,
      dessert: data.dessert,
      music_option: data.music_option,
      dj_name: data.dj_name,
      external_food: data.external_food,
      notes: data.notes,
      hear_about: data.hear_about,
      terms_accepted: true,
    });

    if (dbError) {
      console.error("Supabase error:", dbError);
      return NextResponse.json(
        { success: false, error: "Database error" },
        { status: 500 }
      );
    }

    const resend = new Resend(process.env.RESEND_API_KEY);
    const from = process.env.FROM_EMAIL!;

    const ownerSend = await resend.emails.send({
      from: `Turtle Shell Bookings <${from}>`,
      to: process.env.NOTIFICATION_EMAIL!,
      subject: `🐢 New Enquiry ${reference} — ${data.first_name} ${data.last_name} · ${data.occasion}`,
      html: buildOwnerEmail(data),
    });
    const emailWarnings: string[] = [];
    if (ownerSend.error) {
      console.error("Resend (owner) error:", ownerSend.error);
      emailWarnings.push(`Owner email: ${ownerSend.error.message}`);
    }

    const clientSend = await resend.emails.send({
      from: `The Turtle Shell <${from}>`,
      to: data.email,
      subject: `Your Turtle Shell Enquiry — ${reference}`,
      html: buildClientEmail(data),
    });
    if (clientSend.error) {
      console.error("Resend (client) error:", clientSend.error);
      emailWarnings.push(`Client email: ${clientSend.error.message}`);
    }

    return NextResponse.json({
      success: true,
      reference,
      emailWarning: emailWarnings.length ? emailWarnings.join(" | ") : undefined,
    });
  } catch (err) {
    console.error("API error:", err);
    return NextResponse.json(
      { success: false, error: "Server error" },
      { status: 500 }
    );
  }
}
