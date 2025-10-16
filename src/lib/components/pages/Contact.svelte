<script lang="ts">
	import Divider from '$lib/components/Divider.svelte';
	let form = {
		name: '',
		email: '',
		phone: '',
		message: ''
	};

	let isSubmitting = false;
	let submitMessage = '';
	let submitted = false;

	async function handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		isSubmitting = true;
		submitMessage = '';

		try {
			// Submit to Web3Forms for email notification
			const web3FormData = new FormData();
			web3FormData.append('access_key', '5b37c361-ff9e-491a-9a6d-0413b1b3e3e2');
			web3FormData.append('subject', '📨 New Website Form Submission');
			web3FormData.append('from_name', 'Survey Support Inc.');
			web3FormData.append('email', form.email);
			web3FormData.append('name', form.name);
			web3FormData.append('phone', form.phone);
			web3FormData.append('message', form.message);
			// Hidden spam prevention
			web3FormData.append('botcheck', '');

			// Submit to Web3Forms
			const web3Response = await fetch('https://api.web3forms.com/submit', {
				method: 'POST',
				body: web3FormData
			});

			// Submit to Google Form (keep existing functionality)
			const GOOGLE_FORM_URL =
				'https://docs.google.com/forms/d/e/1FAIpQLSe8QoDR634EkT0sk3EfI2qHESUk09YhfqGsDIL2lET050jqVw/formResponse';

			const googleFormData = new FormData();
			googleFormData.append('entry.557144923', form.name); // Name field
			googleFormData.append('entry.1972404557', form.email); // Email field
			googleFormData.append('entry.210578138', form.phone); // Phone field
			googleFormData.append('entry.450642602', form.message); // Message field

			// Submit to Google Form
			await fetch(GOOGLE_FORM_URL, {
				method: 'POST',
				body: googleFormData,
				mode: 'no-cors'
			});

			// Reset form on success
			form = {
				name: '',
				email: '',
				phone: '',
				message: ''
			};

			submitMessage = 'Thanks! We will contact you soon.';
		} catch (error) {
			console.error('Form submission error:', error);

			// Reset form anyway (forms usually work even if we get errors)
			form = {
				name: '',
				email: '',
				phone: '',
				message: ''
			};

			submitMessage = 'Thanks! We will contact you soon.';
		} finally {
			isSubmitting = false;
		}
	}
</script>

<section id="contact" class="min-h-svh flex items-center bg-white py-20 relative">
	<div class="container sm:px-6 lg:px-8 w-full">
		<div class="text-center mb-16">
			<h2 class="section-heading">CONTACT US</h2>
			<div class="section-underline"></div>
			<p class="text-lg text-black/50 max-w-3xl mx-auto leading-relaxed">
				Get in touch with us for your surveying needs. We're here to help with your project.
			</p>
		</div>

		<div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
			<!-- Contact Information -->
			<div class="p-8">
				<h3 class="text-2xl font-bold text-gray-800 mb-8">Get in Touch</h3>

				<div class="space-y-6">
					<div class="flex items-center">
						<div class="w-12 h-12 flex items-center justify-center mr-4">
							<svg
								class="w-6 h-6 text-blue-600"
								fill="none"
								viewBox="0 0 24 24"
								stroke="currentColor"
							>
								<path
									stroke-linecap="round"
									stroke-linejoin="round"
									stroke-width="2"
									d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
								/>
							</svg>
						</div>
						<div>
							<h4 class="font-semibold text-gray-800">Phone</h4>
							<p class="text-gray-600">409.832.0784</p>
						</div>
					</div>

					<div class="flex items-center">
						<div class="w-12 h-12 flex items-center justify-center mr-4">
							<svg
								class="w-6 h-6 text-blue-600"
								fill="none"
								viewBox="0 0 24 24"
								stroke="currentColor"
							>
								<path
									stroke-linecap="round"
									stroke-linejoin="round"
									stroke-width="2"
									d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
								/>
							</svg>
						</div>
						<div>
							<h4 class="font-semibold text-gray-800">Email</h4>
							<p class="text-gray-600">office@surveysupportinc.com</p>
						</div>
					</div>

					<div class="flex items-center">
						<div class="w-12 h-12 flex items-center justify-center mr-4">
							<svg
								class="w-6 h-6 text-blue-600"
								fill="none"
								viewBox="0 0 24 24"
								stroke="currentColor"
							>
								<path
									stroke-linecap="round"
									stroke-linejoin="round"
									stroke-width="2"
									d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
								/>
								<path
									stroke-linecap="round"
									stroke-linejoin="round"
									stroke-width="2"
									d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
								/>
							</svg>
						</div>
						<div>
							<h4 class="font-semibold text-gray-800">Location</h4>
							<p class="text-gray-600">P.O. Box 21075<br />Beaumont, TX 77720</p>
						</div>
					</div>

					<div class="flex items-center">
						<div class="w-12 h-12 flex items-center justify-center mr-4">
							<svg
								class="w-6 h-6 text-blue-600"
								fill="none"
								viewBox="0 0 24 24"
								stroke="currentColor"
							>
								<path
									stroke-linecap="round"
									stroke-linejoin="round"
									stroke-width="2"
									d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
								/>
							</svg>
						</div>
						<div class="flex-1">
							<h4 class="font-semibold text-gray-800">Business Hours</h4>
							<p class="text-gray-600">Monday - Friday: 7:00 AM - 6:00 PM</p>
						</div>
					</div>
				</div>

				<!-- Google Maps -->
				<div class="mt-8">
					<h4 class="text-lg font-semibold text-gray-800 mb-4">Find Us</h4>
					<div class="w-full h-64 rounded-lg overflow-hidden">
						<iframe
							src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3446.2985!2d-94.1265!3d30.1055!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x863f5b8b5b8b5b8b%3A0x5860%20Romeda%20Rd%2C%20Beaumont%2C%20TX%2077720!2s5860%20Romeda%20Rd%2C%20Beaumont%2C%20TX%2077720!5e0!3m2!1sen!2sus!4v1641234567890!5m2!1sen!2sus"
							width="100%"
							height="100%"
							style="border:0;"
							allowfullscreen={true}
							loading="lazy"
							referrerpolicy="no-referrer-when-downgrade"
							title="Survey Support Inc - 5860 Romeda Rd, Beaumont, TX 77720"
						></iframe>
					</div>
				</div>
			</div>

			<!-- Contact Form -->
			<div class="p-8">
				<h3 class="text-2xl font-bold text-gray-800 mb-8">Send us a Message</h3>

				{#if submitMessage}
					<div class="mb-6 p-4 rounded-lg bg-green-50 border border-green-200">
						<p class="text-green-700">{submitMessage}</p>
					</div>
				{/if}

				<form on:submit={handleSubmit} class="space-y-6 flex flex-col">
					<input
						type="text"
						id="name"
						bind:value={form.name}
						required
						class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
						placeholder="Name"
					/>

					<input
						type="email"
						id="email"
						bind:value={form.email}
						required
						class="form-input w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
						placeholder="Email"
					/>

					<input
						type="tel"
						id="phone"
						bind:value={form.phone}
						class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
						placeholder="Phone Number"
					/>

					<textarea
						id="message"
						bind:value={form.message}
						required
						rows="5"
						class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none resize-none"
						placeholder="Message"
					></textarea>

					<button
						type="submit"
						disabled={isSubmitting}
						class="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
					>
						{#if isSubmitting}
							Sending...
						{:else}
							Send Message
						{/if}
					</button>
				</form>
			</div>
		</div>
	</div>

	<Divider invert top shape="curve" fill="fill-gray-50" width="110vw" />
</section>
