<template>
    <div class="btn-vertical-group d-flex flex-column">
        <v-btn border :key="idx"
               :color="value === button.value ? 'primary' : 'default'"
               :aria-pressed="value === button.value"
               :variant="value === button.value ? 'tonal' : 'outlined'" :disabled="disabled"
               v-for="(button, idx) in buttons"
               @click="value = button.value">
            {{ button.name }}
        </v-btn>
    </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

interface Button {
    name: string;
    value: unknown;
}

const props = defineProps<{
    modelValue: unknown;
    buttons: Button[];
    disabled?: boolean;
}>();

const emit = defineEmits<{
    (e: 'update:modelValue', value: unknown): void;
}>();

const value = computed<unknown>({
    get: () => {
        return props.modelValue;
    },
    set: value => {
        if (value === props.modelValue) {
            return;
        }

        emit('update:modelValue', value);
    }
});
</script>

<style>
.btn-vertical-group .v-btn {
    border-radius: var(--brand-component-chip-radius);
}

.btn-vertical-group .v-btn[aria-pressed='true']:not(.v-btn--disabled) {
    background: var(--ebk-filter-selected-bg);
    color: var(--ebk-filter-selected-text) !important;
    box-shadow: inset 0 0 0 var(--brand-component-input-border-width) var(--ebk-filter-selected-border);
}

.btn-vertical-group .v-btn[aria-pressed='true'] .v-btn__underlay {
    opacity: 0;
}

.btn-vertical-group .v-btn:focus-visible {
    outline-offset: calc(-1 * var(--brand-component-focus-width));
}

.btn-vertical-group .v-btn:not(:first-child) {
    border-start-start-radius: 0;
    border-start-end-radius: 0;
}

.btn-vertical-group .v-btn:not(:last-child) {
    border-block-end: 0;
    border-end-start-radius: 0;
    border-end-end-radius: 0;
}
</style>
