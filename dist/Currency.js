import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/Currency.ts
const Currency = (props = {}) => {
	const { circle, line } = van.tags(svgNamespace);
	return LucideIcon(props, circle({
		cx: "12",
		cy: "12",
		r: "8"
	}), line({
		x1: "3",
		x2: "6",
		y1: "3",
		y2: "6"
	}), line({
		x1: "21",
		x2: "18",
		y1: "3",
		y2: "6"
	}), line({
		x1: "3",
		x2: "6",
		y1: "21",
		y2: "18"
	}), line({
		x1: "21",
		x2: "18",
		y1: "21",
		y2: "18"
	}));
};
export { Currency };

//# sourceMappingURL=Currency.js.map