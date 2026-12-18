## Vue

For general installation and configuration take a look at the [v-core-components](https://www.npmjs.com/package/@db-ux/v-core-components) package.

### Use component

```vue App.vue
<!-- App.vue -->
<script setup lang="ts">
import { DBSwitch } from "@db-ux/v-core-components";
import { ref } from "vue";
const enabled = ref(false);
</script>

<template>
	<DBSwitch v-model="enabled">Switch</DBSwitch>
</template>
```

`v-model:checked="enabled"` works as well. If both are set, `:checked` / `v-model:checked` wins over `v-model`.
