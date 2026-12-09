import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/SquareDot.ts
const SquareDot = (props = {}) => {
	const { rect, circle } = van.tags(svgNamespace);
	return LucideIcon(props, rect({
		width: "18",
		height: "18",
		x: "3",
		y: "3",
		rx: "2"
	}), circle({
		cx: "12",
		cy: "12",
		r: "1"
	}));
};
export { SquareDot };

//# sourceMappingURL=SquareDot.js.map