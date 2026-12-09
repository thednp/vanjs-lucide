import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/SearchAlert.ts
const SearchAlert = (props = {}) => {
	const { circle, path } = van.tags(svgNamespace);
	return LucideIcon(props, circle({
		cx: "11",
		cy: "11",
		r: "8"
	}), path({ d: "m21 21-4.3-4.3" }), path({ d: "M11 7v4" }), path({ d: "M11 15h.01" }));
};
export { SearchAlert };

//# sourceMappingURL=SearchAlert.js.map