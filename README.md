# Vampire Villager

A real-time party game (Werewolf/Mafia-style) built with **Next.js 15
(App Router)**, **TypeScript**, **Prisma**, and **PostgreSQL**.\
Players join with a username (no password). An admin runs the game:
creates "rooms", "roles", and "durations", starts new games, and reveals
results.\
Assignments are unique per game (no duplicate role/room/duration across
players).

------------------------------------------------------------------------

## Tech Stack

-   **Next.js 15** (App Router, server actions, edge-friendly APIs)
-   **TypeScript**
-   **Prisma** ORM (PostgreSQL)
-   **Tailwind CSS**
-   **Cookie-based sessions**

------------------------------------------------------------------------

## Game Lifecycle

1.  **New Game (Admin)**
    -   Closes any active game (archives it) and opens a fresh one.
    -   Players' spin buttons become active.
2.  **Spin (Player)**
    -   Each player spins once to get exactly one **Role + Room +
        Duration**.
    -   Refreshing the page restores the same assignment from DB.
3.  **Reveal (Admin: *Finish* )**
    -   Game status becomes `revealed`.
    -   All players see full results:
        -   "Evil" (e.g., Vampir) highlighted
        -   "Police" highlighted
        -   Others listed
    -   Spin is locked until a **New Game** starts again.
4.  **Archive**
    -   When a new game starts, the previous one is stored as history
        and is viewable from the admin panel.

------------------------------------------------------------------------

## API Overview (App Router)

-   `POST /api/auth/admin/login` -- Admin login (username + password)

-   `POST /api/auth/player/login` -- Player login (username only)

-   `POST /api/auth/logout` -- Logout

-   `GET  /api/admin/roles` / `POST /api/admin/roles`

-   `DELETE /api/admin/roles/[id]`

-   `GET  /api/admin/rooms` / `POST /api/admin/rooms`

-   `DELETE /api/admin/rooms/[id]`

-   `GET  /api/admin/durations` / `POST /api/admin/durations`

-   `DELETE /api/admin/durations/[id]`

-   `POST /api/admin/game/new` -- Start new game

-   `POST /api/admin/game/reveal` -- Mark current game as revealed

-   `GET  /api/admin/game/state` -- Current game & status

-   `GET  /api/admin/game/history?limit=N` -- Recent games (with player
    counts)

-   `GET  /api/admin/game/assignments` -- Current game assignments
    (admin view)

-   `POST /api/player/spin` -- Assign role/room/duration for the current
    user (one-time)

-   `GET  /api/player/my-assignment` -- Current player's assignment

-   `GET  /api/player/assignments` -- Aggregated results for revealed
    game (evil/police/others)

> Middleware protects admin routes and reads cookie sessions on both
> admin and player sides.

------------------------------------------------------------------------

## App Pages

-   `/login` -- Player login
-   `/play` -- Player UI (spin + assignment + revealed results)
-   `/admin/login` -- Admin login
-   `/admin` -- Admin dashboard
    -   Manage **Roles**, **Rooms**, **Durations**
    -   **New Game**, **Reveal**, **History** (click into a game to see
        assignments)

------------------------------------------------------------------------

## Getting Started

### Prerequisites

-   Node.js 18+\
-   PostgreSQL 14+ (you installed via Homebrew; service running on
    `localhost:5432`)
-   pnpm

### 1) Install dependencies

``` bash
pnpm install
```

### 2) Environment

Create `.env` in the project root:

``` env
DATABASE_URL="postgresql://vampire_villager_usr@localhost:5432/vampire_villager_db?schema=public"
ADMIN_BOOTSTRAP_TOKEN="strongPassword"
```

### 3) Prisma: migrate & generate

``` bash
pnpm prisma:migrate
```

or directly:

``` bash
npx prisma migrate dev --name init
```

### 4) Seed (creates admin if missing)

``` bash
pnpm prisma:seed
```

### 5) Run dev server

``` bash
pnpm dev
```

Visit: - Player: `http://localhost:3000/play` - Admin:
`http://localhost:3000/admin`

### Useful scripts (add in `package.json` if missing)

``` json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "prisma:migrate": "prisma migrate dev",
    "prisma:studio": "prisma studio",
    "prisma:seed": "prisma db seed"
  }
}
```

------------------------------------------------------------------------

## Concurrency & Integrity

-   The one-time spin guarantee uses **DB constraints**:
    -   A player can have only one assignment per game.
    -   Each role/room/duration is assigned to at most one player per
        game.
-   All assignment logic runs on the server in a **transaction**; client
    cannot double-spin.

------------------------------------------------------------------------
