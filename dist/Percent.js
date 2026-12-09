import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/Percent.ts
const Percent = (props = {}) => {
	const { line, circle } = van.tags(svgNamespace);
	return LucideIcon(props, line({
		x1: "19",
		x2: "5",
		y1: "5",
		y2: "19"
	}), circle({
		cx: "6.5",
		cy: "6.5",
		r: "2.5"
	}), circle({
		cx: "17.5",
		cy: "17.5",
		r: "2.5"
	}));
};
export { Percent };

//# sourceMappingURL=Percent.js.map