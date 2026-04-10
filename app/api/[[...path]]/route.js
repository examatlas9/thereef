import { NextResponse } from 'next/server';
import { MongoClient } from 'mongodb';
import { v4 as uuidv4 } from 'uuid';

let client = null;
let db = null;

async function getDb() {
  if (db) return db;
  client = new MongoClient(process.env.MONGO_URL);
  await client.connect();
  const mongoUrl = process.env.MONGO_URL || '';
  const dbName = mongoUrl.split('/').pop()?.split('?')[0] || 'thereef';
  db = client.db(dbName);
  return db;
}

export async function GET(request, { params }) {
  const path = params?.path || [];
  const route = path.join('/');

  try {
    if (route === 'health') {
      return NextResponse.json({ status: 'ok', timestamp: new Date().toISOString() });
    }

    if (route === 'reservations') {
      const database = await getDb();
      const reservations = await database
        .collection('reservations')
        .find({})
        .sort({ createdAt: -1 })
        .toArray();
      return NextResponse.json({ success: true, data: reservations });
    }

    if (route === 'contacts') {
      const database = await getDb();
      const contacts = await database
        .collection('contacts')
        .find({})
        .sort({ createdAt: -1 })
        .toArray();
      return NextResponse.json({ success: true, data: contacts });
    }

    return NextResponse.json({ error: 'Route not found' }, { status: 404 });
  } catch (error) {
    console.error('GET error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request, { params }) {
  const path = params?.path || [];
  const route = path.join('/');

  try {
    const body = await request.json();

    if (route === 'reservations') {
      const { name, email, phone, date, time, guests, occasion, specialRequests } = body;

      if (!name || !phone || !date || !time || !guests) {
        return NextResponse.json(
          { error: 'Name, phone, date, time, and guests are required' },
          { status: 400 }
        );
      }

      const database = await getDb();
      const reservation = {
        id: uuidv4(),
        name,
        email: email || '',
        phone,
        date,
        time,
        guests: String(guests),
        occasion: occasion || '',
        specialRequests: specialRequests || '',
        status: 'pending',
        createdAt: new Date().toISOString(),
      };

      await database.collection('reservations').insertOne(reservation);

      return NextResponse.json(
        { success: true, message: 'Reservation received successfully!', data: reservation },
        { status: 201 }
      );
    }

    if (route === 'contact') {
      const { name, email, phone, subject, message } = body;

      if (!name || !email || !message) {
        return NextResponse.json(
          { error: 'Name, email, and message are required' },
          { status: 400 }
        );
      }

      const database = await getDb();
      const contact = {
        id: uuidv4(),
        name,
        email,
        phone: phone || '',
        subject: subject || 'General Enquiry',
        message,
        status: 'new',
        createdAt: new Date().toISOString(),
      };

      await database.collection('contacts').insertOne(contact);

      return NextResponse.json(
        { success: true, message: 'Message sent successfully! We will get back to you soon.', data: contact },
        { status: 201 }
      );
    }

    return NextResponse.json({ error: 'Route not found' }, { status: 404 });
  } catch (error) {
    console.error('POST error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
