<script setup lang="ts">
import { DBSwitch } from "@components";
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
		<DBSwitch
			name="switch-1"
			@change="plain = $event.target.checked"
			:checked="plain"
		>
			Plain
		</DBSwitch>
		<DBSwitch name="switch-2" v-model:checked="vModel"> VModel </DBSwitch>
		<DBSwitch name="switch-3" v-model="vModelDefault">
			VModel (default)
		</DBSwitch>
	</FormWrapper>
</template>
