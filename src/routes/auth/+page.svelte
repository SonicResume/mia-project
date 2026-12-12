<script lang="ts">
    import { goto } from '$app/navigation';
    import { getContext } from 'svelte';
    import { toast } from 'svelte-sonner';

    import { userSignIn, userSignUp } from '$lib/apis/auths';
    import { getBackendConfig } from '$lib/apis';
    import { WEBUI_BASE_URL } from '$lib/constants';
    import { WEBUI_NAME, config, user } from '$lib/stores';
    import { generateInitialsImage } from '$lib/utils';

    const i18n = getContext('i18n');

    let mode = 'signin';

    let name = '';
    let email = '';
    let password = '';
    let confirmPassword = '';

    async function submitHandler() {

        if (mode === 'signin') {

            const sessionUser = await userSignIn(email, password)
                .catch((e) => {
                    toast.error(`${e}`);
                    return null;
                });

            if (sessionUser) {
                localStorage.token = sessionUser.token;
                await user.set(sessionUser);
                await config.set(await getBackendConfig());
                goto('/');
            }

        } else {

            if (password !== confirmPassword) {
                toast.error('Passwords do not match');
                return;
            }

            const sessionUser = await userSignUp(
                name,
                email,
                password,
                generateInitialsImage(name)
            )
            .catch((e) => {
                toast.error(`${e}`);
                return null;
            });

            if (sessionUser) {
                localStorage.token = sessionUser.token;
                await user.set(sessionUser);
                await config.set(await getBackendConfig());
                goto('/');
            }
        }
    }
</script>


<svelte:head>
    <title>{$WEBUI_NAME}</title>
</svelte:head>


<div class="w-full h-screen flex items-center justify-center bg-white dark:bg-black">

    <div class="w-full max-w-md px-8">

        <div class="flex justify-center mb-8">
            <img
                src="{WEBUI_BASE_URL}/favicon.png"
                class="w-24 h-24 rounded-full"
                alt="logo"
            />
        </div>


        <h1 class="text-2xl text-center text-black dark:text-white mb-6">
            {mode === 'signin'
                ? $i18n.t('Sign in to {{WEBUI_NAME}}',
                    {WEBUI_NAME:$WEBUI_NAME})
                : $i18n.t('Create Account')}
        </h1>


        <form
            class="space-y-4"
            on:submit|preventDefault={submitHandler}
        >

            {#if mode === 'signup'}

                <input
                    class="w-full p-3 rounded bg-gray-100 dark:bg-gray-900"
                    placeholder="Name"
                    bind:value={name}
                    required
                />

            {/if}


            <input
                class="w-full p-3 rounded bg-gray-100 dark:bg-gray-900"
                type="email"
                placeholder="Email"
                bind:value={email}
                required
            />


            <input
                class="w-full p-3 rounded bg-gray-100 dark:bg-gray-900"
                type="password"
                placeholder="Password"
                bind:value={password}
                required
            />


            {#if mode === 'signup'}

                <input
                    class="w-full p-3 rounded bg-gray-100 dark:bg-gray-900"
                    type="password"
                    placeholder="Confirm Password"
                    bind:value={confirmPassword}
                    required
                />

            {/if}


            <button
                class="w-full py-3 rounded-full bg-gray-700/10 hover:bg-gray-700/20 text-black dark:text-white"
                type="submit"
            >
                {mode === 'signin'
                    ? 'Sign in'
                    : 'Create Account'}
            </button>


        </form>


        {#if mode === 'signin'}

            <div class="text-center mt-4">

                <button
                    class="underline text-sm"
                    on:click={() => goto('/auth/reset-password')}
                >
                    Forgot password?
                </button>

            </div>

        {/if}


        <div class="text-center mt-6 text-sm text-gray-500">

            {mode === 'signin'
                ? "Don't have an account?"
                : "Already have an account?"}


            <button
                class="underline ml-1"
                on:click={() =>
                    mode = mode === 'signin'
                    ? 'signup'
                    : 'signin'
                }
            >
                {mode === 'signin'
                    ? 'Sign up'
                    : 'Sign in'}
            </button>

        </div>


    </div>

</div>
