import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/CircleEqual.ts
const CircleEqual = (props = {}) => {
	const { circle, path } = van.tags(svgNamespace);
	return LucideIcon(props, circle({
		cx: "12",
		cy: "12",
		r: "10"
	}), path({ d: "M7 10h10" }), path({ d: "M7 14h10" }));
};
export { CircleEqual };

//# sourceMappingURL=CircleEqual.js.map