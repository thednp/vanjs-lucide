import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/Eclipse.ts
const Eclipse = (props = {}) => {
	const { circle, path } = van.tags(svgNamespace);
	return LucideIcon(props, circle({
		cx: "12",
		cy: "12",
		r: "10"
	}), path({ d: "M12 2a7 7 0 1 0 10 10" }));
};
export { Eclipse };

//# sourceMappingURL=Eclipse.js.map