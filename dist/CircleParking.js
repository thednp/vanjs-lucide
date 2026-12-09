import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/CircleParking.ts
const CircleParking = (props = {}) => {
	const { circle, path } = van.tags(svgNamespace);
	return LucideIcon(props, circle({
		cx: "12",
		cy: "12",
		r: "10"
	}), path({ d: "M9 17V7h4a3 3 0 0 1 0 6H9" }));
};
export { CircleParking };

//# sourceMappingURL=CircleParking.js.map