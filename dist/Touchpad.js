import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/Touchpad.ts
const Touchpad = (props = {}) => {
	const { rect, path } = van.tags(svgNamespace);
	return LucideIcon(props, rect({
		width: "20",
		height: "16",
		x: "2",
		y: "4",
		rx: "2"
	}), path({ d: "M2 14h20" }), path({ d: "M12 20v-6" }));
};
export { Touchpad };

//# sourceMappingURL=Touchpad.js.map