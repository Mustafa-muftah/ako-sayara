<!-- app/components/rent-car/CarDetailsStep.vue -->
<script setup lang="ts">
import { ref, computed } from 'vue'
import IconSearch from '~icons/solar/magnifer-linear'
import IconChevronDown from '~icons/solar/alt-arrow-down-linear'
import CollapsibleSection from '@/components/rentCar/CollapsibleSection.vue'
import OptionChips from '@/components/rentCar/OptionChips.vue'
import BodyTypeCard from '@/components/rentCar/BodyTypeCard.vue'
import BrandSelectorModal from '@/components/rentCar/modals/BrandSelectorModal.vue'
import ListSelectorModal from '@/components/rentCar/modals/ListSelectorModal.vue'
import Input from '@/components/ui//input/Input.vue'
import Textarea from '@/components/ui/textarea/Textarea.vue'
import { UiButton } from '@/components/ui/button'
import { useRentCarStore } from '@/stores/rentCar'

const store = useRentCarStore()
const formData = computed(() => store.formData.details)

const showMakeModal = ref(false)
const showModelModal = ref(false)
const showVariantModal = ref(false)
const showYearModal = ref(false)
const showExteriorColorModal = ref(false)
const showInteriorColorModal = ref(false)

const carBrands = ref([
  { value: 'tesla', label: 'Tesla', logo: '/brands/tesla.svg' },
  { value: 'bmw', label: 'BMW', logo: '/brands/bmw.svg' },
  { value: 'toyota', label: 'Toyota', logo: '/brands/toyota.svg' }
])

const carModels = computed(() => [
  { value: 'corolla', label: 'Corolla' },
  { value: 'camry', label: 'Camry' }
])

const modelVariants = computed(() => [
  { value: 'hybrid-le', label: 'Hybrid LE' },
  { value: 'nightshade', label: 'Nightshade Edition' }
])

const currentYear = new Date().getFullYear()
const years = ref(
  Array.from({ length: 25 }, (_, i) => ({
    value: String(currentYear - i),
    label: String(currentYear - i)
  }))
)

const colors = ref([
  { value: 'yellow', label: 'yellow', color: '#FDB813' },
  { value: 'blue', label: 'blue', color: '#2B7FE8' },
  { value: 'red', label: 'red', color: '#E84B4B' },
  { value: 'white', label: 'white', color: '#FFFFFF' },
  { value: 'black', label: 'black', color: '#000000' }
])

const importTypes = [
  { value: 'american', label: 'American import' },
  { value: 'korean', label: 'Korean import' },
  { value: 'japanese', label: 'Japanese import' }
]

const seatMaterials = [
  { value: 'fabric', label: 'fabric' },
  { value: 'leather', label: 'leather' },
  { value: 'suede', label: 'Suede' }
]

const gearBoxes = [
  { value: 'automatic', label: 'Automatic' },
  { value: 'manual', label: 'Manual' }
]

const fuelTypes = [
  { value: 'bi-fuel', label: 'Bi Fuel' },
  { value: 'diesel', label: 'Diesel' },
  { value: 'electric', label: 'Electric' }
]

const bodyTypes = [
  { value: 'saloon', label: 'Saloon', icon: '/body-types/saloon.svg' },
  { value: 'suv', label: 'SUV', icon: '/body-types/suv.svg' },
  { value: 'estate', label: 'Estate', icon: '/body-types/estate.svg' }
]

const engineSizes = [
  { value: '1.0', label: '1.0 L' },
  { value: '1.5', label: '1.5 L' },
  { value: '2.0', label: '2.0 L' }
]

const updateField = (field: string, value: any) => {
  store.updateDetails({ [field]: value })
}
</script>

