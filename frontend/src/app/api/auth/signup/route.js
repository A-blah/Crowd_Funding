import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import connectDB from '@lib/mongoose';
import User from '@lib/models/User';


export async function POST(request) {
  try {
    const { email, password, name } = await request.json();

    if (!email || !password || !name) {
      return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
    }

    await connectDB();
    
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return NextResponse.json({ error: 'User exists' }, { status: 400 });
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const user = await User.create({ email, passwordHash, name });

    return NextResponse.json({ 
      message: 'User created',
      user: { id: user._id, email: user.email, name: user.name }
    });

  } catch (error) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}