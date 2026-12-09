import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/Divide.ts
const Divide = (props = {}) => {
	const { circle, line } = van.tags(svgNamespace);
	return LucideIcon(props, circle({
		cx: "12",
		cy: "6",
		r: "1"
	}), line({
		x1: "5",
		x2: "19",
		y1: "12",
		y2: "12"
	}), circle({
		cx: "12",
		cy: "18",
		r: "1"
	}));
};
export { Divide };

//# sourceMappingURL=Divide.js.map