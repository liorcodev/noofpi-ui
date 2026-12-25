<script setup lang="ts">
import { useTableState } from "noofpi-ui";
import { computed, ref } from "vue";

const looks = [
  { title: "Glass", button: { glass: true } },
  { title: "Glass, no shadow", button: { glass: true, glassShadow: false } },
];
const choices = [
  { label: "Email", value: "email" },
  { label: "SMS", value: "sms" },
];
const tabs = [
  { label: "Overview", value: "overview" },
  { label: "Activity", value: "activity" },
  { label: "Settings", value: "settings" },
];
const slides = [
  { title: "#7c3aed" },
  { title: "#0ea5e9" },
  { title: "#f59e0b" },
];

const on = ref(true);
const off = ref(false);
const checked = ref<string[]>(["email"]);
const choice = ref("email");
const page = ref(2);
const tab = ref("overview");
const amount = ref<number | undefined>(3);
const date = ref("2026-12-25");

const users = ref(
  Array.from({ length: 23 }, (_, index) => ({
    id: index + 1,
    name: `User ${index + 1}`,
    role: index % 4 ? "user" : "admin",
  })),
);
const table = useTableState(
  computed(() => users.value),
  {
    columns: [
      { key: "id", label: "ID", sortable: true },
      { key: "name", label: "Name", sortable: true },
      { key: "role", label: "Role", sortable: true },
    ],
    filters: [
      {
        key: "role",
        label: "Role",
        type: "multiselect",
        options: [
          { label: "Admin", value: "admin" },
          { label: "User", value: "user" },
        ],
      },
      { key: "id", label: "ID", type: "number" },
    ],
    pageSize: 5,
  },
);

function toggleDark() {
  document.documentElement.classList.toggle("dark");
}
</script>

<template>
  <main class="mx-auto max-w-5xl space-y-12 px-6 py-16 pb-40">
    <header class="flex items-center justify-between gap-4">
      <h1 class="text-3xl font-bold">Glass controls</h1>
      <NButton
        label="Light / dark"
        variant="outline"
        color="neutral"
        @click="toggleDark"
      />
    </header>

    <section class="grid gap-10 md:grid-cols-2">
      <NConfigProvider
        v-for="look in looks"
        :key="look.title"
        :button="look.button"
      >
        <div class="flex flex-col items-start gap-6">
          <h2 class="text-xl font-semibold">{{ look.title }}</h2>

          <div class="flex flex-wrap gap-3">
            <NButton label="Solid" />
            <NButton variant="soft" label="Soft" />
            <NButton variant="outline" color="neutral" label="Outline" />
          </div>

          <div class="flex gap-6">
            <NSwitch v-model="on" label="On" />
            <NSwitch v-model="off" label="Off" />
          </div>

          <div class="flex gap-10">
            <NCheckboxGroup v-model="checked" :items="choices" />
            <NRadioGroup v-model="choice" :items="choices" />
          </div>

          <NRadioGroup
            v-model="choice"
            :items="choices"
            buttons
            orientation="horizontal"
          />

          <NPagination v-model="page" :total="50" />

          <NTabs v-model="tab" variant="pill" :items="tabs" />

          <NNumberInput v-model="amount" class="max-w-40" />

          <NCalendar v-model="date" />

          <NCarousel :items="slides" class="max-w-md">
            <template #slide="{ item }">
              <div class="size-full" :style="{ background: item.title }" />
            </template>
          </NCarousel>
        </div>
      </NConfigProvider>
    </section>

    <section class="space-y-4">
      <h2 class="text-xl font-semibold">
        Table: no shadow on the toolbar, popover buttons keep it
      </h2>
      <NConfigProvider :button="{ glass: true }">
        <NFilterBar
          v-bind="table.bind.filterBar"
          :toolbar-button="{ glassShadow: false }"
        />
        <NTable v-bind="table.bind.table" row-key="id" />
        <NPagination v-bind="table.bind.pagination" :glass-shadow="false" />
      </NConfigProvider>
    </section>

    <section class="space-y-4">
      <h2 class="text-xl font-semibold">Props, without NConfigProvider</h2>
      <div class="flex flex-wrap items-center gap-6">
        <NSwitch v-model="on" glass label="glass" />
        <NSwitch
          v-model="on"
          glass
          :glass-shadow="false"
          label="no shadow"
          color="success"
        />
        <NPagination v-model="page" :total="50" glass />
      </div>
      <p class="text-sm opacity-70">
        Scroll down for the scroll-to-top button. The accessibility button is in
        the corner.
      </p>
    </section>

    <NScrollToTop glass :threshold="200" />
    <NAccessibility glass :storage-key="false" />
  </main>
</template>
