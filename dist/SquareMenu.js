import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/SquareMenu.ts
const SquareMenu = (props = {}) => {
	const { rect, path } = van.tags(svgNamespace);
	return LucideIcon(props, rect({
		width: "18",
		height: "18",
		x: "3",
		y: "3",
		rx: "2"
	}), path({ d: "M7 8h10" }), path({ d: "M7 12h10" }), path({ d: "M7 16h10" }));
};
export { SquareMenu };

//# sourceMappingURL=SquareMenu.js.map