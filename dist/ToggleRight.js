import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/ToggleRight.ts
const ToggleRight = (props = {}) => {
	const { circle, rect } = van.tags(svgNamespace);
	return LucideIcon(props, circle({
		cx: "15",
		cy: "12",
		r: "3"
	}), rect({
		width: "20",
		height: "14",
		x: "2",
		y: "5",
		rx: "7"
	}));
};
export { ToggleRight };

//# sourceMappingURL=ToggleRight.js.map