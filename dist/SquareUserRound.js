import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/SquareUserRound.ts
const SquareUserRound = (props = {}) => {
	const { path, circle, rect } = van.tags(svgNamespace);
	return LucideIcon(props, path({ d: "M18 21a6 6 0 0 0-12 0" }), circle({
		cx: "12",
		cy: "11",
		r: "4"
	}), rect({
		width: "18",
		height: "18",
		x: "3",
		y: "3",
		rx: "2"
	}));
};
export { SquareUserRound };

//# sourceMappingURL=SquareUserRound.js.map