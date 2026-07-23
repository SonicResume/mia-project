<script lang="ts">
	import { goto } from '$app/navigation';
	import { toast } from 'svelte-sonner';

	let email = '';
	let loading = false;
	let sent = false;

	async function resetPassword() {
		if (!email) {
			toast.error('Please enter your email');
			return;
		}

		loading = true;

		try {
			const response = await fetch('/api/v1/auths/password/reset', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json'
				},
				body: JSON.stringify({
					email
				})
			});

			if (response.ok) {
				sent = true;
				toast.success('Reset request sent');
			} else {
				const data = await response.json();
				toast.error(data.detail || 'Reset failed');
			}
		} catch (error) {
			toast.error('Server error');
		}

		loading = false;
	}
</script>

<svelte:head>
	<title>Reset Password</title>
</svelte:head>

<div class="w-full h-screen flex items-center justify-center bg-white dark:bg-black">
	<div class="w-full max-w-md px-8 text-center text-black dark:text-white">

		<img
			src="/favicon.png"
			class="size-20 rounded-full mx-auto mb-6"
			alt="Logo"
		/>

		<h1 class="text-2xl font-medium mb-6">
			Reset Password
		</h1>

		{#if sent}

			<p class="text-sm text-gray-500 mb-5">
				If the account exists, a password reset link has been sent.
			</p>

			<button
				class="underline"
				on:click={() => goto('/auth')}
			>
				Return to sign in
			</button>

		{:else}

			<input
				bind:value={email}
				type="email"
				placeholder="Enter your email"
				class="w-full rounded-full border px-4 py-3 mb-4 bg-transparent"
			/>

			<button
				class="w-full rounded-full py-3 bg-gray-700/10 hover:bg-gray-700/20"
				on:click={resetPassword}
				disabled={loading}
			>
				{loading ? 'Sending...' : 'Send Reset Link'}
			</button>

			<div class="mt-5 text-sm">
				<button
					class="underline"
					on:click={() => goto('/auth')}
				>
					Back to login
				</button>
			</div>

		{/if}

	</div>
</div>
