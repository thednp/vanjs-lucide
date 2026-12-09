import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/Annoyed.ts
const Annoyed = (props = {}) => {
	const { circle, path } = van.tags(svgNamespace);
	return LucideIcon(props, circle({
		cx: "12",
		cy: "12",
		r: "10"
	}), path({ d: "M8 15h8" }), path({ d: "M8 9h2" }), path({ d: "M14 9h2" }));
};
export { Annoyed };

//# sourceMappingURL=Annoyed.js.map