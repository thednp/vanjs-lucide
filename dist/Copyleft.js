import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/Copyleft.ts
const Copyleft = (props = {}) => {
	const { circle, path } = van.tags(svgNamespace);
	return LucideIcon(props, circle({
		cx: "12",
		cy: "12",
		r: "10"
	}), path({ d: "M9.17 14.83a4 4 0 1 0 0-5.66" }));
};
export { Copyleft };

//# sourceMappingURL=Copyleft.js.map