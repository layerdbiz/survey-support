import { redirect } from "@sveltejs/kit";

/** @type {import('./$types').PageServerLoad} */
export function load() {
	// This catch-all route redirects to home
	redirect(302, "/");
}