<template>
  <div class="flex flex-col h-full">
    <div class="flex-1 overflow-y-auto px-6 py-6 space-y-4">
      <CollapsibleSection title="Basic details" :default-open="true">
        <div class="space-y-4">
          <div class="space-y-2">
            <label class="block text-14 font-medium text-text-title">Make</label>
            <div class="flex gap-2">
              <button
                @click="showMakeModal = true"
                class="flex-shrink-0 w-12 h-12 rounded-xl border border-brand-primary bg-brand-primary/5 flex items-center justify-center"
              >
                <component :is="IconSearch" class="w-5 h-5 text-brand-primary" />
              </button>
              <div class="flex-1 overflow-x-auto">
                <div class="flex gap-2">
                  <button
                    v-for="brand in carBrands.slice(0, 4)"
                    :key="brand.value"
                    @click="updateField('make', brand.value)"
                    :class="[
                      'flex-shrink-0 flex flex-col items-center gap-1 p-2 rounded-xl border-2 transition-all min-w-[80px]',
                      formData.make === brand.value ? 'border-brand-primary bg-brand-primary/5' : 'border-text-hint/20'
                    ]"
                  >
                    <img :src="brand.logo" :alt="brand.label" class="w-10 h-10 object-contain" />
                    <span class="text-12 text-text-body">{{ brand.label }}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div class="space-y-2">
            <label class="block text-14 font-medium text-text-title">Model</label>
            <button
              @click="showModelModal = true"
              :disabled="!formData.make"
              class="w-full h-14 px-4 rounded-xl border border-text-hint/20 bg-white flex items-center justify-between text-14"
            >
              <span :class="formData.model ? 'text-text-body' : 'text-text-hint'">
                {{ formData.model || 'Choose model' }}
              </span>
              <component :is="IconChevronDown" class="w-5 h-5 text-text-hint" />
            </button>
          </div>

          <div class="space-y-2">
            <label class="block text-14 font-medium text-text-title">Model variant</label>
            <button
              @click="showVariantModal = true"
              :disabled="!formData.model"
              class="w-full h-14 px-4 rounded-xl border border-text-hint/20 bg-white flex items-center justify-between text-14"
            >
              <span :class="formData.variant ? 'text-text-body' : 'text-text-hint'">
                {{ formData.variant || 'Choose' }}
              </span>
              <component :is="IconChevronDown" class="w-5 h-5 text-text-hint" />
            </button>
          </div>

          <div class="space-y-2">
            <label class="block text-14 font-medium text-text-title">Year</label>
            <button
              @click="showYearModal = true"
              class="w-full h-14 px-4 rounded-xl border border-text-hint/20 bg-white flex items-center justify-between text-14"
            >
              <span :class="formData.year ? 'text-text-body' : 'text-text-hint'">
                {{ formData.year || 'Choose a year' }}
              </span>
              <component :is="IconChevronDown" class="w-5 h-5 text-text-hint" />
            </button>
          </div>

          <OptionChips
            :options="importTypes"
            :model-value="formData.import"
            label="Car import"
            scrollable
            @update:model-value="updateField('import', $event)"
          />
        </div>
      </CollapsibleSection>

      <CollapsibleSection title="Specifications" :default-open="true">
        <div class="space-y-4">
          <div class="space-y-2">
            <label class="block text-14 font-medium text-text-title">Exterior colour</label>
            <button
              @click="showExteriorColorModal = true"
              class="w-full h-14 px-4 rounded-xl border border-text-hint/20 bg-white flex items-center justify-between text-14"
            >
              <span :class="formData.exteriorColor ? 'text-text-body' : 'text-text-hint'">
                {{ formData.exteriorColor || 'Choose' }}
              </span>
              <component :is="IconChevronDown" class="w-5 h-5 text-text-hint" />
            </button>
          </div>

          <div class="space-y-2">
            <label class="block text-14 font-medium text-text-title">Interior colour</label>
            <button
              @click="showInteriorColorModal = true"
              class="w-full h-14 px-4 rounded-xl border border-text-hint/20 bg-white flex items-center justify-between text-14"
            >
              <span :class="formData.interiorColor ? 'text-text-body' : 'text-text-hint'">
                {{ formData.interiorColor || 'Choose' }}
              </span>
              <component :is="IconChevronDown" class="w-5 h-5 text-text-hint" />
            </button>
          </div>

          <OptionChips :options="seatMaterials" :model-value="formData.seatMaterial" label="Seat material" @update:model-value="updateField('seatMaterial', $event)" />
          <OptionChips :options="gearBoxes" :model-value="formData.gearBox" label="Gear box" @update:model-value="updateField('gearBox', $event)" />
          <OptionChips :options="fuelTypes" :model-value="formData.fuelType" label="Fuel type" @update:model-value="updateField('fuelType', $event)" />

          <div class="space-y-2">
            <label class="block text-14 font-medium text-text-title">Body type</label>
            <div class="grid grid-cols-3 gap-3">
              <BodyTypeCard
                v-for="body in bodyTypes"
                :key="body.value"
                :value="body.value"
                :label="body.label"
                :icon="body.icon"
                :selected="formData.bodyType === body.value"
                @select="updateField('bodyType', $event)"
              />
            </div>
          </div>

          <OptionChips :options="engineSizes" :model-value="formData.engineSize" label="Engine size" scrollable @update:model-value="updateField('engineSize', $event)" />
        </div>
      </CollapsibleSection>

      <div class="bg-white rounded-2xl p-4 space-y-4">
        <Textarea :model-value="formData.description" label="Car description" placeholder="Car description" :rows="4" @update:model-value="updateField('description', $event)" />
        <div class="space-y-2">
          <label class="block text-14 font-medium text-text-title">Price in IQD</label>
          <Input :model-value="formData.priceDaily" placeholder="Daily" @update:model-value="updateField('priceDaily', $event)" />
          <Input :model-value="formData.priceWeekly" placeholder="weekly" @update:model-value="updateField('priceWeekly', $event)" />
          <Input :model-value="formData.priceMonthly" placeholder="Monthly" @update:model-value="updateField('priceMonthly', $event)" />
        </div>
      </div>
    </div>

    <div class="flex gap-3 px-6 py-4 border-t border-text-hint/10 bg-white">
      <UiButton variant="outline" size="lg" class="flex-1" @click="store.prevStep()">Back</UiButton>
      <UiButton variant="default" size="lg" class="flex-1" @click="store.nextStep()">Next</UiButton>
    </div>

    <BrandSelectorModal v-model:open="showMakeModal" :model-value="formData.make" :options="carBrands" @update:model-value="updateField('make', $event)" />
    <ListSelectorModal v-model:open="showModelModal" :model-value="formData.model" title="Model" search-placeholder="Search for a model" :options="carModels" @update:model-value="updateField('model', $event)" />
    <ListSelectorModal v-model:open="showVariantModal" :model-value="formData.variant" title="Model variant" search-placeholder="Search for a variant" :options="modelVariants" @update:model-value="updateField('variant', $event)" />
    <ListSelectorModal v-model:open="showYearModal" :model-value="formData.year" title="Year" :options="years" :searchable="false" @update:model-value="updateField('year', $event)" />
    <ListSelectorModal v-model:open="showExteriorColorModal" :model-value="formData.exteriorColor" title="Exterior Colour" search-placeholder="Search for a colour" :options="colors" @update:model-value="updateField('exteriorColor', $event)" />
    <ListSelectorModal v-model:open="showInteriorColorModal" :model-value="formData.interiorColor" title="Interior Colour" search-placeholder="Search for a colour" :options="colors" @update:model-value="updateField('interiorColor', $event)" />
  </div>
</template>