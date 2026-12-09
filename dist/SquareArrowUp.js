import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/SquareArrowUp.ts
const SquareArrowUp = (props = {}) => {
	const { rect, path } = van.tags(svgNamespace);
	return LucideIcon(props, rect({
		width: "18",
		height: "18",
		x: "3",
		y: "3",
		rx: "2"
	}), path({ d: "m16 12-4-4-4 4" }), path({ d: "M12 16V8" }));
};
export { SquareArrowUp };

//# sourceMappingURL=SquareArrowUp.js.map