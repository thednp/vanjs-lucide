import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/SquareSlash.ts
const SquareSlash = (props = {}) => {
	const { rect, line } = van.tags(svgNamespace);
	return LucideIcon(props, rect({
		width: "18",
		height: "18",
		x: "3",
		y: "3",
		rx: "2"
	}), line({
		x1: "9",
		x2: "15",
		y1: "15",
		y2: "9"
	}));
};
export { SquareSlash };

//# sourceMappingURL=SquareSlash.js.map