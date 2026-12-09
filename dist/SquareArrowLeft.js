import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/SquareArrowLeft.ts
const SquareArrowLeft = (props = {}) => {
	const { rect, path } = van.tags(svgNamespace);
	return LucideIcon(props, rect({
		width: "18",
		height: "18",
		x: "3",
		y: "3",
		rx: "2"
	}), path({ d: "m12 8-4 4 4 4" }), path({ d: "M16 12H8" }));
};
export { SquareArrowLeft };

//# sourceMappingURL=SquareArrowLeft.js.map