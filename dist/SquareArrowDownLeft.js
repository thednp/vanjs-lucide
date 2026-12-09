import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/SquareArrowDownLeft.ts
const SquareArrowDownLeft = (props = {}) => {
	const { rect, path } = van.tags(svgNamespace);
	return LucideIcon(props, rect({
		width: "18",
		height: "18",
		x: "3",
		y: "3",
		rx: "2"
	}), path({ d: "m16 8-8 8" }), path({ d: "M16 16H8V8" }));
};
export { SquareArrowDownLeft };

//# sourceMappingURL=SquareArrowDownLeft.js.map