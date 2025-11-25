import { neon } from "@neondatabase/serverless";

export async function POST(request: Request) {
  try {
    const { name } = await request.json();

    if (!name) {
      return Response.json({ error: "Name is required" }, { status: 400 });
    }

    const sql = neon(process.env.DATABASE_URL!);

    await sql`
      INSERT INTO users (name)
      VALUES (${name});
    `;

    return Response.json({ message: "User saved successfully" });
  } catch (err: any) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}
