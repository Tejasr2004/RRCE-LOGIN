import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function GET() {
    try {
        const query = `
      CREATE TABLE IF NOT EXISTS users (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        usn VARCHAR(20) UNIQUE NOT NULL,
        first_name VARCHAR(50) NOT NULL,
        last_name VARCHAR(50) NOT NULL,
        email VARCHAR(100) UNIQUE NOT NULL,
        password_hash TEXT NOT NULL,
        role VARCHAR(20) DEFAULT 'student' CHECK (role IN ('student', 'faculty', 'admin')),
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );
    `;

        await pool.query(query);

        return NextResponse.json({ message: "✅ Success! 'users' table created." }, { status: 200 });
    } catch (error) {
        console.error('Setup Error:', error);
        return NextResponse.json({
            error: "Failed to create table",
            details: error.message,
            tip: "Check your DATABASE_URL in .env.local"
        }, { status: 500 });
    }
}
