import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/BatteryMedium.ts
const BatteryMedium = (props = {}) => {
	const { path, rect } = van.tags(svgNamespace);
	return LucideIcon(props, path({ d: "M10 14v-4" }), path({ d: "M22 14v-4" }), path({ d: "M6 14v-4" }), rect({
		x: "2",
		y: "6",
		width: "16",
		height: "12",
		rx: "2"
	}));
};
export { BatteryMedium };

//# sourceMappingURL=BatteryMedium.js.map