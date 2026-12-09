import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/Tablets.ts
const Tablets = (props = {}) => {
	const { circle, path } = van.tags(svgNamespace);
	return LucideIcon(props, circle({
		cx: "7",
		cy: "7",
		r: "5"
	}), circle({
		cx: "17",
		cy: "17",
		r: "5"
	}), path({ d: "M12 17h10" }), path({ d: "m3.46 10.54 7.08-7.08" }));
};
export { Tablets };

//# sourceMappingURL=Tablets.js.map