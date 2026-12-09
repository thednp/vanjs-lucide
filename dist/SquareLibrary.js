import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/SquareLibrary.ts
const SquareLibrary = (props = {}) => {
	const { rect, path } = van.tags(svgNamespace);
	return LucideIcon(props, rect({
		width: "18",
		height: "18",
		x: "3",
		y: "3",
		rx: "2"
	}), path({ d: "M7 7v10" }), path({ d: "M11 7v10" }), path({ d: "m15 7 2 10" }));
};
export { SquareLibrary };

//# sourceMappingURL=SquareLibrary.js.map