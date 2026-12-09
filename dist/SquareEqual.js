import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/SquareEqual.ts
const SquareEqual = (props = {}) => {
	const { rect, path } = van.tags(svgNamespace);
	return LucideIcon(props, rect({
		width: "18",
		height: "18",
		x: "3",
		y: "3",
		rx: "2"
	}), path({ d: "M7 10h10" }), path({ d: "M7 14h10" }));
};
export { SquareEqual };

//# sourceMappingURL=SquareEqual.js.map