const onClickPlugin = require('../plugins/on-click.cjs');
const defineOptionsPlugin = require('../plugins/vue/define-options.cjs');
const useIdPlugin = require('../plugins/useId.cjs');
const slotsPlugin = require('../plugins/vue/slots.cjs');
const defaultVModelPlugin = require('../plugins/vue/default-v-model.cjs');
const esmExtensionsPlugin = require('../plugins/esm-extensions.cjs');

/**
 * @type {import('@builder.io/mitosis').ToVueOptions}
 */
module.exports = {
	typescript: true,
	api: 'composition',
	plugins: [
		useIdPlugin,
		onClickPlugin,
		defineOptionsPlugin,
		slotsPlugin,
		defaultVModelPlugin,
		esmExtensionsPlugin
	]
};
