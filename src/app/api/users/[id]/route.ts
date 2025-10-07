// app/api/users/[id]/route.ts
import { db } from "@/db";
import { usersTable } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  // (Optional) auth like your GET/POST:
  const authorization = request.headers.get("Authorization");
  if (authorization !== process.env.API_SECRET) {
    return new Response(JSON.stringify({ error: "Unauthorized" }), {
      status: 401,
      headers: { "Content-Type": "application/json" },
    });
  }

  const id = Number(params.id);
  if (Number.isNaN(id)) {
    return new Response(JSON.stringify({ error: "Invalid id" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  // In Postgres you can use returning() to know if something was deleted
  const deleted = await db
    .delete(usersTable)
    .where(eq(usersTable.id, id))
    .returning(); // works on PG; remove if you’re not on PG

  if (deleted.length === 0) {
    return new Response(JSON.stringify({ error: "Not found" }), {
      status: 404,
      headers: { "Content-Type": "application/json" },
    });
  }

  // 204 should have no body; use 200 with a message or 204 empty
  return new Response(null, { status: 204 });
}
