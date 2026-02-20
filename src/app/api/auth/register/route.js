import { NextResponse } from 'next/server';
import pool from '@/lib/db';
import { hashPassword } from '@/lib/auth';

export async function POST(request) {
    try {
        const { usn, first_name, last_name, email, password } = await request.json();

        // Basic validation
        if (!usn || !first_name || !last_name || !email || !password) {
            return NextResponse.json({ message: 'All fields are required.' }, { status: 400 });
        }

        // Check for existing user
        const existingUser = await pool.query(
            'SELECT * FROM users WHERE usn = $1 OR email = $2',
            [usn, email]
        );

        if (existingUser.rows.length > 0) {
            return NextResponse.json(
                { message: 'User with this USN or Email already exists.' },
                { status: 409 }
            );
        }

        // Hash password
        const hashedPassword = await hashPassword(password);

        // Insert new user
        const newUser = await pool.query(
            `INSERT INTO users (usn, first_name, last_name, email, password_hash)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id, usn, first_name, last_name, email, role, created_at`,
            [usn, first_name, last_name, email, hashedPassword]
        );

        return NextResponse.json(
            { message: 'Registration successful.', user: newUser.rows[0] },
            { status: 201 }
        );

    } catch (error) {
        console.error('Registration Error:', error);
        return NextResponse.json(
            { message: 'Internal Server Error' },
            { status: 500 }
        );
    }
}
