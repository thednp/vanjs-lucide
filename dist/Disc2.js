import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/Disc2.ts
const Disc2 = (props = {}) => {
	const { circle, path } = van.tags(svgNamespace);
	return LucideIcon(props, circle({
		cx: "12",
		cy: "12",
		r: "10"
	}), circle({
		cx: "12",
		cy: "12",
		r: "4"
	}), path({ d: "M12 12h.01" }));
};
export { Disc2 };

//# sourceMappingURL=Disc2.js.map