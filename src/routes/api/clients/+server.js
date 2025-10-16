import { json } from "@sveltejs/kit";
import { clients } from "$lib/data/clients.js";

/** @type {import('./$types').RequestHandler} */
export async function GET() {
	return json(clients);
}
