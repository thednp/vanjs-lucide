import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/Locate.ts
const Locate = (props = {}) => {
	const { line, circle } = van.tags(svgNamespace);
	return LucideIcon(props, line({
		x1: "2",
		x2: "5",
		y1: "12",
		y2: "12"
	}), line({
		x1: "19",
		x2: "22",
		y1: "12",
		y2: "12"
	}), line({
		x1: "12",
		x2: "12",
		y1: "2",
		y2: "5"
	}), line({
		x1: "12",
		x2: "12",
		y1: "19",
		y2: "22"
	}), circle({
		cx: "12",
		cy: "12",
		r: "7"
	}));
};
export { Locate };

//# sourceMappingURL=Locate.js.map