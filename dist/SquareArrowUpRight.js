import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/SquareArrowUpRight.ts
const SquareArrowUpRight = (props = {}) => {
	const { rect, path } = van.tags(svgNamespace);
	return LucideIcon(props, rect({
		width: "18",
		height: "18",
		x: "3",
		y: "3",
		rx: "2"
	}), path({ d: "M8 8h8v8" }), path({ d: "m8 16 8-8" }));
};
export { SquareArrowUpRight };

//# sourceMappingURL=SquareArrowUpRight.js.map