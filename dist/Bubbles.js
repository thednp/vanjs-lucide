import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/Bubbles.ts
const Bubbles = (props = {}) => {
	const { path, circle } = van.tags(svgNamespace);
	return LucideIcon(props, path({ d: "M7.001 15.085A1.5 1.5 0 0 1 9 16.5" }), circle({
		cx: "18.5",
		cy: "8.5",
		r: "3.5"
	}), circle({
		cx: "7.5",
		cy: "16.5",
		r: "5.5"
	}), circle({
		cx: "7.5",
		cy: "4.5",
		r: "2.5"
	}));
};
export { Bubbles };

//# sourceMappingURL=Bubbles.js.map