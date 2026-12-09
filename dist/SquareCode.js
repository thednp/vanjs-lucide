import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/SquareCode.ts
const SquareCode = (props = {}) => {
	const { path, rect } = van.tags(svgNamespace);
	return LucideIcon(props, path({ d: "m10 9-3 3 3 3" }), path({ d: "m14 15 3-3-3-3" }), rect({
		x: "3",
		y: "3",
		width: "18",
		height: "18",
		rx: "2"
	}));
};
export { SquareCode };

//# sourceMappingURL=SquareCode.js.map