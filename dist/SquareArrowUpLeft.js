import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/SquareArrowUpLeft.ts
const SquareArrowUpLeft = (props = {}) => {
	const { rect, path } = van.tags(svgNamespace);
	return LucideIcon(props, rect({
		width: "18",
		height: "18",
		x: "3",
		y: "3",
		rx: "2"
	}), path({ d: "M8 16V8h8" }), path({ d: "M16 16 8 8" }));
};
export { SquareArrowUpLeft };

//# sourceMappingURL=SquareArrowUpLeft.js.map