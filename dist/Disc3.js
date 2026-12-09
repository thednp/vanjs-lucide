import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/Disc3.ts
const Disc3 = (props = {}) => {
	const { circle, path } = van.tags(svgNamespace);
	return LucideIcon(props, circle({
		cx: "12",
		cy: "12",
		r: "10"
	}), path({ d: "M6 12c0-1.7.7-3.2 1.8-4.2" }), circle({
		cx: "12",
		cy: "12",
		r: "2"
	}), path({ d: "M18 12c0 1.7-.7 3.2-1.8 4.2" }));
};
export { Disc3 };

//# sourceMappingURL=Disc3.js.map