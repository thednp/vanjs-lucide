import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/UndoDot.ts
const UndoDot = (props = {}) => {
	const { path, circle } = van.tags(svgNamespace);
	return LucideIcon(props, path({ d: "M21 17a9 9 0 0 0-15-6.7L3 13" }), path({ d: "M3 7v6h6" }), circle({
		cx: "12",
		cy: "17",
		r: "1"
	}));
};
export { UndoDot };

//# sourceMappingURL=UndoDot.js.map