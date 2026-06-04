import { promises as fs } from "fs";
import path from "path";
import { randomUUID } from "crypto";

export type Booking = {
  id: string;
  name: string;
  phone: string;
  email: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  roomType?: string;
  createdAt: string;
};

type BookingsFile = {
  bookings: Booking[];
};

const BOOKINGS_PATH = path.join(process.cwd(), "data", "bookings.json");

async function readFile(): Promise<BookingsFile> {
  try {
    const raw = await fs.readFile(BOOKINGS_PATH, "utf-8");
    return JSON.parse(raw) as BookingsFile;
  } catch {
    return { bookings: [] };
  }
}

async function writeFile(data: BookingsFile): Promise<void> {
  await fs.mkdir(path.dirname(BOOKINGS_PATH), { recursive: true });
  await fs.writeFile(BOOKINGS_PATH, JSON.stringify(data, null, 2), "utf-8");
}

export async function getBookings(): Promise<Booking[]> {
  const data = await readFile();
  return [...data.bookings].sort(
    (a, b) =>
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export async function saveBooking(
  booking: Omit<Booking, "id" | "createdAt">
): Promise<Booking> {
  const data = await readFile();
  const newBooking: Booking = {
    ...booking,
    id: randomUUID(),
    createdAt: new Date().toISOString(),
  };
  data.bookings.push(newBooking);
  await writeFile(data);
  return newBooking;
}

export async function deleteBooking(id: string): Promise<boolean> {
  const data = await readFile();
  const before = data.bookings.length;
  data.bookings = data.bookings.filter((b) => b.id !== id);
  if (data.bookings.length === before) return false;
  await writeFile(data);
  return true;
}
