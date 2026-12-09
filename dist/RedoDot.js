import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/RedoDot.ts
const RedoDot = (props = {}) => {
	const { circle, path } = van.tags(svgNamespace);
	return LucideIcon(props, circle({
		cx: "12",
		cy: "17",
		r: "1"
	}), path({ d: "M21 7v6h-6" }), path({ d: "M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3l3 2.7" }));
};
export { RedoDot };

//# sourceMappingURL=RedoDot.js.map