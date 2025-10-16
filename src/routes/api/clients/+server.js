import { json } from "@sveltejs/kit";
import { readdir } from "node:fs/promises";
import { join } from "node:path";

/** @type {import('./$types').RequestHandler} */
export async function GET() {
	try {
		const clientsDir = join(process.cwd(), "static/clients");
		/** @type {string[]} */
		const files = await readdir(clientsDir);

		// Filter for image files
		const imageFiles = files.filter(/** @param {string} file */ (file) =>
			/\.(jpg|jpeg|png|svg|webp|gif)$/i.test(file)
		);

		// Generate client data from filenames
		const clients = imageFiles.map(/** @param {string} file */ (file) => {
			// Convert filename to display name (remove extension, replace underscores/hyphens with spaces)
			let name = file
				.replace(/\.(jpg|jpeg|png|svg|webp|gif)$/i, "")
				.replace(/[_-]/g, " ")
				.split(" ")
				.map(/** @param {string} word */ (word) => {
					// Special case: convert "and" to "&"
					if (word.toLowerCase() === "and") {
						return "&";
					}
					return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
				})
				.join(" ");

			return {
				name,
				logo: `/clients/${file}`,
			};
		});

		return json(clients);
	} catch (error) {
		console.error("Error reading clients directory:", error);
		return json([]);
	}
}
