import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/CircleSlash.ts
const CircleSlash = (props = {}) => {
	const { circle, line } = van.tags(svgNamespace);
	return LucideIcon(props, circle({
		cx: "12",
		cy: "12",
		r: "10"
	}), line({
		x1: "9",
		x2: "15",
		y1: "15",
		y2: "9"
	}));
};
export { CircleSlash };

//# sourceMappingURL=CircleSlash.js.map