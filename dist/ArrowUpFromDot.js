import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/ArrowUpFromDot.ts
const ArrowUpFromDot = (props = {}) => {
	const { path, circle } = van.tags(svgNamespace);
	return LucideIcon(props, path({ d: "m5 9 7-7 7 7" }), path({ d: "M12 16V2" }), circle({
		cx: "12",
		cy: "21",
		r: "1"
	}));
};
export { ArrowUpFromDot };

//# sourceMappingURL=ArrowUpFromDot.js.map