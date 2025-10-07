import z from "zod";

const User = z
  .object({
    name: z.string().trim().min(1, "name is requrired"),
  })
  .strict();

export async function GET() {
  const users = [
    { id: 1, name: "Alice" },
    { id: 2, name: "Bob" },
  ];

  return new Response(JSON.stringify(users), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}

export async function POST(request: Request) {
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

  const { name } = result.data;

  const newUser = { id: Date.now(), name };

  return new Response(JSON.stringify(newUser), {
    status: 201,
    headers: { "Content-Type": "application/json" },
  });
}
