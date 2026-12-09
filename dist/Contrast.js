import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/Contrast.ts
const Contrast = (props = {}) => {
	const { circle, path } = van.tags(svgNamespace);
	return LucideIcon(props, circle({
		cx: "12",
		cy: "12",
		r: "10"
	}), path({ d: "M12 18a6 6 0 0 0 0-12v12z" }));
};
export { Contrast };

//# sourceMappingURL=Contrast.js.map