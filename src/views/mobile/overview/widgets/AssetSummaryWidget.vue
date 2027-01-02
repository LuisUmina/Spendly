<template>
    <f7-card class="account-overview-card no-margin-top margin-bottom" :class="{ 'skeleton-text': loading }" :style="cardStyle">
        <f7-card-header class="display-block" :style="cardHeaderStyle">
            <p class="no-margin">
                <small class="card-header-content" v-if="loading">Net assets</small>
                <small class="card-header-content" v-else-if="!loading">{{ tt('Net assets') }}</small>
            </p>
            <p class="no-margin">
                <span class="net-assets" v-if="loading">0.00 USD</span>
                <span class="net-assets" v-else-if="!loading">{{ netAssets }}</span>
                <f7-link class="display-inline-flex margin-inline-start-half account-overview-visibility"
                         :aria-label="showAccountBalance ? tt('Hide Account Balance') : tt('Show Account Balance')"
                         @click="showAccountBalance = !showAccountBalance"
                         v-if="scene === 'accountList'">
                    <f7-icon class="ebk-hide-icon" :f7="showAccountBalance ? 'eye_slash_fill' : 'eye_fill'"></f7-icon>
                </f7-link>
            </p>
            <p class="no-margin">
                <small class="account-overview-info" v-if="loading">
                    <span>Total assets | Total liabilities</span>
                </small>
                <small class="account-overview-info" v-else-if="!loading">
                    <span>{{ tt('Total assets') }}</span>
                    <span>{{ totalAssets }}</span>
                    <span>|</span>
                    <span>{{ tt('Total liabilities') }}</span>
                    <span>{{ totalLiabilities }}</span>
                </small>
            </p>
        </f7-card-header>
    </f7-card>
</template>

<script setup lang="ts">
import { computed } from 'vue';

import { useI18n } from '@/locales/helpers.ts';
import { useAssetSummaryWidgetBase } from '@/views/base/overview/AssetSummaryWidgetBase.ts';

import { useEnvironmentsStore } from '@/stores/environment.ts';

import type { ColorValue } from '@/core/color.ts';
import {
    DEFAULT_MOBILE_OVERVIEW_WIDGET_LIGHT_BACKGROUND_COLOR,
    DEFAULT_MOBILE_OVERVIEW_WIDGET_DARK_BACKGROUND_COLOR
} from '@/consts/color.ts';

import { getDisplayColor, getContrastTextColor } from '@/lib/color.ts';

const props = defineProps<{
    loading: boolean;
    scene: 'overview' | 'accountList';
    height?: number;
    lightBackgroundColor?: ColorValue;
    darkBackgroundColor?: ColorValue;
}>();

const { tt } = useI18n();

const {
    showAccountBalance,
    netAssets,
    totalAssets,
    totalLiabilities
} = useAssetSummaryWidgetBase(props.scene);

const environmentsStore = useEnvironmentsStore();

const isDarkMode = computed<boolean>(() => environmentsStore.framework7DarkMode || false);
const defaultBackgroundColor = computed<ColorValue>(() => isDarkMode.value ?
    DEFAULT_MOBILE_OVERVIEW_WIDGET_DARK_BACKGROUND_COLOR : DEFAULT_MOBILE_OVERVIEW_WIDGET_LIGHT_BACKGROUND_COLOR);
const backgroundColor = computed<ColorValue>(() => (isDarkMode.value ? props.darkBackgroundColor : props.lightBackgroundColor) ?? defaultBackgroundColor.value);
const usesThemeColor = computed<boolean>(() => backgroundColor.value === defaultBackgroundColor.value);
const foregroundColor = computed<string>(() => usesThemeColor.value ?
    'var(--brand-color-accent-on-primary-container)' : `#${getContrastTextColor(backgroundColor.value)}`);

const cardStyle = computed<Record<string, string>>(() => ({
    'background-color': usesThemeColor.value ? 'var(--brand-color-accent-primary-container)' : getDisplayColor(backgroundColor.value),
    'color': foregroundColor.value
}));

const cardHeaderStyle = computed<Record<string, string>>(() => {
    const finalStyle: Record<string, string> = {
        color: foregroundColor.value
    };

    if (props.height === 1) {
        finalStyle['padding-top'] = 'var(--brand-component-card-padding)';
    } else if (props.height === 2) {
        finalStyle['padding-top'] = '60px';
    } else {
        finalStyle['padding-top'] = '120px';
    }

    return finalStyle;
});
</script>
