import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/Copyright.ts
const Copyright = (props = {}) => {
	const { circle, path } = van.tags(svgNamespace);
	return LucideIcon(props, circle({
		cx: "12",
		cy: "12",
		r: "10"
	}), path({ d: "M14.83 14.83a4 4 0 1 1 0-5.66" }));
};
export { Copyright };

//# sourceMappingURL=Copyright.js.map