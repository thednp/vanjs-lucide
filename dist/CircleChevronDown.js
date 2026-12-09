import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/CircleChevronDown.ts
const CircleChevronDown = (props = {}) => {
	const { circle, path } = van.tags(svgNamespace);
	return LucideIcon(props, circle({
		cx: "12",
		cy: "12",
		r: "10"
	}), path({ d: "m16 10-4 4-4-4" }));
};
export { CircleChevronDown };

//# sourceMappingURL=CircleChevronDown.js.map