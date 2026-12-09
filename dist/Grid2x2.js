import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/Grid2x2.ts
const Grid2x2 = (props = {}) => {
	const { path, rect } = van.tags(svgNamespace);
	return LucideIcon(props, path({ d: "M12 3v18" }), path({ d: "M3 12h18" }), rect({
		x: "3",
		y: "3",
		width: "18",
		height: "18",
		rx: "2"
	}));
};
export { Grid2x2 };

//# sourceMappingURL=Grid2x2.js.map