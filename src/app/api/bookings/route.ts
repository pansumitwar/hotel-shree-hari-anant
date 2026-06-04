import { NextResponse } from "next/server";
import { getBookings, saveBooking } from "@/lib/bookingStorage";

export async function GET() {
  try {
    const bookings = await getBookings();
    return NextResponse.json({ bookings });
  } catch (error) {
    console.error("GET bookings:", error);
    return NextResponse.json(
      { error: "Failed to load bookings" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, phone, email, checkIn, checkOut, guests, roomType } = body;

    if (!name || !phone || !email || !checkIn || !checkOut || !guests) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const booking = await saveBooking({
      name: String(name).trim(),
      phone: String(phone).trim(),
      email: String(email).trim(),
      checkIn: String(checkIn),
      checkOut: String(checkOut),
      guests: Number(guests),
      roomType: roomType ? String(roomType) : undefined,
    });

    return NextResponse.json({ booking }, { status: 201 });
  } catch (error) {
    console.error("POST booking:", error);
    return NextResponse.json(
      { error: "Failed to save booking" },
      { status: 500 }
    );
  }
}
