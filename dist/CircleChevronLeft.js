import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/CircleChevronLeft.ts
const CircleChevronLeft = (props = {}) => {
	const { circle, path } = van.tags(svgNamespace);
	return LucideIcon(props, circle({
		cx: "12",
		cy: "12",
		r: "10"
	}), path({ d: "m14 16-4-4 4-4" }));
};
export { CircleChevronLeft };

//# sourceMappingURL=CircleChevronLeft.js.map