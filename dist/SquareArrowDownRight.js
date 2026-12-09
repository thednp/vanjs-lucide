import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/SquareArrowDownRight.ts
const SquareArrowDownRight = (props = {}) => {
	const { rect, path } = van.tags(svgNamespace);
	return LucideIcon(props, rect({
		width: "18",
		height: "18",
		x: "3",
		y: "3",
		rx: "2"
	}), path({ d: "m8 8 8 8" }), path({ d: "M16 8v8H8" }));
};
export { SquareArrowDownRight };

//# sourceMappingURL=SquareArrowDownRight.js.map