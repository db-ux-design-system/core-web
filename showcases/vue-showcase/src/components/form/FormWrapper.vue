<script setup lang="ts">
const props = defineProps(["plain", "vmodel", "vmodeldefault"]);
import { DBButton } from "@components";
import { defineProps } from "vue";
</script>

<template>
	<div class="form-container">
		<form>
			<fieldset><slot /></fieldset>
			<DBButton type="reset" data-testid="reset-button">Reset</DBButton>
		</form>
		<dl data-testid="data-list">
			<dt>Plain:</dt>
			<dd>{{ plain?.toString() }}</dd>
			<dt>VModel:</dt>
			<dd>{{ vmodel?.toString() }}</dd>
			<template v-if="vmodeldefault !== undefined">
				<dt>VModel (default):</dt>
				<dd>{{ vmodeldefault?.toString() }}</dd>
			</template>
		</dl>
	</div>
</template>
