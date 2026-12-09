import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/CircleDivide.ts
const CircleDivide = (props = {}) => {
	const { circle, line } = van.tags(svgNamespace);
	return LucideIcon(props, circle({
		cx: "12",
		cy: "12",
		r: "10"
	}), line({
		x1: "8",
		x2: "16",
		y1: "12",
		y2: "12"
	}), line({
		x1: "12",
		x2: "12",
		y1: "16",
		y2: "16"
	}), line({
		x1: "12",
		x2: "12",
		y1: "8",
		y2: "8"
	}));
};
export { CircleDivide };

//# sourceMappingURL=CircleDivide.js.map