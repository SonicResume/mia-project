<script lang="ts">
    import { browser } from '$app/environment';
    import { onDestroy } from 'svelte';
    import { WEBUI_BASE_URL } from '$lib/constants';
    import { safeImageUrl } from '$lib/utils/safeImageUrl';

    export let className = 'size-8';
    export let src = '/ava-icon.png';

    let display = '/ava-icon.png';
    let fallback = '/ava-icon.png';
    let blobUrl = '';
    let controller: AbortController;

    async function loadImage(value: string) {
        controller?.abort();
        if (blobUrl) URL.revokeObjectURL(blobUrl);
        blobUrl = '';

        fallback = value.includes('/users/')
            ? '/user.png'
            : '/ava-icon.png';

        display = fallback;
        const current = new AbortController();
        controller = current;

        try {
            const base = new URL(WEBUI_BASE_URL || location.origin);
            const url = new URL(value, base);

            const profile = /^\/api\/v1\/(?:models\/model|users\/[^/]+)\/profile\/image$/.test(url.pathname);

            if (url.origin === base.origin && profile) {
                const token = localStorage.getItem('token');
                if (!token) return;

                const response = await fetch(url.href, {
                    headers: { Authorization: `Bearer ${token}` },
                    credentials: 'omit',
                    redirect: 'error',
                    signal: current.signal
                });

                if (!response.ok) return;

                const image = await response.blob();

                if (current.signal.aborted) return;
                if (!/^image\/(png|jpeg|webp|gif|avif)$/.test(image.type)) return;

                blobUrl = URL.createObjectURL(image);
                display = blobUrl;
            } else {
                display = safeImageUrl(value) || fallback;
            }
        } catch {
            if (!current.signal.aborted) display = fallback;
        }
    }

    $: if (browser) loadImage(src);

    onDestroy(() => {
        controller?.abort();
        if (blobUrl) URL.revokeObjectURL(blobUrl);
    });
</script>

<img
    aria-hidden="true"
    src={display}
    class=" {className} object-cover rounded-full"
    alt="profile"
    draggable="false"
/>
