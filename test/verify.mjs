import { registerHooks } from "node:module";
import { resolve, join } from "node:path";
import { pathToFileURL, fileURLToPath } from "node:url";

const sdkRoot = process.env.RECAP_TEST_NODE_MODULES;
if (sdkRoot) {
	const parentURL = pathToFileURL(join(resolve(sdkRoot), "recap-verification.mjs")).href;
	registerHooks({
		resolve(specifier, context, nextResolve) {
			if (specifier.startsWith("@earendil-works/")) {
				return nextResolve(specifier, { ...context, parentURL });
			}
			return nextResolve(specifier, context);
		},
	});
}
process.env.PI_OFFLINE = "1";
process.env.PI_TELEMETRY = "0";
if (process.env.RECAP_TEST_TYPESCRIPT) {
	const { default: ts } = await import(pathToFileURL(resolve(process.env.RECAP_TEST_TYPESCRIPT)).href);
	const options = {
		strict: true, noEmit: true, skipLibCheck: true, allowImportingTsExtensions: true,
		module: ts.ModuleKind.ESNext, moduleResolution: ts.ModuleResolutionKind.Bundler,
		target: ts.ScriptTarget.ESNext,
		paths: sdkRoot ? { "@earendil-works/*": [join(resolve(sdkRoot), "@earendil-works/*")] } : undefined,
		typeRoots: sdkRoot ? [join(resolve(sdkRoot), "@types")] : undefined,
	};
	const files = ["core.ts", "index.ts"].map((name) => fileURLToPath(new URL("../extensions/recap/" + name, import.meta.url)));
	const program = ts.createProgram(files, options);
	const diagnostics = ts.getPreEmitDiagnostics(program);
	if (diagnostics.length) {
		console.error(ts.formatDiagnosticsWithColorAndContext(diagnostics, {
			getCanonicalFileName: (name) => name, getCurrentDirectory: () => process.cwd(), getNewLine: () => "\n",
		}));
		process.exitCode = 1;
	} else console.log("Production TypeScript check passed");
}
await import("./core.test.ts");
