import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/SquareParking.ts
const SquareParking = (props = {}) => {
	const { rect, path } = van.tags(svgNamespace);
	return LucideIcon(props, rect({
		width: "18",
		height: "18",
		x: "3",
		y: "3",
		rx: "2"
	}), path({ d: "M9 17V7h4a3 3 0 0 1 0 6H9" }));
};
export { SquareParking };

//# sourceMappingURL=SquareParking.js.map