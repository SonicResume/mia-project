<script lang="ts">
    import { models } from '$lib/stores';

    export let selectedModels = [''];
    export let disabled = false;
    export let showSetDefault = false;

    $: avaModel = $models.find(
        (m) => m.id === 'ava-legal:latest'
    ) ?? $models.find(
        (m) => m.id === 'ava-ontario-legal-specialist:latest'
    );

    $: if (avaModel) {
        if (selectedModels.length !== 1 ||
            selectedModels[0] !== avaModel.id) {
            selectedModels = [avaModel.id];
        }
    } else if (selectedModels.some(Boolean)) {
        selectedModels = [''];
    }
</script>

<div class="flex flex-col px-2">
    <span class="text-lg font-semibold">AVA</span>
    {#if !avaModel}
        <span class="text-xs text-gray-500">
            AI connection unavailable
        </span>
    {/if}
</div>
