import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/ZodiacTaurus.ts
const ZodiacTaurus = (props = {}) => {
	const { circle, path } = van.tags(svgNamespace);
	return LucideIcon(props, circle({
		cx: "12",
		cy: "15",
		r: "6"
	}), path({ d: "M18 3A6 6 0 0 1 6 3" }));
};
export { ZodiacTaurus };

//# sourceMappingURL=ZodiacTaurus.js.map