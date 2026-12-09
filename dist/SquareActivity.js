import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/SquareActivity.ts
const SquareActivity = (props = {}) => {
	const { rect, path } = van.tags(svgNamespace);
	return LucideIcon(props, rect({
		width: "18",
		height: "18",
		x: "3",
		y: "3",
		rx: "2"
	}), path({ d: "M17 12h-2l-2 5-2-10-2 5H7" }));
};
export { SquareActivity };

//# sourceMappingURL=SquareActivity.js.map