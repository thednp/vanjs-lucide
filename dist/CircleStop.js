import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/CircleStop.ts
const CircleStop = (props = {}) => {
	const { circle, rect } = van.tags(svgNamespace);
	return LucideIcon(props, circle({
		cx: "12",
		cy: "12",
		r: "10"
	}), rect({
		x: "9",
		y: "9",
		width: "6",
		height: "6",
		rx: "1"
	}));
};
export { CircleStop };

//# sourceMappingURL=CircleStop.js.map