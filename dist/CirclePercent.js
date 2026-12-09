import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/CirclePercent.ts
const CirclePercent = (props = {}) => {
	const { circle, path } = van.tags(svgNamespace);
	return LucideIcon(props, circle({
		cx: "12",
		cy: "12",
		r: "10"
	}), path({ d: "m15 9-6 6" }), path({ d: "M9 9h.01" }), path({ d: "M15 15h.01" }));
};
export { CirclePercent };

//# sourceMappingURL=CirclePercent.js.map