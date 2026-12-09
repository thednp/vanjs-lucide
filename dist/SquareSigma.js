import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/SquareSigma.ts
const SquareSigma = (props = {}) => {
	const { rect, path } = van.tags(svgNamespace);
	return LucideIcon(props, rect({
		width: "18",
		height: "18",
		x: "3",
		y: "3",
		rx: "2"
	}), path({ d: "M16 8.9V7H8l4 5-4 5h8v-1.9" }));
};
export { SquareSigma };

//# sourceMappingURL=SquareSigma.js.map