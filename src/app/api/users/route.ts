import { db } from "@/db";
import { usersTable } from "@/db/schema";
import { eq } from "drizzle-orm";

import z from "zod";

const User = z
  .object({
    name: z.string().trim().min(1, "name is requrired"),
    age: z.number(),
    email: z.email(),
  })
  .strict();
// GET USERS
export async function GET(request: Request) {
  const authorization = request.headers.get("Authorization");

  if (authorization !== process.env.API_SECRET) {
    return new Response("Unauthorized", {
      status: 401,
      headers: { "Content-Type": "application/json" },
    });
  }
  const users = await db.select().from(usersTable);

  return new Response(JSON.stringify(users), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}

// POST USERS
export async function POST(request: Request) {
  const authorization = request.headers.get("Authorization");

  if (authorization !== process.env.API_SECRET) {
    return new Response("Unauthorized", {
      status: 401,
      headers: { "Content-Type": "application/json" },
    });
  }
  const body = await request.json();
  const result = User.safeParse(body);

  if (!result.success) {
    console.error(result.error);
    return new Response(
      JSON.stringify({
        error: "Invalid payload",
        details: result.error.format(),
      }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }

  try {
    const newUser = await db.insert(usersTable).values(result.data).returning();
    return new Response(JSON.stringify(newUser), {
      status: 201,
      headers: { "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error(e);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    if ((e as any).cause.code === "23505") {
      return new Response("Email already exists", {
        status: 500,
        headers: { "Content-Type": "application/json" },
      });
    }
    return new Response("Unknowm Error", {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}

// DELETE USERS
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const id = Number((await params).id);

  await db.delete(usersTable).where(eq(usersTable.id, id));

  return new Response("Deleted", { status: 204 });
}
