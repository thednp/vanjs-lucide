import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/Monitor.ts
const Monitor = (props = {}) => {
	const { rect, line } = van.tags(svgNamespace);
	return LucideIcon(props, rect({
		width: "20",
		height: "14",
		x: "2",
		y: "3",
		rx: "2"
	}), line({
		x1: "8",
		x2: "16",
		y1: "21",
		y2: "21"
	}), line({
		x1: "12",
		x2: "12",
		y1: "17",
		y2: "21"
	}));
};
export { Monitor };

//# sourceMappingURL=Monitor.js.map