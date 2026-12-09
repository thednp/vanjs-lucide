import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/Webcam.ts
const Webcam = (props = {}) => {
	const { circle, path } = van.tags(svgNamespace);
	return LucideIcon(props, circle({
		cx: "12",
		cy: "10",
		r: "8"
	}), circle({
		cx: "12",
		cy: "10",
		r: "3"
	}), path({ d: "M7 22h10" }), path({ d: "M12 22v-4" }));
};
export { Webcam };

//# sourceMappingURL=Webcam.js.map