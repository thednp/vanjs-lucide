import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/BatteryFull.ts
const BatteryFull = (props = {}) => {
	const { path, rect } = van.tags(svgNamespace);
	return LucideIcon(props, path({ d: "M10 10v4" }), path({ d: "M14 10v4" }), path({ d: "M22 14v-4" }), path({ d: "M6 10v4" }), rect({
		x: "2",
		y: "6",
		width: "16",
		height: "12",
		rx: "2"
	}));
};
export { BatteryFull };

//# sourceMappingURL=BatteryFull.js.map