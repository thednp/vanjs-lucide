import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/SquareArrowDown.ts
const SquareArrowDown = (props = {}) => {
	const { rect, path } = van.tags(svgNamespace);
	return LucideIcon(props, rect({
		width: "18",
		height: "18",
		x: "3",
		y: "3",
		rx: "2"
	}), path({ d: "M12 8v8" }), path({ d: "m8 12 4 4 4-4" }));
};
export { SquareArrowDown };

//# sourceMappingURL=SquareArrowDown.js.map