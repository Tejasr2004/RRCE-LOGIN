# 🎓 RRCE Student Portal

A modern, premium student portal built for RajaRajeswari College of Engineering. This application provides a seamless authentication experience and a feature-rich dashboard for students to access college information.

![Dashboard Preview](https://placehold.co/800x400/002147/FFF?text=RRCE+Portal+Dashboard)

## ✨ Features

-   **🔐 Secure Authentication**: Robust login and registration system using `bcrypt` and `jsonwebtoken`.
-   **🎨 Premium UI/UX**: Designed with a "Glassmorphism" aesthetic, smooth transitions, and a clean, modern color palette inspired by the college colors.
-   **📱 Responsive Design**: Fully optimized for mobile, tablet, and desktop screens using Tailwind CSS v4.
-   **📊 Dynamic Dashboard**: informative sections including:
    -   **Quick Stats**: Real-time overview of student enrollment, courses, and awards.
    -   **Accomplishments**: Showcase of the college's latest achievements and accreditations.
    -   **Navigation**: Intuitive access to Academics, Campus Life, and Placements.

## 🛠️ Tech Stack

-   **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
-   **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
-   **Database**: PostgreSQL
-   **Icons**: [Lucide React](https://lucide.dev/)
-   **Deployment**: Vercel

## 🚀 Getting Started

Follow these instructions to set up the project locally.

### Prerequisites

-   Node.js (v18 or higher)
-   npm (v9 or higher)

### Installation

1.  **Clone the repository** (if you haven't already):
    ```bash
    git clone https://github.com/Tejasr2004/RRCE-LOGIN.git
    cd RRCE-LOGIN
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Set up Environment Variables**:
    Create a `.env.local` file in the root directory and add your database credentials:
    ```env
    DATABASE_URL=postgres://user:password@localhost:5432/college_portal
    JWT_SECRET=your_secret_key_here
    ```

4.  **Run the Database Schema**:
    Execute the SQL commands in `schema.sql` to create the necessary tables in your PostgreSQL database.

### Running the App

**Development Mode** (with hot-reloading):
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

**Production Mode** (optimized for performance):
```bash
npm run build
npm start
```

## 📁 Project Structure

```
├── src/
│   ├── app/
│   │   ├── dashboard/page.js  # Main dashboard view
│   │   ├── globals.css        # Global styles & Tailwind
│   │   ├── layout.js          # Root layout
│   │   └── page.js            # Login/Register page
│   └── lib/
│       ├── auth.js            # Authentication logic
│       └── db.js              # Database connection
├── public/                    # Static assets
├── .env.local                 # Environment variables (not committed)
└── README.md                  # Project documentation
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1.  Fork the project
2.  Create your feature branch (`git checkout -b feature/AmazingFeature`)
3.  Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4.  Push to the branch (`git push origin feature/AmazingFeature`)
5.  Open a Pull Request

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.
