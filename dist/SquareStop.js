import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/SquareStop.ts
const SquareStop = (props = {}) => {
	const { rect } = van.tags(svgNamespace);
	return LucideIcon(props, rect({
		width: "18",
		height: "18",
		x: "3",
		y: "3",
		rx: "2"
	}), rect({
		x: "9",
		y: "9",
		width: "6",
		height: "6",
		rx: "1"
	}));
};
export { SquareStop };

//# sourceMappingURL=SquareStop.js.map