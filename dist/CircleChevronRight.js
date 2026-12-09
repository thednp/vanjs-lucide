import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/CircleChevronRight.ts
const CircleChevronRight = (props = {}) => {
	const { circle, path } = van.tags(svgNamespace);
	return LucideIcon(props, circle({
		cx: "12",
		cy: "12",
		r: "10"
	}), path({ d: "m10 8 4 4-4 4" }));
};
export { CircleChevronRight };

//# sourceMappingURL=CircleChevronRight.js.map