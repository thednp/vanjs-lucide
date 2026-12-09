import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/Lollipop.ts
const Lollipop = (props = {}) => {
	const { circle, path } = van.tags(svgNamespace);
	return LucideIcon(props, circle({
		cx: "11",
		cy: "11",
		r: "8"
	}), path({ d: "m21 21-4.3-4.3" }), path({ d: "M11 11a2 2 0 0 0 4 0 4 4 0 0 0-8 0 6 6 0 0 0 12 0" }));
};
export { Lollipop };

//# sourceMappingURL=Lollipop.js.map