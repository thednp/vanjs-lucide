import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/SquareChevronRight.ts
const SquareChevronRight = (props = {}) => {
	const { rect, path } = van.tags(svgNamespace);
	return LucideIcon(props, rect({
		width: "18",
		height: "18",
		x: "3",
		y: "3",
		rx: "2"
	}), path({ d: "m10 8 4 4-4 4" }));
};
export { SquareChevronRight };

//# sourceMappingURL=SquareChevronRight.js.map