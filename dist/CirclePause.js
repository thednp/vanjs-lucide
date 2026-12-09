import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/CirclePause.ts
const CirclePause = (props = {}) => {
	const { circle, line } = van.tags(svgNamespace);
	return LucideIcon(props, circle({
		cx: "12",
		cy: "12",
		r: "10"
	}), line({
		x1: "10",
		x2: "10",
		y1: "15",
		y2: "9"
	}), line({
		x1: "14",
		x2: "14",
		y1: "15",
		y2: "9"
	}));
};
export { CirclePause };

//# sourceMappingURL=CirclePause.js.map