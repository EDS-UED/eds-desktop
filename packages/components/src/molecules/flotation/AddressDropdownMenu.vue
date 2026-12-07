<script setup lang="ts">
import { useSlots } from 'vue';
import EgFlotationMenu from './FlotationMenu.vue';
import { ADDRESS_DROPDOWN_MENU_SURFACE_CLASS } from './addressDropdownMenuConstants';

const slotNames = Object.keys(useSlots()) as string[];
</script>

<template>
  <EgFlotationMenu
    v-bind="$attrs"
    :surface-class="ADDRESS_DROPDOWN_MENU_SURFACE_CLASS"
    data-flotation-scene="address-dropdown"
  >
    <template v-for="slotName in slotNames" :key="slotName" #[slotName]="slotData">
      <slot :name="slotName" v-bind="slotData ?? {}" />
    </template>
  </EgFlotationMenu>
</template>