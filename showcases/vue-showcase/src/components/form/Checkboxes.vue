<script setup lang="ts">
import { DBCheckbox } from "@components";
import { ref } from "vue";
import FormWrapper from "./FormWrapper.vue";

const plain = ref(true);
const vModel = ref(true);
// https://github.com/db-ux-design-system/core-web/issues/2449
const vModelDefault = ref(true);
</script>

<template>
	<FormWrapper
		:plain="plain"
		:vmodel="vModel"
		:vmodel-default="vModelDefault"
	>
		<DBCheckbox
			name="checkbox-1"
			@change="plain = $event.target.checked"
			:checked="plain"
		>
			Plain
		</DBCheckbox>
		<DBCheckbox name="checkbox-2" v-model:checked="vModel">
			VModel
		</DBCheckbox>
		<DBCheckbox name="checkbox-3" v-model="vModelDefault">
			VModel (default)
		</DBCheckbox>
	</FormWrapper>
</template>
