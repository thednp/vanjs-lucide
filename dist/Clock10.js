import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/Clock10.ts
const Clock10 = (props = {}) => {
	const { circle, path } = van.tags(svgNamespace);
	return LucideIcon(props, circle({
		cx: "12",
		cy: "12",
		r: "10"
	}), path({ d: "M12 6v6l-4-2" }));
};
export { Clock10 };

//# sourceMappingURL=Clock10.js.map