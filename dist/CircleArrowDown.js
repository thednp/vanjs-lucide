import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/CircleArrowDown.ts
const CircleArrowDown = (props = {}) => {
	const { circle, path } = van.tags(svgNamespace);
	return LucideIcon(props, circle({
		cx: "12",
		cy: "12",
		r: "10"
	}), path({ d: "M12 8v8" }), path({ d: "m8 12 4 4 4-4" }));
};
export { CircleArrowDown };

//# sourceMappingURL=CircleArrowDown.js.map