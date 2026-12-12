<script lang="ts">
    import { toast } from 'svelte-sonner';

    let email = '';
    let name = '';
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
                    name,
                    email
                })
            });

            if (response.ok) {
                sent = true;
                toast.success('Request sent');
            } else {
                toast.error('Reset request failed');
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

			<p class="text-sm text-gray-500 mb-3">
				Your reset request has been received.
			</p>

			<p class="text-sm text-gray-500">
				You will get your new password via email.
			</p>

		{:else}

			<input
				bind:value={name}
				type="text"
				placeholder="Your Name"
				class="w-full rounded-full border px-4 py-3 mb-4 bg-transparent"
			/>

			<input
				bind:value={email}
				type="email"
				placeholder="Your Email"
				class="w-full rounded-full border px-4 py-3 mb-4 bg-transparent"
			/>

			<button
				class="w-full rounded-full py-3 bg-gray-700/10 hover:bg-gray-700/20"
				on:click={resetPassword}
				disabled={loading}
			>
				{loading ? 'Sending...' : 'Request New Password'}
			</button>

		{/if}

	</div>
</div>
