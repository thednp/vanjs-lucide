import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/SquareX.ts
const SquareX = (props = {}) => {
	const { rect, path } = van.tags(svgNamespace);
	return LucideIcon(props, rect({
		width: "18",
		height: "18",
		x: "3",
		y: "3",
		rx: "2",
		ry: "2"
	}), path({ d: "m15 9-6 6" }), path({ d: "m9 9 6 6" }));
};
export { SquareX };

//# sourceMappingURL=SquareX.js.map